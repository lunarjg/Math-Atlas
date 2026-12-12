// Live only. A closed chat neither buffers nor announces incoming messages.
'use strict';
MA.libraryChat = () => {
  const { h } = MA.ui;
  const t = MA.lang.t;
  const onlineOnly = t('공동 열람실에서만 채팅할 수 있어요.', 'Chat is available in the shared room only.');
  const openLabel = t('채팅 열기', 'Open chat'), closeLabel = t('채팅 닫기', 'Close chat');
  const toggle = h('button', { type: 'button', class: 'px-btn', 'data-lib': 'chat', disabled: true,
    'aria-expanded': 'false', 'aria-controls': 'libChat', 'aria-describedby': 'libChatHint',
    onclick: () => panel.hidden ? open() : close() }, openLabel);
  const hint = h('small', { id: 'libChatHint', class: 'lib-note' }, onlineOnly);
  const log = h('div', { role: 'log', tabindex: '0', class: 'lib-chat-log',
    'aria-label': t('열람실 대화', 'Room messages'), 'aria-live': 'polite' });
  const input = h('input', { type: 'text', autocomplete: 'off', enterkeyhint: 'send',
    'aria-label': t('메시지', 'Message'), placeholder: t('메시지 · 최대 200자', 'Message · 200 characters') });
  const send = h('button', { type: 'submit', class: 'px-btn primary', disabled: true }, t('전송', 'Send'));
  const error = h('small', { role: 'status' });
  const panel = h('section', { id: 'libChat', hidden: true, 'aria-label': t('열람실 채팅', 'Room chat') },
    h('small', null, t('이 방에 공개돼요. 닫으면 대화가 지워져요.', 'Visible to readers in this room. Closing clears your chat.')),
    log, h('form', { onsubmit: submit }, input, send), error);
  let stream = null, connection = null, pending = false, version = 0;
  const tooLong = () => [...input.value.trim()].length > 200;
  function update() {
    send.disabled = pending || panel.hidden || !input.value.trim() || tooLong();
  }
  input.addEventListener('input', () => {
    error.textContent = tooLong() ? t('200자 이내로 입력해 주세요.', 'Use up to 200 characters.') : '';
    update();
  });
  function open() {
    if (toggle.disabled) return;
    panel.hidden = false;
    toggle.textContent = closeLabel;
    toggle.setAttribute('aria-expanded', 'true');
    input.focus();
  }
  function close() {
    if (panel.hidden) return;
    version++;
    panel.hidden = true;
    toggle.textContent = openLabel;
    toggle.setAttribute('aria-expanded', 'false');
    input.value = error.textContent = '';
    log.replaceChildren();
    pending = false;
    update();
    if (!toggle.disabled) toggle.focus();
  }
  function available(ready) {
    toggle.disabled = !ready;
    hint.hidden = ready;
    if (ready) toggle.removeAttribute('aria-describedby');
    else { toggle.setAttribute('aria-describedby', 'libChatHint'); close() }
  }
  function reset() {
    stream = connection = null;
    hint.textContent = onlineOnly;
    available(false);
  }
  function bind(es, conn, me) {
    reset();
    stream = es;
    connection = conn;
    hint.textContent = t('채팅에 연결하는 중…', 'Connecting to chat…');
    es.addEventListener('open', () => { if (stream === es) available(true) });
    es.addEventListener('error', () => { if (stream === es) available(false) });
    es.addEventListener('chat', e => {
      if (stream !== es || panel.hidden) return;
      let m;
      try { m = JSON.parse(e.data) } catch { return }
      if (typeof m?.nick !== 'string' || typeof m.text !== 'string') return;
      const bottom = log.scrollHeight - log.clientHeight - log.scrollTop < 12;
      // h() appends strings as text nodes. Peer content never becomes HTML.
      log.append(h('p', null, h('strong', null, h('bdi', null, m.nick), m.pid === me ? t(' (나)', ' (me)') : ''),
        ' ', h('bdi', null, m.text)));
      if (log.childElementCount > 50) log.firstElementChild.remove();
      if (bottom || m.pid === me) log.scrollTop = log.scrollHeight;
    });
  }
  async function submit(e) {
    e.preventDefault();
    if (pending || panel.hidden || !connection || !input.value.trim() || tooLong()) return;
    const draft = input.value, current = version;
    pending = true;
    error.textContent = '';
    update();
    try {
      await MA.accounts.api('library/chat', 'POST', { conn: connection, text: draft.trim() });
      if (current === version && input.value === draft) input.value = '';
    } catch (err) {
      if (current !== version) return;
      if (err.status === 429) error.textContent = t('잠시 후 다시 보내 주세요.', 'Wait a moment before sending again.');
      else if ([401,404,409].includes(err.status)) error.textContent = t('공동 열람실에 다시 입장해 주세요.', 'Please rejoin the shared room.');
      else if (err.status === 400) error.textContent = t('메시지 내용을 확인해 주세요.', 'Check your message and try again.');
      else error.textContent = t('전송을 확인할 수 없어요. 연결을 확인해 주세요.', 'Could not confirm delivery. Check your connection.');
    } finally {
      if (current === version) { pending = false; update() }
    }
  }
  return { toggle, hint, panel, close, bind, reset };
};
