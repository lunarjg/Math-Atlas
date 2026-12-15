import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { homedir } from 'node:os';
import { isIP } from 'node:net';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { HttpError, openStore, SESSION_DAYS } from './storage.mjs';
import { openLibrary } from './library.mjs';
import { openLevels } from './levels.mjs';

const SITE = realpathSync(fileURLToPath(new URL('../site/', import.meta.url)));
const TYPES = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'application/javascript; charset=utf-8', '.png':'image/png', '.webmanifest':'application/manifest+json; charset=utf-8', '.woff2':'font/woff2', '.woff':'font/woff', '.ttf':'font/ttf', '.txt':'text/plain; charset=utf-8' };
const STATIC = /^\/(?:index\.html|style\.css|accounts\.css|library\.css|title\.css|catalog\.js|catalog-details\.js|js\/[\w-]+\.js|vendor\/katex\/(?:katex\.min\.(?:js|css)|LICENSE\.txt|fonts\/KaTeX_[\w-]+\.(?:woff2|woff|ttf))|covers\/[\w-]+\.png|pixel\/(?:players|enemies|gear)\/[\w-]+(?:\.[\w-]+)*\.png|sw\.js|app\.webmanifest|icons\/[\w-]+\.png|fonts\/(?:[\w-]+\.woff2|LICENSE(?:-\w+)?\.txt))$/;
const ACTIONS = new Map([
  ['DELETE /api/friends/requests','cancel'],
  ['POST /api/friends/accept','accept'],['POST /api/friends/reject','reject'],['DELETE /api/friends','remove'],
]);

async function body(req, keys, optional = [], maxBytes = 4096) {
  if (keys.length && req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new HttpError(415, 'JSON 형식으로 보내 주세요.');
  }
  if (Number(req.headers['content-length']) > maxBytes) throw new HttpError(413, '요청 내용이 너무 커요.');
  let size=0;
  const chunks=[];
  for await (const chunk of req.iterator({destroyOnReturn:false})) {
    size += chunk.length;
    if (size>maxBytes) { req.resume(); throw new HttpError(413, '요청 내용이 너무 커요.'); }
    chunks.push(chunk);
  }
  let data;
  try { data=size ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}; }
  catch { throw new HttpError(400, '잘못된 JSON 요청이에요.'); }
  if (!data || Array.isArray(data) || typeof data!=='object' ||
      Object.keys(data).some(k => !keys.includes(k) && !optional.includes(k)) || !keys.every(k => Object.hasOwn(data,k))) {
    throw new HttpError(400, '허용된 항목만 보내 주세요.');
  }
  return data;
}

// Content hashes let a returning browser revalidate with If-None-Match and get a
// 304 instead of downloading every unchanged file again. Files are immutable within
// one release, so a tag is kept per path, size and modification time.
const etags = new Map();
function etag(key, data) {
  let tag = etags.get(key);
  if (!tag) {
    tag = '"' + createHash('sha256').update(data).digest('base64url').slice(0, 27) + '"';
    if (etags.size > 2000) etags.clear();
    etags.set(key, tag);
  }
  return tag;
}
// A compressing proxy may weaken the tag (W/) or add an encoding suffix; both still name this content.
function fresh(req, tag) {
  const wanted = req.headers['if-none-match'];
  if (typeof wanted !== 'string') return false;
  const core = tag.slice(1, -1);
  return wanted.split(',').some(t => {
    t = t.trim().replace(/^W\//, '').replace(/^"|"$/g, '').replace(/-(?:gzip|zstd|br)$/, '');
    return t === '*' || t === core;
  });
}
function notModified(res, headers) {
  res.writeHead(304, headers);
  res.end();
}

// Question banks are built from the sources in site/ once per process and kept in memory: the
// release directory is read-only to the service (tools/build-banks.cjs, same output as site/banks).
const BANKS = /^\/banks\/(manifest\.js|(?:ko|en)\/[\w-]+\.[0-9a-f]{10}\.js)$/;
let banks = null;
export function bankFiles() {
  if (!banks) {
    banks = new Map();
    try {
      const { files } = createRequire(import.meta.url)('../tools/build-banks.cjs').build(SITE);
      for (const [file, text] of files) {
        const data = Buffer.from(text);
        banks.set(file, { data, tag: '"' + createHash('sha256').update(data).digest('base64url').slice(0, 27) + '"' });
      }
    } catch (error) { console.error('Question bank build failed:', error) }
  }
  return banks;
}
// A hashed chunk name or a ?v= that matches the content never changes: the browser keeps it.
const IMMUTABLE = 'public, max-age=31536000, immutable';
const versionOf = tag => tag.slice(1, 13);
async function fileTag(filename) {
  const info = await stat(filename);
  const key = filename + '|' + info.size + '|' + info.mtimeMs;
  return etags.get(key) ?? etag(key, await readFile(filename));
}
// The page names every script and style with ?v=<content version>, as the GitHub Pages build does.
async function versioned(page) {
  const names = [...new Set([...page.matchAll(/\b(?:src|href)="([\w/.-]+\.(?:js|css))"/g)].map(m => m[1]))];
  const versions = new Map(await Promise.all(names.map(async name => {
    try {
      const bank = name.startsWith('banks/') ? bankFiles().get(name.slice(6)) : null;
      return [name, versionOf(bank ? bank.tag : await fileTag(join(SITE, name)))];
    } catch { return [name, null] }
  })));
  return page.replace(/\b(src|href)="([\w/.-]+\.(?:js|css))"/g, (all, attr, name) =>
    versions.get(name) ? attr + '="' + name + '?v=' + versions.get(name) + '"' : all);
}

async function staticPage(req,res,path) {
  if (path === '/') path='/index.html';
  const wanted = new URL(req.url, 'http://local').searchParams.get('v');
  if (BANKS.test(path) && ['GET','HEAD'].includes(req.method)) {
    const file = bankFiles().get(path.slice(7));
    if (!file) throw new HttpError(404, '페이지를 찾을 수 없어요.');
    const lasting = path !== '/banks/manifest.js' || wanted === versionOf(file.tag);
    const headers = {'Cache-Control': lasting ? IMMUTABLE : 'no-cache', 'ETag': file.tag};
    if (fresh(req, headers.ETag)) return notModified(res, headers);
    res.writeHead(200, {...headers, 'Content-Type': TYPES['.js'], 'Content-Length': file.data.length});
    return res.end(req.method==='HEAD' ? undefined : file.data);
  }
  if (!STATIC.test(path) || !['GET','HEAD'].includes(req.method)) throw new HttpError(404, '페이지를 찾을 수 없어요.');
  const filename = join(SITE,path.slice(1));
  let info;
  try {
    if (!realpathSync(filename).startsWith(SITE+sep)) throw Error('Outside site');
    info=await stat(filename);
  } catch { throw new HttpError(404,'페이지를 찾을 수 없어요.'); }
  if (!info.isFile()) throw new HttpError(404,'페이지를 찾을 수 없어요.');
  const key = filename + '|' + info.size + '|' + info.mtimeMs;
  // The page says it came from the account server, so only such pages check sessions on their own.
  if (path === '/index.html') {
    const page = Buffer.from(await versioned((await readFile(filename,'utf8')).replace(/<html\b/,'<html data-host="server"')));
    const headers = {'Cache-Control': 'no-cache', 'ETag': etag(key, page)};
    if (fresh(req, headers.ETag)) return notModified(res, headers);
    res.writeHead(200, {...headers, 'Content-Type': TYPES['.html'], 'Content-Length': page.length});
    return res.end(req.method==='HEAD' ? undefined : page);
  }
  const tag = etags.get(key) ?? etag(key, await readFile(filename));
  const headers = {'Cache-Control': wanted && wanted === versionOf(tag) ? IMMUTABLE : 'no-cache', 'ETag': tag};
  if (fresh(req, headers.ETag)) return notModified(res, headers);
  res.writeHead(200, {...headers, 'Content-Type': TYPES[extname(filename)], 'Content-Length': info.size});
  if (req.method==='HEAD') return res.end();
  await pipeline(createReadStream(filename),res);
}

function json(res,status,data) {
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(data));
}

export function createAtlasServer({ database, origin, trustedProxy='', registrationMode='public', library: libraryOptions }) {
  if (!['invite','public'].includes(registrationMode)) throw Error('ATLAS_REGISTRATION must be invite or public.');
  const canonical = new URL(origin);
  if (!['https:','http:'].includes(canonical.protocol) || canonical.origin!==origin) {
    throw Error('PUBLIC_ORIGIN must be a canonical origin without a path or trailing slash.');
  }
  const secure = canonical.protocol==='https:';
  if (!secure && !['localhost','127.0.0.1','[::1]'].includes(canonical.hostname)) {
    throw Error('A public origin must use HTTPS.');
  }
  if (trustedProxy && !isIP(trustedProxy)) throw Error('TRUST_PROXY_ADDRESS must be one IP address.');
  if (database!==':memory:') {
    database=resolve(database);
    const insideSite = p => p===SITE || p.startsWith(SITE+sep);
    if (insideSite(database)) throw Error('ATLAS_DB must be outside the website.');
    mkdirSync(dirname(database),{recursive:true,mode:0o700});
    if (insideSite(realpathSync(dirname(database))) || (existsSync(database) && insideSite(realpathSync(database)))) {
      throw Error('ATLAS_DB must be outside the website.');
    }
  }
  const store = openStore(database, registrationMode, openLevels(SITE));
  store.refreshProfiles();
  const library = openLibrary(store, libraryOptions);
  const LIBRARY = new Map([
    ['POST /api/library/join',[['room',...library.KEYS.filter(k => k !== 'title')],['title'],library.join]],
    ['POST /api/library/heartbeat',[['conn'],[],library.heartbeat]],
    ['POST /api/library/update',[['conn'],library.KEYS,library.update]],
    ['POST /api/library/chat',[['conn','text'],[],library.chat]],
    ['POST /api/library/leave',[['conn'],[],library.leave]],
  ]);
  const cookieName = secure ? '__Host-atlas_session' : 'atlas_session';
  // A remembered session lasts SESSION_DAYS; otherwise the cookie has no Max-Age and ends with the
  // browser session (the server forgets it after SHORT_SESSION_HOURS either way).
  function cookie(token, remember = true) {
    const age = !token ? '; Max-Age=0' : remember ? '; Max-Age='+SESSION_DAYS*86400 : '';
    return cookieName+'='+token+'; Path=/; HttpOnly; SameSite=Lax'+age+(secure ? '; Secure' : '');
  }

  function clientIp(req) {
    const ip=req.socket.remoteAddress||'', forwarded=req.headers['x-real-ip'];
    return trustedProxy && ip===trustedProxy && typeof forwarded==='string' && isIP(forwarded) ? forwarded : ip;
  }

  const server = createServer({maxHeaderSize:16384,headersTimeout:15000,requestTimeout:30000}, async (req,res) => {
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','same-origin');
    res.setHeader('X-Frame-Options','DENY');
    if (secure) res.setHeader('Strict-Transport-Security','max-age=31536000');
    try {
      if (req.headers.host!==canonical.host) throw new HttpError(400,'사이트 주소를 확인하세요.');
      const path=new URL(req.url,origin).pathname;
      if (!path.startsWith('/api/')) return await staticPage(req,res,path);
      const route=req.method+' '+path;
      if (route==='GET /api/health') return json(res,200,{ok:true});
      if (req.method!=='GET' && req.headers.origin!==origin) {
        throw new HttpError(403,'이 사이트에서 다시 시도하세요.');
      }
      const token = (req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
      const user=store.getUser(token);
      if (route==='GET /api/session') return json(res,200,{...store.session(user), registrationMode});
      if (route==='POST /api/signup' || route==='POST /api/login') {
        const signup = route === 'POST /api/signup';
        const keys = ['username','password'];
        if (signup && registrationMode === 'invite') keys.push('invite');
        const data = await body(req, keys, signup && registrationMode === 'public' ? ['invite','remember'] : ['remember']);
        if (data.remember !== undefined && typeof data.remember !== 'boolean') throw new HttpError(400, '허용된 항목만 보내 주세요.');
        // Only an explicit choice gets the 30-day cookie; both sign-in forms always send one.
        const remember = data.remember === true;
        const fresh=await store.authenticate(path.slice(5),data.username,data.password,clientIp(req),token,data.invite,remember);
        library.revokeInvalidStreams();
        res.setHeader('Set-Cookie',cookie(fresh,remember));
        return json(res,route==='POST /api/signup'?201:200,store.session(store.getUser(fresh)));
      }
      if (route==='POST /api/nickname') {
        const {nick}=await body(req,['nick']);
        return json(res,200,{available:store.nicknameFree(nick,clientIp(req))});
      }
      if (route==='POST /api/username') {
        const data=await body(req,['username']);
        return json(res,200,{available:store.usernameFree(data.username,clientIp(req))});
      }
      if (route==='POST /api/logout') {
        await body(req,[]);
        store.logout(token);
        library.revokeInvalidStreams();
        res.setHeader('Set-Cookie',cookie(''));
        return json(res,200,store.session(null));
      }
      if (!user) throw new HttpError(401,'로그인해 주세요.');
      if (route==='POST /api/account/delete') {
        const {password}=await body(req,['password']);
        await store.deleteAccount(user,password,clientIp(req));
        library.revokeInvalidStreams();
        res.setHeader('Set-Cookie',cookie(''));
        return json(res,200,store.session(null));
      }
      if (route==='GET /api/progress') return json(res,200,store.progress(user));
      if (route==='PUT /api/progress') {
        const save=await body(req,['username','revision','progress'],[],512*1024);
        return json(res,200,store.saveProgress(user,save));
      }
      if (route==='PUT /api/nickname') {
        const {nick,previous}=await body(req,['nick'],['previous']);
        store.changeNickname(user.id,nick,previous);
        const session=store.session(user);
        library.rename(user.id,session.user.nick);
        return json(res,200,session);
      }
      if (route==='POST /api/friends/by-nickname') {
        if (!user.nick) throw new HttpError(409,'닉네임을 설정해 주세요.');
        const {nick}=await body(req,['nick']);
        return json(res,200,store.changeTie(user.id,nick,'request'));
      }
      if (route==='GET /api/library/events') {
        // EventSource cannot send an Origin header; browsers that label requests must say same-origin.
        const site=req.headers['sec-fetch-site'];
        if (site!==undefined && site!=='same-origin') throw new HttpError(403,'이 사이트에서 다시 시도하세요.');
        return library.events(req,res,user,new URL(req.url,origin), () => store.getUser(token)?.id === user.id);
      }
      if (LIBRARY.has(route)) {
        const [keys,optional,action]=LIBRARY.get(route);
        const data=await body(req,keys,optional);
        // A logout or nickname change can occur while reading the request.
        const current=store.getUser(token);
        if (!current) throw new HttpError(401,'로그인해 주세요.');
        return json(res,200,action(current,data));
      }
      if (route==='GET /api/friends') return json(res,200,store.friends(user.id));
      if (ACTIONS.has(route)) {
        const data=await body(req,['username']);
        return json(res,200,store.changeTie(user.id,data.username,ACTIONS.get(route)));
      }
      if (route==='GET /api/ranking') return json(res,200,store.ranking(user.id));
      if (route==='PUT /api/profile') {
        store.saveProfile(user.id,await body(req,['nick','title','level','totalXP'],['ranked','share']));
        return json(res,200,store.session(user));
      }
      // Levels are always shown to friends and in the ranking; an older page may still ask to hide them.
      if (route==='DELETE /api/profile') throw new HttpError(410,'레벨은 이제 친구와 전체 랭킹에 항상 보여요.');
      throw new HttpError(404,'요청 경로를 찾을 수 없어요.');
    } catch(error) {
      if (res.destroyed) return;
      if (res.headersSent) return res.destroy();
      if (!(error instanceof HttpError)) console.error('Request failed',error.code || error.name);
      json(res,error.status||500,{error:error.status ? error.message : '요청 처리에 실패했어요.'});
    }
  });
  // Operator command and test fixtures use this in-process method. No HTTP route issues invites.
  server.issueInvite = () => origin + '/#invite=' + store.issueInvite();
  server.library = library;
  // Open event streams would keep close() waiting forever; end them first.
  const closeServer = server.close.bind(server);
  server.close = callback => { library.closeAll(); return closeServer(callback); };
  server.once('close',()=>store.close());
  return server;
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  process.umask(0o077);
  const port=Number(process.env.PORT||3000);
  const host=process.env.HOST||'127.0.0.1';
  const origin=process.env.PUBLIC_ORIGIN||('http://localhost:'+port);
  const prod=process.env.NODE_ENV==='production';
  if (prod && (!process.env.ATLAS_DB || process.env.ATLAS_DB===':memory:' || !origin.startsWith('https://'))) {
    throw Error('Production needs a persistent ATLAS_DB and HTTPS PUBLIC_ORIGIN.');
  }
  if (process.argv[2] === 'invite' && process.env.ATLAS_DB === ':memory:') {
    throw Error('Issuing an invite requires a persistent ATLAS_DB.');
  }
  const server=createAtlasServer({database:process.env.ATLAS_DB||join(homedir(),'.local/share/math-atlas/accounts.sqlite'),
    origin,registrationMode:process.env.ATLAS_REGISTRATION,trustedProxy:process.env.TRUST_PROXY_ADDRESS,
    library:process.env.ATLAS_LIBRARY_SEATS ? {capacity:Number(process.env.ATLAS_LIBRARY_SEATS)} : undefined});
  if (process.argv[2] === 'invite') {
    try { console.log(server.issueInvite()); } finally { server.close(); }
  } else if (process.argv.length > 2) {
    server.close();
    throw Error('Usage: node server/index.mjs [invite]');
  } else {
    const started = Date.now(), built = bankFiles().size;
    console.log(built ? 'Built ' + built + ' question bank files in ' + (Date.now() - started) + ' ms.' : 'Question banks are unavailable: see the build error above.');
    server.listen(port,host,()=>console.log('Math Atlas listening at '+host+':'+port+' for '+origin));
    for (const signal of ['SIGTERM','SIGINT']) process.once(signal,()=>server.close());
  }
}
