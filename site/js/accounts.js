// Account sessions live in the server's HttpOnly cookie. The offline progress and friend
// cards have their own storage. This panel only sends a learning summary on an explicit share.
'use strict';
MA.accounts = (() => {
  const t = (ko, en) => MA.lang.t(ko, en);
  const inviteToken = () => /^#invite=([0-9a-f]{64})$/.exec(location.hash)?.[1];
  const apiMessages = {
    "아이디는 영문, 숫자, 밑줄 3~32자로 입력하세요.": "Use 3–32 English letters, digits or underscores for your username.",
    "요청이 많아요. 잠시 후 다시 시도하세요.": "Too many requests. Please try again later.",
    "로그인이 혼잡해요. 잠시 후 다시 시도하세요.": "Sign-in is busy. Please try again shortly.",
    "비밀번호는 10~128자로 입력하세요.": "Use 10–128 characters for your password.",
    "사용할 수 없는 초대 링크예요. 운영자에게 새 링크를 요청해 주세요.": "This invitation is invalid or expired. Ask the operator for a new link.",
    "이미 사용 중인 아이디예요.": "That username is already in use.",
    "아이디 또는 비밀번호를 확인하세요.": "Check your username and password.",
    "공유할 프로필 값을 확인하세요.": "Check the details in your shared profile.",
    "해당 아이디를 찾을 수 없어요.": "That username was not found.",
    "다른 사용자의 아이디를 입력하세요.": "Enter someone else’s username.",
    "친구 목록과 받은 요청을 확인하세요.": "Check your friends and incoming requests.",
    "받은 요청이 없어요.": "No incoming request from this user.",
    "보낸 요청이 없어요.": "No outgoing request to this user.",
    "친구 상태를 확인하세요.": "Check whether this user is already a friend.",
    "JSON 형식으로 보내 주세요.": "The server expects JSON.",
    "요청 내용이 너무 커요.": "This request is too large.",
    "잘못된 JSON 요청이에요.": "The server could not read the request.",
    "허용된 항목만 보내 주세요.": "The request contained unexpected fields.",
    "페이지를 찾을 수 없어요.": "Page not found.",
    "사이트 주소를 확인하세요.": "Check the site address.",
    "이 사이트에서 다시 시도하세요.": "Open the game and try again.",
    "로그인해 주세요.": "Please sign in.",
    "요청 경로를 찾을 수 없어요.": "Request not found.",
    "요청 처리에 실패했어요.": "The server could not complete the request.",
    "도서관이 가득 찼어요. 잠시 후 다시 시도하세요.": "The library is full. Please try again later.",
    "도서관 자리가 해제됐어요. 다시 입장하세요.": "Your library seat was released. Please enter again.",
    "다른 창에서 도서관을 열었어요.": "The library was opened in another window.",
    "닉네임은 1~20자로 입력하세요.": "Use 1–20 characters for your nickname.",
    "도서관 요청 값을 확인하세요.": "Check the library request.",
    "열람실을 찾을 수 없어요.": "That reading room was not found.",
    "그 자리에 아무도 없어요.": "Nobody is sitting there now.",
    "이 사람은 도서관에서 친구 요청을 받지 않아요.": "This reader does not accept friend requests in the library."
  };
  async function api(path, method = 'GET', data) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch('/api/' + path, {
        method, mode: 'same-origin', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
        headers: data === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: data === undefined ? undefined : JSON.stringify(data),
        signal: controller.signal,
      });
      if (!res.headers.get('Content-Type')?.includes('application/json')) {
        throw Error(t("계정 서버에 연결할 수 없어요. 인터넷 연결과 사이트 주소를 확인해 주세요.", "Could not reach the account server. Check your connection and the site address."));
      }
      const result = await res.json();
      if (!res.ok) {
        const error = Error(Object.hasOwn(apiMessages, result.error) ? t(result.error, apiMessages[result.error]) : t("요청을 처리하지 못했어요. 다시 시도해 주세요.", "The request could not be completed. Please try again."));
        error.status = res.status;
        throw error;
      }
      return result;
    } catch (err) {
      if (err.name === 'TypeError' || err.name === 'AbortError') throw Error(t("계정 서버가 응답하지 않아요. 연결을 확인하고 다시 시도해 주세요.", "The account server did not respond. Check your connection and try again."));
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }

  // Where accounts can be used from this page: the server that served it ('server'), a separate game
  // server linked from a static copy ('linked', with its URL), a static copy with none ('pages'), or
  // a page that cannot talk to a server at all, such as file:// or an insecure address ('local').
  function access() {
    if (document.documentElement.dataset.host === 'pages') {
      const origin = document.documentElement.dataset.accountOrigin;
      if (origin) {
        try {
          const url = new URL(origin);
          if (url.protocol === 'https:' && /^[a-z0-9.:[\]\-]+$/i.test(url.host) &&
              url.origin === origin && url.origin !== location.origin) return { kind: 'linked', url: url.href };
        } catch { /* An invalid host setting leaves offline friend codes available. */ }
      }
      return { kind: 'pages' };
    }
    if (!['https:', 'http:'].includes(location.protocol) || !window.isSecureContext) return { kind: 'local' };
    return { kind: 'server' };
  }
  function panel(A) {
    const { h, confirmBox } = MA.ui;
    const section = h('section', { 'aria-label': t("온라인 친구", "Online friends") });
    const body = h('div', { class: 'online-body' });
    const status = h('p', { role: 'status', 'aria-live': 'polite', class: 'online-status' });
    section.append(h('h3', null, t("온라인 친구", "Online friends")), body, status);
    const where = access();
    if (where.kind === 'linked') {
      const game = new URL(where.url);
      game.hash = 'account';
      body.append(
        h('p', null, t('가입하거나 아이디로 친구를 추가하려면 계정 서버에서 지도를 여세요.', 'Open the game on the account server to sign up or add friends by username.')),
        h('a', { class: 'px-btn', href: game.href, rel: 'noreferrer' }, t('계정 서버에서 열기', 'Open game on account server')),
        h('small', null, game.host));
      return section;
    }
    if (where.kind === 'pages') {
      body.append(h('p', null, t("이 지도에서는 친구 코드로 학습 기록을 주고받을 수 있어요. 계정 가입과 아이디로 친구 추가는 계정 서버 연결 후 열려요.", "Use friend codes below to exchange study summaries. Account signup and friend requests will be available once a game server is connected.")));
      return section;
    }
    if (where.kind === 'local') {
      body.append(h('p', null, t("계정 친구는 HTTPS로 열린 Math Atlas에서 이용할 수 있어요. 이 기기에서는 아래의 친구 코드를 사용할 수 있어요.", "Open Math Atlas over HTTPS to use account friends. You can exchange friend codes below on this device.")));
      return section;
    }

    let session = null, lists = null;
    let publicSignup = false;
    const button = (label, onClick) => h('button', { type: 'button', class: 'px-btn', onclick: onClick }, label);
    const submit = label => h('button', { type: 'submit', class: 'px-btn primary' }, label);
    function usernameInput(label, props) {
      return h('label', { class: 'online-field' }, label, h('input', {
        name: 'username', type: 'text', required: true, minlength: '3', maxlength: '32',
        pattern: '[A-Za-z0-9_]{3,32}', title: t("영문, 숫자, 밑줄 3~32자", "3–32 letters, numbers or underscores"), autocapitalize: 'none', spellcheck: 'false', ...props,
      }));
    }

    let pending = false;
    async function run(action) {
      if (pending) return;
      pending = true;
      body.inert = true;
      section.setAttribute('aria-busy', 'true');
      status.textContent = t("연결 중…", "Connecting…");
      try {
        status.textContent = await action() || '';
      } catch (error) {
        if (error.status === 401 && session?.user) { session = null; lists = null; auth(false) }
        status.textContent = error.message;
      } finally {
        body.inert = false;
        section.removeAttribute('aria-busy');
        pending = false;
      }
    }

    async function connect() {
      session = await api('session');
      publicSignup = session.registrationMode === 'public';
      return showSession();
    }
    async function showSession() {
      if (!session.user) { auth(Boolean(inviteToken())); return }
      lists = null;
      account();
      lists = await api('friends');
      account();
    }
    function auth(signup) {
      const form = h('form', { class: 'online-form' },
        usernameInput(t("계정 아이디", "Username"), { autocomplete: 'username' }),
        h('label', { class: 'online-field' }, t("비밀번호", "Password"), h('input', {
          type: 'password', name: 'password', required: true, minlength: '10', maxlength: '128',
          autocomplete: signup ? 'new-password' : 'current-password',
        })),
        signup ? h('small', null, t("아이디는 영문·숫자·밑줄 3~32자, 비밀번호는 10~128자예요. 친구는 이 아이디로 요청을 보낼 수 있어요.", "Use 3–32 English letters, digits or underscores for your username and 10–128 characters for your password. Friends can send requests to this username.")) : null,
        h('div', { class: 'row' }, submit(signup ? t("가입하기", "Sign up") : t("로그인", "Sign in")),
          (publicSignup || inviteToken()) ? button(signup ? t("로그인으로", "Back to sign in") : (publicSignup ? t("새 계정 만들기", "Create an account") : t("초대로 가입", "Join with an invitation")), () => { status.textContent = ''; auth(!signup) })
            : h('small', null, t("새 계정은 운영자에게 받은 초대 링크에서 만들 수 있어요.", "To create an account, open an invitation link from the site operator."))));
      form.addEventListener('submit', e => {
        e.preventDefault();
        run(async () => {
          session = await api(signup ? 'signup' : 'login', 'POST', {
            username: form.elements.username.value.trim(), password: form.elements.password.value,
            ...(signup ? { invite: inviteToken() } : {}),
          });
          if (signup) history.replaceState(history.state, '', location.pathname + location.search);
          form.elements.password.value = '';
          await showSession();
          return signup ? t("가입했어요.", "Account created.") : t("로그인했어요.", "Signed in.");
        });
      });
      body.replaceChildren(form);
    }

    function friendAction(label, path, method, username, confirmRemove = false) {
      return button(label, () => run(async () => {
        if (confirmRemove && !await confirmBox(t("친구 삭제", "Remove friend"), t('@' + username + ' 님을 온라인 친구에서 삭제할까요?', 'Remove @' + username + ' from your friends?'), t("삭제", "Remove"))) return '';
        lists = await api(path, method, { username });
        account();
        return t('@' + username + ' · ' + label + ' 완료', '@' + username + ' · ' + label + ' ✓');
      }));
    }

    function describe(profile) {
      if (!profile) return t("공유한 학습 요약이 없어요.", "No study summary shared.");
      return [profile.nick, profile.title && A.map.game.titleLabel(profile.title), 'Lv ' + profile.level, profile.totalXP + ' XP'].filter(Boolean).join(' · ');
    }
    function account() {
      const id = session.user.username;
      const profile = MA.friends.profileOf(A.progress);
      const snapshot = { nick: profile.nick || t("탐험가", "Explorer"), title: A.map.game.titles.includes(A.progress.title) ? A.progress.title : '', level: A.map.level.level, totalXP: A.map.level.total };
      const search = h('form', { class: 'online-form' },
        usernameInput(t("친구의 계정 아이디", "Friend’s username"), { autocomplete: 'off' }), submit(t("친구 요청 보내기", "Send friend request")));
      search.addEventListener('submit', e => {
        e.preventDefault();
        run(async () => {
          lists = await api('friends/requests', 'POST', { username: search.elements.username.value.trim() });
          account();
          return t("친구 요청을 보냈어요.", "Friend request sent.");
        });
      });
      const nodes = [
        h('div', { class: 'row' }, h('strong', null, '@' + id),
          button(t("새로고침", "Refresh"), () => run(connect)),
          button(t("로그아웃", "Sign out"), () => run(async () => {
            await api('logout', 'POST', {}); session = null; lists = null; auth(false);
            return t("로그아웃했어요.", "Signed out.");
          }))),
        search,
      ];
      if (lists) {
        for (const [key, title] of [['incoming', t("받은 요청", "Incoming requests")], ['outgoing', t("보낸 요청", "Sent requests")], ['friends', t("온라인 친구 목록", "Friends")]]) {
          nodes.push(h('h4', null, title + ' (' + lists[key].length + ')'));
          for (const entry of lists[key]) {
            const user = entry.username;
            const row = h('div', { class: 'row online-person' }, h('span', null, '@' + user,
              key === 'friends' ? h('small', null, describe(entry.profile)) : null));
            if (key === 'incoming') row.append(friendAction(t("수락", "Accept"), 'friends/accept', 'POST', user), friendAction(t("거절", "Decline"), 'friends/reject', 'POST', user));
            if (key === 'outgoing') row.append(friendAction(t("요청 취소", "Cancel request"), 'friends/requests', 'DELETE', user));
            if (key === 'friends') row.append(friendAction(t("친구 삭제", "Remove friend"), 'friends', 'DELETE', user, true));
            nodes.push(row);
          }
        }
      }
      nodes.push(h('h4', null, t("친구에게 공유할 학습 요약", "Study summary for friends")),
        h('p', null, t("이 기기의 책과 장별 진도는 기기에 저장돼요. 아래 요약만 수락한 친구와 공유할 수 있어요.", "Books and chapter progress stay on this device. You can share the summary below with accepted friends.")),
        h('p', null, describe(snapshot)),
        h('button', { type: 'button', class: 'px-btn', onclick: () => run(async () => {
          await api('profile', 'PUT', snapshot);
          session.profile = snapshot;
          account();
          return t("친구에게 학습 요약을 공유했어요.", "Study summary shared with friends.");
        }) }, session.profile ? t("현재 요약으로 갱신", "Update shared summary") : t("이 요약 공유하기", "Share this summary")));
      if (session.profile) {
        nodes.push(h('p', null, t("마지막으로 공유한 요약 · ", "Last shared summary · ") + describe(session.profile)),
          button(t("공유 중단", "Stop sharing"), () => run(async () => {
            await api('profile', 'DELETE', {}); session.profile = null; account();
            return t("공유를 중단했어요.", "Your summary is no longer shared.");
          })));
      }
      body.replaceChildren(...nodes);
    }

    body.append(button(t("계정으로 친구 연결", "Connect with an account"), () => run(connect)));
    if (inviteToken() || location.hash === '#account') run(connect);
    return section;
  }
  return { panel, inviteToken, api, access };
})();
