// Verification helper (not part of the app).
// Expected values come from Figma get_metadata / get_design_context (frame-relative px, 1440x1024).
// Run inside overlay.html: const { audit } = await import('/docs/verification/audit.js'); audit('home')

const STYLE = {
  h1: { size: 28, weight: 700, lh: 28, ls: 0 },
  bodyMd: { size: 14, weight: 400, lh: 21, ls: -0.28 },
  bodySm: { size: 13, weight: 400, lh: 18.2, ls: 0 },
  labelSm: { size: 12, weight: 500, lh: 18, ls: 0 },
};
const LIGHT_C = {
  fg1: 'rgb(28, 28, 28)',
  fg2: 'rgb(106, 110, 114)',
  fg3: 'rgb(162, 164, 167)',
  inverse: 'rgb(255, 255, 255)',
  accent: 'rgb(87, 51, 235)',
};
// Figma Semantic "Dark" mode values
const DARK_C = {
  fg1: 'rgb(236, 238, 242)',
  fg2: 'rgb(163, 168, 176)',
  fg3: 'rgb(117, 122, 131)',
  inverse: 'rgb(255, 255, 255)',
  accent: 'rgb(165, 148, 255)',
};
// Specs reference C.*; values are swapped per run (see audit()).
const C = { ...LIGHT_C };

const common = [
  { name: 'Sidebar', sel: 'aside', box: [0, 0, 76, 1024] },
  { name: 'Logo', sel: 'aside > button', box: [21, 25, 34, 34] },
  { name: 'Nav 가이드', sel: 'nav button:nth-child(1)', box: [24, 74, 28, 28] },
  { name: 'Nav 채팅 목록', sel: 'nav button:nth-child(2)', box: [24, 117, 28, 28] },
  { name: 'Nav 검색', sel: 'nav button:nth-child(3)', box: [24, 160, 28, 28] },
  { name: 'Engine status', sel: 'main > div:first-child [role=status]', box: [1265, 25, 95, 18], style: 'labelSm', color: C.fg2 },
  { name: 'Theme toggle', sel: '[role=switch]', box: [1368, 20, 60, 28] },
];

const disclaimer = (y) => ({ name: 'Disclaimer', sel: 'p[class*=disclaimer]', box: [661, y, 196, 18], style: 'labelSm', color: C.fg3, inline: true });

const SPECS = {
  home: [
    ...common,
    { name: 'H1 heading', sel: 'h1', box: [380, 245, 756, 56], style: 'h1', color: C.fg1 },
    { name: 'Subtext', sel: 'section > p', box: [380, 317, 151, 42], style: 'bodyMd', color: C.fg3, inline: true },
    ...[0, 1, 2, 3].map((i) => ({ name: `Prompt card ${i + 1}`, sel: `section [class*=cardRow] > button:nth-child(${i + 1})`, box: [380 + 192 * i, 385, 180, 112] })),
    { name: 'Prompt card text', sel: 'section [class*=cardRow] > button span[class*=text]', style: 'labelSm', color: C.fg2 },
    { name: 'Refresh button', sel: 'section [class*=refresh] button', box: [380, 515, 135, 28], style: 'bodySm', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: 'Composer', sel: 'section form', box: [380, 577, 756, 158] },
    { name: 'Composer placeholder', sel: 'section form textarea', style: 'bodyMd' },
    { name: 'Composer domain select', sel: 'section form [aria-haspopup]', box: [995, 598, 120, 32], style: 'bodyMd', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: 'Composer 파일 첨부', sel: 'section form [class*=actions] button:nth-of-type(1)', box: [405, 684, 86, 28], style: 'bodySm', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: 'Composer counter', sel: 'section form [class*=counter]', style: 'bodyMd', color: C.fg3 },
    { name: 'Send button', sel: 'button[aria-label=보내기]', box: [1083, 682, 32, 32] },
    disclaimer(790),
  ],
  'search-default': [
    ...common,
    { name: 'H1 heading', sel: 'h1', box: [380, 200, 245, 28], style: 'h1', color: C.fg1, inline: true },
    { name: 'Subtext', sel: 'section > p', box: [380, 243, 381, 21], style: 'bodyMd', color: C.fg3, inline: true },
    { name: 'Search bar', sel: 'form[role=search]', box: [380, 289, 756, 64] },
    { name: 'Category select', sel: 'form[role=search] > div:nth-of-type(1) [aria-haspopup]', box: [396, 305, 132, 32], style: 'bodyMd', color: C.fg3, styleSel: 'span[class*=label]' },
    { name: 'Divider', sel: 'form[role=search] [class*=divider]', box: [538, 311, 1, 20] },
    { name: 'Query', sel: 'form[role=search] label', box: [549, 310.5, 398, 21] },
    { name: 'Query input', sel: 'form[role=search] input', style: 'bodyMd' },
    { name: 'Filter select', sel: 'form[role=search] > div:nth-of-type(2) [aria-haspopup]', box: [957, 305, 90, 32], style: 'bodyMd', color: C.fg3, styleSel: 'span[class*=label]' },
    { name: 'Category icon (layers) color', sel: 'form[role=search] > div:nth-of-type(1) [aria-haspopup] > span:first-child', color: C.fg2 },
    { name: 'Filter chevron color', sel: 'form[role=search] > div:nth-of-type(2) [aria-haspopup] > span:last-child', color: C.fg2 },
    { name: '검색 button', sel: 'form[role=search] button[type=submit]', box: [1057, 305, 63, 32], style: 'bodyMd', color: C.inverse, styleSel: 'span[class*=label]' },
    { name: '인기 키워드 label', sel: 'section h2', box: [380, 378, 55, 18], style: 'labelSm', color: C.fg2, inline: true },
    ...[[0, 81], [91, 93], [194, 81], [285, 70], [365, 70], [445, 81]].map(([x, w], i) => ({
      name: `Keyword chip ${i + 1}`, sel: `section [class*=chips] > button:nth-child(${i + 1})`, box: [380 + x, 411, w, 28], style: 'bodySm', color: C.fg2, styleSel: 'span[class*=label]',
    })),
    { name: '최근 그래프 label', sel: 'section [class*=sectionHeader] h2', box: [380, 469, 89, 18], style: 'labelSm', color: C.fg2, inline: true },
    { name: '전체 보기 button', sel: 'section [class*=sectionHeader] button', box: [1049, 464, 87, 28], style: 'bodySm', color: C.fg2, styleSel: 'span[class*=label]' },
    ...[0, 1, 2, 3].map((i) => ({ name: `Graph card ${i + 1}`, sel: `section [class*=cardRow] > button:nth-child(${i + 1})`, box: [380 + 191.5 * i, 507, 181.5, 112] })),
    { name: 'Graph card text', sel: 'section [class*=cardRow] > button span[class*=text]', style: 'labelSm', color: C.fg2 },
    disclaimer(790),
  ],
  'search-noresult': [
    ...common,
    { name: 'Category select (설비 데이터)', sel: 'form[role=search] > div:nth-of-type(1) [aria-haspopup]', box: [396, 305, 120, 32], style: 'bodyMd', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: 'Query value', sel: 'form[role=search] input', style: 'bodyMd', color: C.fg1 },
    { name: 'Filter select (최근 30일)', sel: 'form[role=search] > div:nth-of-type(2) [aria-haspopup]', box: [953, 305, 94, 32], style: 'bodyMd', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: '검색 결과 0건 label', sel: 'section h2', box: [380, 378, 65, 18], style: 'labelSm', color: C.fg2, inline: true },
    { name: 'Empty state box', sel: 'section [class*=empty_]', box: [380, 411, 756, 199] },
    { name: 'Empty icon', sel: 'section [class*=emptyIcon]', box: [742, 437, 32, 32] },
    { name: 'Empty title', sel: 'section [class*=emptyTitle]', box: [626.5, 479, 263, 21], style: 'bodyMd', color: C.fg1, inline: true },
    { name: 'Empty description', sel: 'section [class*=emptyText]', box: [602.5, 510, 311, 36], style: 'bodySm', color: C.fg3, inline: true },
    { name: '필터 초기화 button', sel: 'section [class*=empty_] button', box: [709, 556, 98, 28], style: 'bodySm', color: C.fg2, styleSel: 'span[class*=label]' },
    { name: '이런 키워드 label', sel: 'section > div:last-child h2', box: [380, 635, 133, 18], style: 'labelSm', color: C.fg2, inline: true },
    { name: 'Keyword chip 1', sel: 'section > div:last-child [class*=chips] > button:nth-child(1)', box: [380, 668, 81, 28] },
    disclaimer(790),
  ],
  chat: [
    ...common,
    { name: 'User bubble', sel: 'p[class*=bubble]', box: [610, 71, 526, 43], style: 'bodyMd', color: C.fg1 },
    { name: 'AI header', sel: 'article header', box: [380, 139, 190, 18] },
    { name: 'AI name', sel: 'article header span:first-child', style: 'labelSm', color: C.accent },
    { name: 'AI meta', sel: 'article header span:last-child', style: 'labelSm', color: C.fg3 },
    { name: 'Thinking step', sel: 'article [role=status]', box: [380, 172, 131, 18], style: 'labelSm', color: C.fg2 },
    { name: 'Answer', sel: 'article [class*=answer]', box: [380, 205, 756, 63], style: 'bodyMd', color: C.fg2 },
    { name: 'Chart card 1 (bar)', sel: 'article figure:nth-of-type(1)', box: [380, 283, 373, 221] },
    { name: 'Chart card 2 (donut)', sel: 'article figure:nth-of-type(2)', box: [763, 283, 373, 221] },
    { name: 'Chart card 3 (line)', sel: 'article figure:nth-of-type(3)', box: [380, 514, 373, 221] },
    { name: 'Chart card 4 (hbar)', sel: 'article figure:nth-of-type(4)', box: [763, 514, 373, 221] },
    { name: 'Chart title', sel: 'article figure span[class*=title]', box: [396, 299, 101, 21], style: 'bodyMd', color: C.fg1, inline: true },
    { name: 'Chart subtitle', sel: 'article figure span[class*=subtitle]', box: [396, 320, 121, 18], style: 'labelSm', color: C.fg3, inline: true },
    { name: 'Bar graph area', sel: 'article figure:nth-of-type(1) svg', box: [396, 348, 341, 140] },
    { name: 'Donut legend', sel: 'article figure:nth-of-type(2) ul', box: [954, 367, 107, 102] },
    { name: 'HBar graph', sel: 'article figure:nth-of-type(4) ul', box: [779, 579, 341, 130] },
    { name: 'Actions row', sel: 'article [class*=actions]', box: [380, 750, 367, 28] },
    { name: 'Composer', sel: 'form', box: [380, 803, 756, 158] },
    disclaimer(981),
  ],
};

const px = (v) => Math.round(parseFloat(v) * 100) / 100;

export function audit(screen, doc = document.getElementById('app')?.contentDocument ?? document, theme = 'light') {
  const win = doc.defaultView;
  const rows = [];
  const map = theme === 'dark' ? DARK_C : LIGHT_C;
  const swap = Object.fromEntries(Object.keys(LIGHT_C).map((k) => [LIGHT_C[k], map[k]]));
  for (const raw of SPECS[screen]) {
    const spec = raw.color ? { ...raw, color: swap[raw.color] ?? raw.color } : raw;
    const el = doc.querySelector(spec.sel);
    if (!el) {
      rows.push({ name: spec.name, result: 'MISSING', detail: spec.sel });
      continue;
    }
    const row = { name: spec.name };
    if (spec.box) {
      const block = el.getBoundingClientRect();
      let r = { x: block.x, y: block.y, width: block.width, height: block.height };
      if (spec.inline) {
        // Block-level text: x/width from the text run (Figma text boxes hug the text),
        // y/height from the line box (the range rect is only the glyph box).
        const range = doc.createRange();
        range.selectNodeContents(el);
        const text = range.getBoundingClientRect();
        const pad = parseFloat(win.getComputedStyle(el).paddingTop) || 0;
        r = { x: text.x, y: block.y + pad, width: text.width, height: block.height - pad };
      }
      const got = [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10);
      const delta = got.map((v, i) => Math.round((v - spec.box[i]) * 10) / 10);
      row.expected = spec.box.join(',');
      row.actual = got.join(',');
      row.maxDelta = Math.max(...delta.map(Math.abs));
    }
    if (spec.style || spec.color) {
      const target = spec.styleSel ? el.querySelector(spec.styleSel) ?? el : el;
      const cs = win.getComputedStyle(target);
      const issues = [];
      if (spec.style) {
        const s = STYLE[spec.style];
        if (!cs.fontFamily.includes('Asta Sans')) issues.push(`family=${cs.fontFamily}`);
        if (px(cs.fontSize) !== s.size) issues.push(`size=${cs.fontSize}`);
        if (Number(cs.fontWeight) !== s.weight) issues.push(`weight=${cs.fontWeight}`);
        if (Math.abs(px(cs.lineHeight) - s.lh) > 0.3) issues.push(`lh=${cs.lineHeight}`);
        const ls = cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing);
        if (Math.abs(ls - s.ls) > 0.01) issues.push(`ls=${cs.letterSpacing}`);
      }
      if (spec.color && cs.color !== spec.color) issues.push(`color=${cs.color} (exp ${spec.color})`);
      row.style = spec.style ?? '';
      row.styleIssues = issues.join('; ') || 'ok';
    }
    rows.push(row);
  }
  return rows;
}
