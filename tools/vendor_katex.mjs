// Build-time only: pinned npm archive, SHA-512 check, no package lifecycle scripts.
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, mkdirSync, cpSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const version='0.19.1';
const expected='jG8uKntjSEcm2EpQOh0XturpPuuC9r3Sq5HLHdsFdWZT27E672SF19QEi+of0/YeOy15lDgRhKvr5614uRrEfA==';
const tmp=mkdtempSync(join(tmpdir(),'atlas-katex-'));
const dest=fileURLToPath(new URL('../site/vendor/katex/',import.meta.url));
try {
 const res=await fetch('https://registry.npmjs.org/katex/-/katex-'+version+'.tgz',{signal:AbortSignal.timeout(60000),redirect:'error'});
 if(!res.ok)throw Error('KaTeX package download: '+res.status);
 const bytes=Buffer.from(await res.arrayBuffer());
 if(createHash('sha512').update(bytes).digest('base64')!==expected)throw Error('KaTeX archive integrity mismatch');
 const archive=join(tmp,'katex.tgz');writeFileSync(archive,bytes);
 execFileSync('tar',['-xzf',archive,'-C',tmp]);
 const pkg=join(tmp,'package'),dist=join(pkg,'dist');
 if(JSON.parse(readFileSync(join(pkg,'package.json'),'utf8')).version!==version)throw Error('Incorrect KaTeX version');
 const fontDir=join(dist,'fonts');
 const names=readdirSync(fontDir).filter(x=>/^KaTeX_[\w-]+\.(?:woff2|woff|ttf)$/.test(x));
 if(!names.some(x=>x.endsWith('.woff2')))throw Error('Missing KaTeX fonts');
 const style=readFileSync(join(dist,'katex.min.css'),'utf8');
 for(const match of style.matchAll(/url\(["']?fonts\/([^)"']+)["']?\)/g))if(!names.includes(match[1]))throw Error('Missing font '+match[1]);
 rmSync(dest,{recursive:true,force:true});mkdirSync(join(dest,'fonts'),{recursive:true});
 for(const name of ['katex.min.js','katex.min.css'])cpSync(join(dist,name),join(dest,name));
 cpSync(join(pkg,'LICENSE'),join(dest,'LICENSE.txt'));
 for(const name of names)cpSync(join(fontDir,name),join(dest,'fonts',name));
 console.log('Bundled KaTeX '+version+' with '+names.length+' font files.');
} finally {rmSync(tmp,{recursive:true,force:true});}
