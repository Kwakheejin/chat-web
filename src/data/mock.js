// Static mock data taken from the Figma screens. Replace with API data later.

export const USER_NAME = '이승연';

export const DOMAIN_OPTIONS = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const CATEGORY_OPTIONS = [
  { value: 'all', label: '전체 카테고리' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const FILTER_OPTIONS = [
  { value: '7d', label: '최근 7일' },
  { value: '30d', label: '최근 30일' },
  { value: '90d', label: '최근 90일' },
];

// Two sets so "추천 질문 새로고침" has something to rotate to.
export const PROMPT_SETS = [
  [
    { lines: ['설비 이상 징후 원인과', '조치 이력 찾아줘'], icon: 'activity' },
    { lines: ['이번 주 현장 작업일지', '요약해줘'], icon: 'file-text' },
    { lines: ['자재 입출고 데이터에서', '이상 패턴 분석해줘'], icon: 'trending-up' },
    { lines: ['안전 점검 체크리스트', '초안 작성해줘'], icon: 'shield-check' },
  ],
  [
    { lines: ['라인별 설비 가동률', '비교해줘'], icon: 'trending-up' },
    { lines: ['지난달 품질 불량', '원인 정리해줘'], icon: 'activity' },
    { lines: ['월간 리포트 초안', '만들어줘'], icon: 'file-text' },
    { lines: ['구역별 안전 점검', '미흡 항목 알려줘'], icon: 'shield-check' },
  ],
];

export const POPULAR_KEYWORDS = ['설비 가동률', '작업일지 요약', '자재 입출고', '안전 점검', '이상 징후', '월간 리포트'];

export const RECENT_GRAPHS = [
  { title: '설비별 월간 가동률 추이', date: '11월 28일 생성', icon: 'trending-up', category: 'equipment' },
  { title: '라인별 이상 징후 발생 건수', date: '11월 26일 생성', icon: 'activity', category: 'equipment' },
  { title: '주간 작업일지 처리 현황', date: '11월 24일 생성', icon: 'file-text', category: 'all' },
  { title: '구역별 안전 점검 이행률', date: '11월 21일 생성', icon: 'shield-check', category: 'all' },
];

// Searchable corpus (titles matched against the query).
export const SEARCH_INDEX = [
  ...RECENT_GRAPHS,
  { title: '설비 가동률 일일 리포트', date: '11월 20일 생성', icon: 'trending-up', category: 'equipment' },
  { title: '자재 입출고 월간 현황', date: '11월 18일 생성', icon: 'layers', category: 'material' },
  { title: '작업일지 요약 (11월 3주)', date: '11월 17일 생성', icon: 'file-text', category: 'all' },
  { title: '안전 점검 체크리스트 초안', date: '11월 15일 생성', icon: 'shield-check', category: 'all' },
  { title: '이상 징후 조치 이력', date: '11월 12일 생성', icon: 'activity', category: 'equipment' },
  { title: '월간 리포트 (10월)', date: '11월 3일 생성', icon: 'file-text', category: 'all' },
];

export const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월'];

// Monthly credits — derived from the Figma bar heights (1px = 70 credits); sums to 48,600.
export const MONTHLY_CREDITS = [3120, 3480, 3950, 4210, 3870, 4460, 4720, 5180, 6830, 4510, 4270];

export const FEATURE_SHARE = [
  { label: '데이터 분석', value: 42, color: 'var(--surface-brand-primary)' },
  { label: '보고서 생성', value: 28, color: 'var(--surface-neutral-strong-inverse)' },
  { label: '문서 요약', value: 18, color: 'var(--surface-neutral-strong)' },
  { label: '기타', value: 12, color: 'var(--icon-neutral-tertiary)' },
];

export const DEPARTMENT_CREDITS = [
  { label: '생산팀', value: 15200 },
  { label: '품질팀', value: 12400 },
  { label: '설비팀', value: 10900 },
  { label: '안전팀', value: 6300 },
  { label: '기타', value: 3800 },
];

export const MONTHLY_BUDGET = 5000;

export const INITIAL_CONVERSATION = [
  {
    id: 'u1',
    role: 'user',
    text: '2026년 1월~11월 월별 크레딧 사용량으로 보고서 만들어줘. 어떤 그래프가 좋을지도 제안해줘',
  },
  {
    id: 'a1',
    role: 'assistant',
    time: '오후 6:42',
    step: '분석 완료 · 4단계 · 9초',
    paragraphs: [
      '1월부터 11월까지 총 48,600 크레딧을 사용했고, 월평균은 약 4,420 크레딧이에요. 프로젝트 마감이 몰린 9월에 6,830 크레딧으로 가장 많이 사용했어요.',
      '보고서에 넣기 좋은 그래프 4가지를 제안해 드릴게요. 원하는 그래프를 골라 보세요.',
    ],
    charts: true,
  },
];
