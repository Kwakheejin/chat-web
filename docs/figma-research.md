# Figma 디자인 조사 결과

- 조사일: 2026-12-01
- 출처: Figma 파일 `DPju12snEMCuohSDB6bof1` (파일명 "곽희진"), Page 1 (`0:1`)
- 조사 방법: Figma MCP (`get_metadata`, `get_variable_defs`, `get_design_context`, `get_screenshot`, `get_libraries`)
- 상태: **조사만 완료. 구현 코드 없음. 승인 대기.**

---

## 1. 화면 목록

| 화면 | Node ID | 크기 | 설명 |
|------|---------|------|------|
| `light/AImain` | 2002:79 | 1440×1024 | AI 채팅 홈 (인사말 + 추천 질문 카드 4개 + 입력창) |
| `light/Search-01-Default` | 2005:292 | 1440×1024 | 검색 기본 (검색바 + 인기 키워드 + 최근 그래프 카드 4개) |
| `light/Search-02-NoResult` | 2005:482 | 1440×1024 | 검색 결과 없음 (Empty State + 추천 키워드) |
| `light/ChatList-04-CreditReport` | 2008:464 | 1440×1024 | 대화 화면 (사용자 말풍선 + AI 답변 + 차트 카드 4개 + 액션 + 입력창) |

- 모든 화면 이름 앞에 `light/`가 붙어 있고, **다크 화면은 없음**.
- 이름에 `ChatList-04`가 있어 01–03 화면이 따로 있을 것으로 보이나 파일에는 없음.
- 컴포넌트 시트(캔버스 x≥1890): Button, Card/Prompt, Status/Engine, Field/Composer, Field/Select, Toggle, Menu/List, Logo, Sidebar, Icon 15종.

## 2. 레이아웃 & 그리드

| 항목 | 값 |
|------|-----|
| 기준 뷰포트 | 1440 × 1024 (데스크톱 1종만 있음) |
| 사이드바 | 왼쪽 고정, 폭 76px, 높이 100%, 흰 배경 + 오른쪽 1px 테두리 `#eaeaea`, 위쪽 패딩 25, 세로 간격 15 |
| 사이드바 구성 | Logo 34×34 (반경 12, `#1a1a1a`) → 내비 아이콘 버튼 3개 28×28 (가이드/book-open, 채팅 목록/message-square, 검색/search). 활성 항목은 원형 배경 `#f1f4f8` |
| 사이드바 숨김 요소 | 아래쪽 icon(21×21), Avatar(32×32 원)가 `hidden=true` — 나중에 쓸 예정으로 보임 |
| 본문 컬럼 | 폭 **756px 고정**, x=380 (사이드바를 뺀 영역 1364px의 가운데: 76 + (1364−756)/2 = 380) |
| 본문 세로 위치 | 홈 top 245, 검색 top 200, 대화 top 70 (홈과 검색은 대략 세로 가운데) |
| 상단 오른쪽 | System Controls (x=1265, y=20): 엔진 상태 + 테마 토글, 간격 8 |
| 하단 안내문 | "AI가 부정확한 정보를 제공할 수 있습니다." 12px, 가운데 정렬, 홈/검색 y=790, 대화 y=981 |
| 카드 그리드 | 4열 flex, 간격 12px (홈 추천 카드) / 10px (검색 그래프 카드는 181.5 폭, 간격 10) |
| 차트 그리드 | 2×2, 카드 373×221, 간격 10 |
| 레이아웃 그리드(Figma Layout Grid) | **설정 없음** — 위 값은 auto-layout에서 읽은 것 |

## 3. 컬러 토큰 (Figma Variables, Light 모드만)

### Surface
| 토큰 | 값 | 사용처 |
|------|-----|--------|
| `--surface-neutral-primary` | `#f4f6f9` | 페이지 배경, Disabled 배경 |
| `--surface-neutral-secondary` | `#ffffff` | 사이드바, 카드, 입력창 |
| `--surface-neutral-tertiary` | `#f1f4f8` | Alternative 버튼, Select, 차트 트랙 |
| `--surface-neutral-strong` | `#6a6e72` | (토글 추정) |
| `--surface-neutral-inverse` | `#1a1a1a` | 로고 배경 |
| `--surface-neutral-strong-inverse` | `#2b3444` | 도넛 차트 "보고서 생성" (추정) |
| `--surface-brand-primary` | `#5b3fe8` | Main 버튼, 전송 버튼, 강조 막대 |
| `--surface-success-primary` | `#2e7d51` | 엔진 연결 상태 점 |

### Foreground / Icon
| 토큰 | 값 |
|------|-----|
| `--foreground-neutral-primary` | `#1c1c1c` |
| `--foreground-neutral-secondary` | `#6a6e72` |
| `--foreground-neutral-tertiary` | `#a2a4a7` |
| `--foreground-neutral-inverse` | `#ffffff` |
| `--icon-neutral-secondary` | `#6a6e72` |
| `--icon-neutral-tertiary` | `#a2a4a7` |
| `--icon-neutral-inverse` | `#ffffff` |
| `--icon-neutral-on-strong` | `#f1f4f8` |

### 그라데이션 (텍스트용, `background-clip: text`)
| 토큰 | 값 | 사용처 |
|------|-----|--------|
| `--foreground-primary-gradation-highlight-from → to` | `#a13d99 → #7042db` | 사용자 이름 "이승연님" |
| `--foreground-primary-gradation-heading-from → via → to` | `#121212 → #241c52 → #5733eb` | "무엇이 궁금하신가요?" |
| `--foreground-primary-gradation-heading-to` 단독 | `#5733eb` | AI 이름, 차트 강조 숫자 |

### Border
| 토큰 | 값 |
|------|-----|
| `--border-neutral-primary` | `#dae3ef` (카드·입력창 기본) |
| `--border-neutral-secondary` | `#eaeaea` (사이드바, Disabled) |
| `--border-neutral-strong` | `#c2cddd` (Select Open) |

## 4. 타이포그래피

폰트: **Asta Sans** (Regular 400 / Medium 500 / Bold 700)

| 스타일 | 크기 | 굵기 | 줄높이 | 자간 | 사용처 |
|--------|------|------|--------|------|--------|
| Heading/H1 | 28 | 700 | 1.0 | 0 | 인사말, 검색 제목 |
| Body/Medium | 14 | 400 | 1.5 | −0.28px (−2%) | 본문, 입력, 버튼 Medium |
| Body/Small | 13 | 400 | 1.4 | 0 | 버튼 Small, 고스트 액션 |
| Label/Small | 12 | 500 | 1.5 | 0 | 카드 문구, 캡션, 범례, 안내문 |

## 5. 간격 · 반경 · 그림자

| 분류 | 토큰 | 값 |
|------|------|-----|
| Spacing | `--spacing-scale-05/10/15/20/25` | 5 / 10 / 15 / 20 / 25 px (5 단위) |
| 토큰 밖 간격 | 하드코딩 | 8 (System Controls), 12 (홈 카드 간격), 16/18/26/34 (섹션 위쪽 패딩) |
| Radius | `--radius-container-medium` | 12 (카드, 입력창, 로고, 메뉴) |
| | `--radius-control-large` | 14 (Select, 메뉴 항목) |
| | `--radius-control-full` | 9999 (버튼, 칩, 차트 트랙) |
| Effect | `Elevation/Raised/Small` | `0 1px 3px #00000038` (토글 손잡이) |

## 6. 컴포넌트

| 컴포넌트 | Variant / Props | 핵심 스펙 |
|----------|-----------------|-----------|
| **Button** (2002:149) | Type: Main / Alternative / Outlined / Ghost · Size: Medium 32 / Small 28 · State: Default / Disabled · Icon only · leadingIcon / trailingIcon / label | 폭 Hug, 좌우 패딩 10, 아이콘-라벨 간격 5, 반경 full. Main=브랜드 배경+흰 글자, Alternative=`#f1f4f8`, Outlined=흰 배경+`#dae3ef` 테두리, Ghost=배경 없음. Disabled=`#f4f6f9` 배경+`#a2a4a7` 글자 |
| **Card/Prompt** (2002:278) | State: Default / Disabled | 180×112 (flex 1), 패딩 15, 반경 12, 흰 배경+테두리. 위 12px 문구 2줄, 아래 14px 아이콘 |
| **Graph Card** (검색 화면) | — | Card/Prompt와 같은 모양에 제목 + "11월 28일 생성" 날짜 |
| **Field/Composer** (2002:292) | State: Default / Disabled | 756×158, 패딩 20/20/20/25, 반경 12. 위: placeholder + 도메인 Select. 아래: 파일 첨부·이미지 첨부(Ghost Small) + 글자 수 "0/1000" + 전송 버튼(Main Icon only 32) |
| **Field/Select** (2002:357) | Size: Medium/Small · State: Default/Open/Disabled · Value: Placeholder/Selected | 반경 14, `#f1f4f8` 배경, layers 아이콘 + 라벨 + chevron-down. Open은 테두리 `#c2cddd` |
| **Menu/List** (2002:330) | Size: Medium / Small | 폭 176, 패딩 5, 반경 12. 항목 높이 32/28, 선택 항목 `#f1f4f8` 배경. 항목: 전체 도메인 / 설비 데이터 / 자재 데이터 |
| **Toggle** (2002:344) | Mode: Light/Dark · State: Default/Disabled | 60×28, sun/moon 아이콘. **SVG 한 장으로 합쳐져 있음** (레이어 구조 없음) |
| **Status/Engine** (2002:285) | Status: Connected / Disconnected | 7px 점 + 12px 라벨, 간격 10. Connected 점=`#2e7d51`. AI 답변의 "분석 완료 · 4단계 · 9초" 표시에도 재사용 |
| **Sidebar** (2002:324) | — | 위 §2 참고 |
| **Logo** (2002:315) | — | 34×34, 검정 배경 위 흰 "S" 모양 벡터 |
| **Chat Bubble (사용자)** | 컴포넌트 아님 | 오른쪽 정렬, 흰 배경+테두리, 패딩 10/15, 반경 12, 14px |
| **AI Turn** | 컴포넌트 아님 | 헤더(이름 `#5733eb` + 시간) → 상태 → 본문 14px `#6a6e72` → 차트 → Ghost 액션 3개, 세로 간격 15 |
| **Chart Card** | 컴포넌트 아님 | 패딩 15, 반경 12, 제목 14 + 부제 12, 그래프 영역 높이 140. 막대/도넛/선/가로 막대 4종 |
| **Search Bar** | 컴포넌트 아님 | 756×64, 카테고리 Select + 1px 구분선 + 검색 입력 + 필터 Select + Main 버튼 "검색" |
| **Keyword Chip** | Button(Outlined Small) 인스턴스로 보임 | 높이 28, 반경 full |
| **Empty State** | 컴포넌트 아님 | 32px 아이콘 원 + 제목 + 설명 2줄 + Ghost "필터 초기화" |

## 7. 이미지 · 아이콘 · 인터랙션 · 반응형

### 7.1 이미지
- **사진/비트맵 이미지 없음.** 모든 그래픽은 벡터.
- 차트(도넛 조각, 선 그래프, 격자선)는 Figma에서 SVG로 내보내짐 → 실제 구현은 데이터 기반으로 그려야 함.

### 7.2 아이콘 (14×14, stroke 1, Lucide 계열 이름)
`arrow-right`, `chevron-down`, `refresh-cw`, `circle-plus`, `image`, `layers`, `search`, `book-open`, `message-square`, `activity`, `file-text`, `trending-up`, `shield-check` (+ `sun`, `moon` 16×16)

- 컴포넌트 설명에 "시안 4:xxx 에서 추출, 14x14 정규화, stroke 1"로 적혀 있음.
- 이름과 모양이 Lucide 아이콘과 같음 → `lucide` 패키지를 쓸지, Figma SVG를 그대로 받을지 결정 필요.

### 7.3 인터랙션 (화면에서 읽어낸 것 — 프로토타입 연결은 확인 못 함)
| 요소 | 예상 동작 |
|------|-----------|
| 추천 질문 카드 | 누르면 입력창에 질문 채우기 또는 바로 보내기 |
| 추천 질문 새로고침 | 카드 4개 다시 불러오기 |
| 도메인/카테고리/필터 Select | 열면 Menu/List 드롭다운 |
| 파일 첨부 / 이미지 첨부 | 파일 선택 창 |
| 입력창 | 최대 1000자, 글자 수 표시, 전송 버튼 |
| 테마 토글 | 라이트 ↔ 다크 |
| 사이드바 아이콘 | 가이드 / 채팅 목록 / 검색 화면 이동, 활성 표시 |
| 인기 키워드 칩 | 검색어로 넣고 검색 |
| 전체 보기 | 그래프 목록 화면 이동 (화면 없음) |
| 필터 초기화 | 카테고리·필터·검색어 초기화 |
| 다시 답변 받기 / 데이터 표로 보기 / 보고서로 저장 | AI 답변 후속 동작 |
| 엔진 상태 | Connected / Disconnected 표시 |

- Hover, Focus, Pressed, Loading 상태는 **어떤 컴포넌트에도 없음** (Default/Disabled/Open만 있음).

### 7.4 반응형
- **1440 데스크톱 화면만 있음.** 태블릿·모바일 화면, 중단점 정의 없음.
- 본문 756 고정 + 가운데 정렬, 카드는 flex 1 → 좁아질 때 규칙은 정해야 함.

## 8. 기술 스택 · 폴더 구조 · 기존 MD 규칙 · 재사용 코드

| 항목 | 결과 |
|------|------|
| 작업 폴더 | `C:\Users\YUHAN\Downloads\chat web` — 이번 조사 전에는 **비어 있었음** |
| Git | 저장소 아님 |
| package.json / 프레임워크 | 없음 → **기술 스택 미정** |
| 기존 MD 규칙 | 프로젝트 `CLAUDE.md`·README 없음, 전역 `~/.claude/CLAUDE.md` 없음 |
| 재사용 코드 / 컴포넌트 | 없음 |
| Figma 라이브러리 | 연결된 라이브러리 없음 (변수는 파일 안에 정의됨) |
| Code Connect | 연결 없음 |
| Figma 제공 참고 코드 | React + Tailwind 형태로 나오지만, 프로젝트 스택에 맞게 바꿔야 함 |

- 이번에 만든 파일: `docs/prompt.md`, `docs/figma-research.md` (코드 아님)

## 9. 확인된 사실 · 누락 정보 · 위험 요소

### 9.1 확인된 사실
| # | 내용 | 근거 |
|---|------|------|
| F1 | 화면 4개 (홈, 검색 기본, 검색 결과 없음, 대화+차트), 모두 1440×1024 라이트 | metadata |
| F2 | 컬러·간격·반경 변수가 Figma Variables로 정의되어 있고 이름이 의미 기반(Semantic) | get_variable_defs |
| F3 | 폰트는 Asta Sans 하나, 텍스트 스타일 4개 | 텍스트 스타일 |
| F4 | 본문 756px 고정 + 76px 사이드바 | auto-layout |
| F5 | Button 32개 variant (4 Type × 2 Size × 2 State × Icon only) | 컴포넌트 시트 |
| F6 | 아이콘 15종, 14px stroke 1, Lucide 이름과 같음 | 컴포넌트 설명 |
| F7 | 비트맵 이미지 없음 | design context |
| F8 | 로컬 폴더 비어 있음, 규칙 파일·재사용 코드 없음 | 파일 확인 |

### 9.2 누락 정보 (결정 또는 추가 디자인 필요)
| # | 누락 항목 | 영향 | 제안 |
|---|-----------|------|------|
| M1 | 기술 스택 (React/Next/Vue/순수 HTML, CSS 방식) | 구현 시작 불가 | 사용자 결정 필요 |
| M2 | 다크 모드 색 값 | 토글이 있지만 다크 화면·변수 값 없음 | 다크 변수 추가 요청 또는 라이트만 먼저 |
| M3 | 반응형 중단점·모바일 화면 | 좁은 화면 동작 불명 | 기본 규칙 제안 후 확인 |
| M4 | Hover / Focus / Pressed / Loading 상태 | 접근성·피드백 부족 | 토큰 기반 기본값 제안 |
| M5 | ChatList 01–03 화면, 가이드 화면, 그래프 전체 보기 화면 | 사이드바 이동 대상 없음 | 범위에서 뺄지 확인 |
| M6 | 프로토타입 연결 (화면 전환) | 흐름 추정 | 위 7.3 기준으로 확인 |
| M7 | 데이터 / API (AI 응답, 검색, 엔진 상태, 차트 데이터) | 목업 데이터 쓸지 결정 | 1단계는 정적 목업 제안 |
| M8 | 도넛 차트 4색 중 일부 토큰 이름 | 화면으로 추정 (`#5b3fe8`, `#2b3444`, `#6a6e72`, `#a2a4a7`) | 구현 때 SVG에서 값 확인 |
| M9 | 버튼 Main 흰 글자·아이콘 토큰 | 설명에 "토큰 미연결(raw #FFFFFF)" | `--foreground-neutral-inverse` 사용 제안 |
| M10 | Asta Sans 폰트 파일·라이선스·로딩 방법 | 대체 폰트로 보일 수 있음 | 폰트 출처 확인 |
| M11 | 사용자 이름 "이승연님" 등 고정 문구의 데이터 출처 | — | 목업으로 처리 |

### 9.3 위험 요소
| # | 위험 | 가능성 | 대응 |
|---|------|--------|------|
| R1 | Asta Sans를 못 불러오면 한글 글자 폭이 달라져 레이아웃이 틀어짐 | 중 | 폰트 파일 확보, fallback 스택 지정 |
| R2 | Toggle이 SVG 한 장이라 상태 전환 애니메이션·접근성 구현이 어려움 | 높음 | 토큰으로 직접 다시 만들기 (button `role="switch"`) |
| R3 | Figma 참고 코드는 absolute 배치가 많음 → 그대로 쓰면 반응형 깨짐 | 높음 | flex/grid로 다시 짜기 |
| R4 | Figma 에셋 URL은 7일 후 만료 | 확정 | 구현 때 바로 내려받아 로컬 저장 |
| R5 | 컴포넌트 설명이 모든 Button variant에 같은 문구로 복사되어 있음 ("반경 XLarge" ↔ 실제 full) | 중 | 실제 값(design context)을 기준으로 함 |
| R6 | 토큰 밖 하드코딩 간격 (8, 12, 16, 18, 26, 34) | 중 | 그대로 쓸지, 가까운 토큰으로 맞출지 결정 |
| R7 | 그라데이션 텍스트는 `background-clip:text` 필요, 다크 모드 대비 불명 | 낮음 | 라이트 기준 구현 |
| R8 | 차트를 SVG 이미지로 박으면 데이터와 안 맞음 | 높음 | SVG 직접 그리기 또는 차트 라이브러리 |
| R9 | 텍스트 대비: `#a2a4a7` on `#f4f6f9` 약 2.3:1 (WCAG AA 4.5:1 미달) | 확정 | 디자인 의도 유지 여부 확인 |
| R10 | 검색 그래프 카드 폭 181.5 (소수점) | 낮음 | flex 1로 처리 |

## 11. 구현 기록 (2026-12-01, 승인 후)

- 결정: **React 19 + Vite 8**, CSS Modules (Tailwind 없음), 외부 UI 라이브러리 없음. Node.js 26 LTS를 winget으로 설치함.
- 실행: `npm run dev` → http://localhost:5173
- 구조
  - `src/styles/tokens.css` — Figma 변수 → CSS 변수, 텍스트 스타일 클래스
  - `src/assets/icons/` — Figma 아이콘 15종 + 로고 SVG (내보내기 배경 rect만 제거). `Icon`은 CSS mask로 그려서 글자색(currentColor)을 따름
  - `src/components/` — Button, Select(+Menu/List), ThemeToggle, EngineStatus, Sidebar, InfoCard, Composer, charts/
  - `src/screens/` — HomeScreen, SearchScreen(기본/결과 없음/결과 있음), ChatScreen
  - `src/data/mock.js` — 화면 문구·차트 데이터 (막대 높이에서 역산, 합계 48,600)
- 검증: 1440×1024에서 주요 요소 좌표를 Figma와 비교 → 홈·검색·채팅 모두 0–2px 차이. Asta Sans는 Google Fonts에서 로드됨. 375px 모바일에서 가로 스크롤 없음.
- 위 누락 정보에 대한 임시 처리
  - M2 다크 모드: 토글은 동작하고 `html[data-theme]`만 바뀜. 다크 색 값이 없어 화면 색은 그대로
  - M3 반응형: 860px 이하 카드 2열, 800px 이하 차트 1열, 720px 이하 상단 컨트롤 흐름 배치·검색바 줄바꿈, 520px 이하 첨부 버튼 아이콘만
  - M4 hover/focus: 토큰 안에서 테두리/배경을 살짝 바꾸는 정도로만 추가, focus는 브랜드색 outline
  - M5 가이드 화면 없음: 사이드바 "가이드"는 눌러도 이동하지 않음. "전체 보기"·AI 답변 액션 3개도 동작 없음
  - M7 API 없음: 질문을 보내면 채팅 화면에 "데모 응답"이 붙음
  - 가로 막대: Figma는 막대 폭이 트랙보다 길어 잘려 있음 → 최댓값 대비 비율로 그림 (품질팀 막대가 Figma보다 짧음)

## 10. 다음 단계 (승인 후)

1. 기술 스택 결정 (M1)
2. 토큰 → CSS 변수 파일 작성
3. 공통 컴포넌트 (Button, Select, Menu, Toggle, Card, Composer, Sidebar, Status)
4. 화면 4개 구현 (정적 목업 데이터)
5. 화면별 스크린샷과 비교 검증
