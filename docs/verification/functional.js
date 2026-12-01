// Verification helper (not part of the app): scripted interaction checks.
// Run on the app page (http://localhost:5173/): const { runFunctional } = await import('/docs/verification/functional.js'); await runFunctional()

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const nav = (label) => $(`nav button[aria-label="${label}"]`);
const screenName = () => {
  if ($('form[role=search]')) return 'search';
  if ($('article')) return 'chat';
  if ($('h1')?.textContent.includes('안녕하세요')) return 'home';
  return 'unknown';
};
const key = (el, k, extra = {}) =>
  el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...extra }));
const setValue = (el, v) => {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};

/** Text elements whose content is cut off (overflow hidden/clip with scroll size > box). */
export function findClipping() {
  const out = [];
  for (const el of $$('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (el.closest('.visually-hidden') || el.matches('textarea, input')) continue;
    const clips = ['hidden', 'clip'].includes(cs.overflowX) || ['hidden', 'clip'].includes(cs.overflowY);
    if (!clips) continue;
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) {
      if (el.textContent.trim()) out.push(`${el.tagName.toLowerCase()}.${el.className.split(' ')[0]} "${el.textContent.trim().slice(0, 20)}"`);
    }
  }
  return out;
}

/** Elements that stick out of the viewport horizontally. */
export function findOffscreen() {
  const w = document.documentElement.clientWidth;
  return $$('main *')
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > w + 0.5 || r.left < -0.5) && !el.closest('.visually-hidden') && getComputedStyle(el).position !== 'fixed';
    })
    .slice(0, 10)
    .map((el) => `${el.tagName.toLowerCase()}.${el.className.split(' ')[0]} right=${Math.round(el.getBoundingClientRect().right)}`);
}

export async function runFunctional() {
  const results = [];
  const check = (id, name, ok, evidence) => results.push({ id, name, result: ok ? 'Pass' : 'Fail', evidence });

  // --- Navigation ---
  $('aside > button').click(); await wait(100);
  nav('검색').click(); await wait(150);
  check('N1', '사이드바 검색 → 검색 화면', screenName() === 'search', `screen=${screenName()}, aria-current=${nav('검색').getAttribute('aria-current')}`);
  nav('채팅 목록').click(); await wait(150);
  check('N2', '사이드바 채팅 목록 → 채팅 화면', screenName() === 'chat', `screen=${screenName()}, aria-current=${nav('채팅 목록').getAttribute('aria-current')}`);
  $('aside > button').click(); await wait(150);
  check('N3', '로고 → 홈', screenName() === 'home', `screen=${screenName()}`);
  // decision 5-5: buttons without a designed target show the "준비 중" notice
  const toastText = () => $('[aria-live=polite][role=status] > div')?.textContent ?? '';
  const soon = '준비 중인 기능이에요';
  nav('가이드').click(); await wait(100);
  check('N4', '사이드바 가이드 → "준비 중" 안내', screenName() === 'home' && toastText() === soon, `screen=${screenName()} 유지, 안내="${toastText()}"`);
  nav('검색').click(); await wait(150);
  $$('section [class*=sectionHeader] button')[0].click(); await wait(100);
  check('N5', '전체 보기 → "준비 중" 안내', toastText() === soon, `안내="${toastText()}"`);
  nav('채팅 목록').click(); await wait(150);
  const acts = $$('article [class*=actions] button');
  const seen = [];
  for (const b of acts) { b.click(); await wait(60); seen.push(toastText() === soon); }
  check('N6', '답변 액션 3개 → "준비 중" 안내', acts.length >= 3 && seen.every(Boolean), `버튼 ${acts.length}개, 안내 표시 ${seen.filter(Boolean).length}개`);
  await wait(2100);
  check('N7', '안내는 2초 뒤 사라짐', toastText() === '', `2.1초 후 안내="${toastText()}"`);
  $('aside > button').click(); await wait(150);

  // --- Home ---
  const before = $$('section [class*=cardRow] > button').map((b) => b.textContent).join('|');
  $('section [class*=refresh] button').click(); await wait(100);
  const after = $$('section [class*=cardRow] > button').map((b) => b.textContent).join('|');
  check('H1', '추천 질문 새로고침 → 카드 교체', before !== after && $$('section [class*=cardRow] > button').length === 4, `카드 4개, 내용 변경=${before !== after}`);
  $('section [class*=refresh] button').click(); await wait(100);

  const ta = $('textarea');
  setValue(ta, 'abc'); await wait(50);
  check('I1', '입력 시 글자 수 표시', $('[class*=counter]').textContent === '3/1000', `counter="${$('[class*=counter]').textContent}"`);
  check('I2', '최대 1000자 제한 속성', ta.maxLength === 1000, `maxLength=${ta.maxLength}`);
  ta.focus(); ta.select();
  document.execCommand('insertText', false, 'x'.repeat(1005)); await wait(50);
  check('I3', '1000자 초과 입력 차단 (실제 입력 경로)', ta.value.length === 1000, `insertText 1005자 → value.length=${ta.value.length}, counter="${$('[class*=counter]').textContent}"`);

  setValue(ta, '   '); await wait(30);
  key(ta, 'Enter'); await wait(150);
  check('I4', '공백만 입력 후 Enter → 전송 안 됨', screenName() === 'home', `screen=${screenName()}`);
  setValue(ta, '첫 줄'); await wait(30);
  const shiftEvt = new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true, cancelable: true });
  ta.dispatchEvent(shiftEvt); await wait(100);
  check('I5', 'Shift+Enter → 전송 안 함(줄바꿈 허용)', screenName() === 'home' && !shiftEvt.defaultPrevented, `screen=${screenName()}, defaultPrevented=${shiftEvt.defaultPrevented}`);
  const imeEvt = new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true });
  ta.dispatchEvent(imeEvt); await wait(100);
  check('I6', '한글 조합 중 Enter(isComposing) → 전송 안 함', screenName() === 'home', `screen=${screenName()} (합성 이벤트로 확인, 실제 IME 아님)`);
  setValue(ta, '테스트 질문입니다'); await wait(30);
  key(ta, 'Enter'); await wait(200);
  const bubbles = $$('p[class*=bubble]').map((p) => p.textContent);
  check('I7', 'Enter → 전송 후 채팅 화면에 말풍선 추가', screenName() === 'chat' && bubbles.at(-1) === '테스트 질문입니다', `screen=${screenName()}, 마지막 말풍선="${bubbles.at(-1)}"`);
  const list = $('[class*=conversation]');
  check('I8', '전송 후 대화 맨 아래로 스크롤', Math.abs(list.scrollTop + list.clientHeight - list.scrollHeight) <= 2, `scrollTop+clientHeight=${Math.round(list.scrollTop + list.clientHeight)}, scrollHeight=${list.scrollHeight}`);
  check('I9', '전송 후 입력창 비움', $('textarea').value === '' && $('[class*=counter]').textContent === '0/1000', `value="${$('textarea').value}"`);

  $('aside > button').click(); await wait(150);
  const card = $('section [class*=cardRow] > button');
  const cardText = card.textContent;
  card.click(); await wait(200);
  check('H2', '추천 질문 카드 클릭 → 해당 질문 전송', screenName() === 'chat' && $$('p[class*=bubble]').at(-1).textContent.replace(/\s/g, '') === cardText.replace(/\s/g, ''), `마지막 말풍선="${$$('p[class*=bubble]').at(-1).textContent}"`);

  // file inputs
  $('aside > button').click(); await wait(150);
  const fileInputs = $$('form input[type=file]');
  let clicked = [];
  fileInputs.forEach((inp, i) => { inp.click = () => clicked.push(i); });
  $$('form [class*=actions] button').forEach((b) => b.click()); await wait(50);
  check('I10', '파일/이미지 첨부 버튼 → 파일 선택 input 호출', clicked.join() === '0,1' && fileInputs[1].accept === 'image/*', `호출=${clicked.join()}, 이미지 accept="${fileInputs[1].accept}" (실제 파일 선택 창은 자동화로 확인 불가)`);

  // --- Select ---
  const trig = $('form [aria-haspopup]');
  trig.click(); await wait(80);
  check('S1', 'Select 클릭 → 메뉴 열림', trig.getAttribute('aria-expanded') === 'true' && $$('[role=option]').length === 3, `aria-expanded=${trig.getAttribute('aria-expanded')}, 옵션 ${$$('[role=option]').length}개`);
  key(trig, 'Escape'); await wait(80);
  check('S2', 'Esc → 메뉴 닫힘', trig.getAttribute('aria-expanded') === 'false' && !$('[role=listbox]'), `aria-expanded=${trig.getAttribute('aria-expanded')}`);
  key(trig, 'ArrowDown'); await wait(80);
  key(trig, 'ArrowDown'); await wait(80);
  key(trig, 'Enter'); await wait(80);
  check('S3', '키보드 ↓↓ Enter → 두 번째 항목 선택', trig.textContent.includes('설비 데이터'), `trigger="${trig.textContent}"`);
  trig.click(); await wait(80);
  document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await wait(80);
  check('S4', '바깥 클릭 → 메뉴 닫힘', !$('[role=listbox]'), `listbox=${!!$('[role=listbox]')}`);

  // domain scope survives home → chat (regression for the bug found on 2026-12-01)
  setValue($('textarea'), '도메인 유지 확인'); await wait(30);
  key($('textarea'), 'Enter'); await wait(200);
  check('S5', '선택한 도메인이 홈 → 채팅 화면에서 유지', screenName() === 'chat' && $('form [aria-haspopup]').textContent.includes('설비 데이터'), `채팅 화면 Select="${$('form [aria-haspopup]').textContent}"`);
  $('aside > button').click(); await wait(150);

  // --- Theme toggle ---
  const sw = $('[role=switch]');
  sw.click(); await wait(80);
  const on = sw.getAttribute('aria-checked') === 'true' && document.documentElement.dataset.theme === 'dark';
  sw.click(); await wait(80);
  check('T1', '테마 토글 상태 전환(aria-checked, data-theme)', on && sw.getAttribute('aria-checked') === 'false', `dark→light 왕복 확인, 현재 data-theme=${document.documentElement.dataset.theme}`);

  // --- Search ---
  nav('검색').click(); await wait(150);
  const form = $('form[role=search]');
  const input = $('input[type=search]', form);
  setValue(input, ''); form.requestSubmit(); await wait(100);
  check('Q1', '빈 검색어 → 기본 화면 유지', !!$$('section h2').find((h) => h.textContent === '인기 키워드'), `제목: ${$$('section h2').map((h) => h.textContent).join(', ')}`);
  setValue(input, '냉각수 펌프 진동 이력'); form.requestSubmit(); await wait(100);
  check('Q2', '결과 없는 검색 → 결과 없음 화면', $('section h2').textContent === '검색 결과 0건' && !!$('[class*=emptyTitle]'), `"${$('section h2').textContent}", "${$('[class*=emptyTitle]')?.textContent}"`);
  $('[class*=empty_] button').click(); await wait(100);
  check('Q3', '필터 초기화 → 검색어·필터 초기화, 기본 화면', input.value === '' && $('section h2').textContent === '인기 키워드', `input="${input.value}", 첫 제목="${$('section h2').textContent}"`);
  $('section [class*=chips] button').click(); await wait(100);
  check('Q4', '키워드 칩 클릭 → 해당 검색어로 검색', input.value === '설비 가동률' && /검색 결과 \d+건/.test($('section h2').textContent), `input="${input.value}", "${$('section h2').textContent}"`);
  setValue(input, '자재'); key(input, 'Enter');
  form.requestSubmit(); await wait(100);
  check('Q5', '결과 있는 검색 → 카드 표시', $$('section [class*=cardRow] > button').length > 0, `"${$('section h2').textContent}", 카드 ${$$('section [class*=cardRow] > button').length}개`);

  results.push({ id: 'C1', name: '잘림(overflow로 잘린 텍스트)', result: findClipping().length ? 'Fail' : 'Pass', evidence: findClipping().join('; ') || '검색 결과 화면: 없음' });
  return results;
}

/** Clipping + off-screen check on every screen (call per viewport). */
export async function runLayoutChecks() {
  const out = {};
  const go = async (name, fn) => {
    await fn(); await wait(250);
    out[name] = {
      hScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      docWidth: document.documentElement.scrollWidth,
      clipped: findClipping(),
      offscreen: findOffscreen(),
    };
  };
  await go('home', async () => $('aside > button').click());
  await go('search', async () => nav('검색').click());
  await go('search-noresult', async () => {
    const f = $('form[role=search]');
    setValue($('input[type=search]', f), '냉각수 펌프 진동 이력');
    await wait(50);
    f.requestSubmit();
  });
  await go('chat', async () => nav('채팅 목록').click());
  await go('home-select-open', async () => {
    $('aside > button').click(); await wait(150);
    $('form [aria-haspopup]').click();
  });
  return out;
}
