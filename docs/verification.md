# 구현 검증 결과 — Figma ↔ 웹

- 검증일: 2026-12-01
- 대상: `src/` React + Vite 구현 (화면 4개) ↔ Figma `DPju12snEMCuohSDB6bof1` (Page 1)
- 요청 원문: [verification-prompt.md](verification-prompt.md)
- 증거 파일·도구: [verification/](verification/) — Figma 원본 PNG, 차이 이미지, 모바일 스크린샷, 측정 스크립트

## 요약

| 구분 | Pass | Fail | Warning | Not tested | N/A |
|---|---|---|---|---|---|
| ① Figma ↔ 스크린샷 비교 (화면 4개) | 4 | 0 | 0 | 0 | 0 |
| ② 좌표·크기·간격·폰트·색 측정 (99개 항목) | 90 | 0 | 9 | 0 | 0 |
| ② 폰트·색 토큰·이미지·아이콘·컴포넌트 (24개) | 14 | 0 | 1 | 7 | 2 |
| ③ PC 링크·입력·상태 (31개) | 29 | 0 | 2 | — | — |
| ③ 모바일 링크·입력·상태 (29개) | 27 | 0 | 2 | — | — |
| ③ 잘림·가로 넘침 (PC·모바일 × 5개 상태) | 10 | 0 | 0 | — | — |
| 환경 제약으로 확인 못 한 항목 (§6) / 해당 없음 (§7) | — | — | — | 9 | 3 |

- **검증 중 찾은 오류 6건은 모두 고쳤고, 고친 뒤 전체를 다시 검증했습니다** (§4).
- **Fail은 0건입니다.** Warning은 글자 폭 렌더링 차이(1–2.6px)와, 승인이 필요한 디자인 판단 항목입니다 (§5).
- 자동화로 확인할 수 없었던 항목은 Pass로 처리하지 않고 **Not tested**로 남겼습니다 (§6).

## 판정 기준

| 판정 | 뜻 |
|---|---|
| **Pass** | 직접 측정하거나 조작해서 기대값과 일치함을 확인함. 좌표·크기는 Figma 대비 **≤ 1px** |
| **Fail** | 기대값과 다르고 오류로 판단함. 좌표·크기는 **> 3px**, 또는 폰트·색 불일치 |
| **Warning** | 동작은 하지만 차이가 있음. 좌표 1–3px, 디자인에 없어 임의로 정한 부분, 승인이 필요한 차이 |
| **Not tested** | 이번 검증 환경에서 확인하지 못함. Pass로 보지 않음 |
| **N/A** | 디자인·요구사항에 해당 항목이 없음 |

## 검증 환경과 방법

| 항목 | 내용 |
|---|---|
| 브라우저 | Claude 앱 내장 브라우저 (Chromium 계열), Vite dev 서버 `http://localhost:5173` |
| 뷰포트 | PC **1440×1024** (Figma 프레임과 동일), 모바일 **375×812** (모바일 에뮬레이션) |
| 스크린샷 비교 | [overlay.html](verification/overlay.html): 실제 앱(iframe) 위에 Figma PNG를 `mix-blend-mode: difference`로 겹침 → **같은 픽셀은 검정**, 다른 곳만 밝게 보임. `&zoom=`으로 확대 비교 |
| 좌표·폰트·색 측정 | [audit.js](verification/audit.js): Figma `get_metadata`/`get_design_context` 값을 기대값으로 넣고 DOM의 `getBoundingClientRect()`·`getComputedStyle()`과 비교 ([run-audit.js](verification/run-audit.js)로 4개 화면 일괄 실행) |
| 기능 테스트 | [functional.js](verification/functional.js) 스크립트(28개) + 실제 클릭·키보드 입력(내장 브라우저의 마우스·키 입력) |
| 빌드 | `npm run build` 성공, 새 탭 콘솔 오류 0건 |

---

## 1. Figma 원본 ↔ 브라우저 스크린샷 비교

| 판정 | 화면 | Figma 원본 | 차이 이미지 (검정=일치) | 근거 |
|---|---|---|---|---|
| Pass | 홈 `light/AImain` | [figma-home.png](verification/figma-home.png) | [diff-home.png](verification/diff-home.png) | 배경·카드·입력창 면이 모두 검정. 글자 가장자리만 1px 이하 안티앨리어싱 선으로 보임 |
| Pass | 검색 기본 | [figma-search-default.png](verification/figma-search-default.png) | [diff-search-default.png](verification/diff-search-default.png) | 같음. 검색 버튼 테두리에 얇은 링이 보이는데, 0.6px 위치 차이 때문 |
| Pass | 검색 결과 없음 | [figma-search-noresult.png](verification/figma-search-noresult.png) | [diff-search-noresult.png](verification/diff-search-noresult.png) | 1차 비교에서 설명 문구가 겹쳐 보였음 → 폰트 오류로 확인하고 수정한 뒤 재비교에서 일치 (§4-1) |
| Pass | 채팅·차트 | [figma-chat.png](verification/figma-chat.png) | [diff-chat.png](verification/diff-chat.png) | 막대·도넛·선 차트 일치. **가로 막대만 밝게 남음** → 의도한 차이, §5-1에서 승인 필요 |

- Figma PNG 맨 아래 1px 검은 선은 Figma 내보내기 결과에 들어 있는 선이고, 구현과는 관계없습니다.
- 선 그래프는 diff에 선이 보입니다. 그래서 좌표를 직접 대조했습니다. 누적선 시작·끝은 y=112.8/37.0, 예산선 시작은 109.67로 Figma 경로와 소수점까지 같습니다. 남은 선은 1.5px 선의 안티앨리어싱입니다.

## 2. 위치·크기·간격·폰트·컬러·이미지·컴포넌트

### 2-1. 요소별 측정 (Figma 좌표 vs 구현, 1440×1024)

수정 후 재측정한 최종값입니다. 폰트·색 열은 Figma 텍스트 스타일(크기·굵기·줄높이·자간·패밀리)과 색 토큰을 `getComputedStyle`로 대조한 결과입니다.

#### 홈 — 22개 중 Pass 22

| 판정 | 요소 | Figma (x,y,w,h) | 구현 (x,y,w,h) | 최대 차이(px) | 폰트·색 |
|---|---|---|---|---|---|
| Pass | Sidebar | 0,0,76,1024 | 0,0,76,1024 | 0 | — |
| Pass | Logo | 21,25,34,34 | 20.5,25,34,34 | 0.5 | — |
| Pass | Nav 가이드 | 24,74,28,28 | 23.5,74,28,28 | 0.5 | — |
| Pass | Nav 채팅 목록 | 24,117,28,28 | 23.5,117,28,28 | 0.5 | — |
| Pass | Nav 검색 | 24,160,28,28 | 23.5,160,28,28 | 0.5 | — |
| Pass | Engine status | 1265,25,95,18 | 1265.2,25,94.8,18 | 0.2 | Label/Small 일치 |
| Pass | Theme toggle | 1368,20,60,28 | 1368,20,60,28 | 0 | — |
| Pass | H1 heading | 380,245,756,56 | 380,245,756,56 | 0 | Heading/H1 일치 |
| Pass | Subtext | 380,317,151,42 | 380,317,150,42 | 1 | Body/Medium 일치 |
| Pass | Prompt card 1–4 | 380/572/764/956, 385, 180,112 | 동일 | 0 | — |
| Pass | Prompt card text | — | — | — | Label/Small 일치 |
| Pass | 추천 질문 새로고침 | 380,515,135,28 | 380,515,134.4,28 | 0.6 | Body/Small 일치 |
| Pass | Composer | 380,577,756,158 | 380,577,756,158 | 0 | — |
| Pass | Composer placeholder | — | — | — | Body/Medium 일치 |
| Pass | 도메인 Select | 995,598,120,32 | 995.3,598,119.7,32 | 0.3 | Body/Medium 일치 |
| Pass | 파일 첨부 | 405,684,86,28 | 406,684,86.7,28 | 1 | Body/Small 일치 |
| Pass | 글자 수 0/1000 | — | — | — | Body/Medium·Tertiary 일치 |
| Pass | 보내기 버튼 | 1083,682,32,32 | 1083,682,32,32 | 0 | — |
| Pass | 안내문 | 661,790,196,18 | 660.2,791,195.5,18 | 1 | Label/Small 일치 |

#### 검색 기본 — 33개 중 Pass 27, Warning 6

| 판정 | 요소 | Figma (x,y,w,h) | 구현 (x,y,w,h) | 최대 차이(px) | 폰트·색 |
|---|---|---|---|---|---|
| Pass | Sidebar·Logo·Nav·Status·Toggle (7개) | 홈과 동일 | 홈과 동일 | ≤ 0.5 | 일치 |
| Pass | H1 heading | 380,200,245,28 | 380,199.7,244,28 | 1 | Heading/H1 일치 |
| Pass | Subtext | 380,243,381,21 | 380,242.7,380.4,21 | 0.6 | Body/Medium 일치 |
| Pass | Search bar | 380,289,756,64 | 380,288.7,756,64 | 0.3 | — |
| Pass | 카테고리 Select | 396,305,132,32 | 396,304.7,131.4,32 | 0.6 | Body/Medium·Tertiary 일치 |
| Pass | Divider | 538,311,1,20 | 537.4,310.7,1,20 | 0.6 | — |
| Warning | Query 영역 | 549,310.5,398,21 | 548.4,310.2,400.2,21 | 2.2 | 오른쪽 필터 폭이 1px 좁아 그만큼 늘어남 |
| Pass | Query input | — | — | — | Body/Medium 일치 |
| Warning | 필터 Select | 957,305,90,32 | 958.6,304.7,89,32 | 1.6 | Body/Medium·Tertiary 일치 (글자 폭 −1px) |
| Pass | 카테고리 아이콘 색 | — | — | — | #6A6E72 일치 |
| Pass | 필터 chevron 색 | — | — | — | #6A6E72 일치 |
| Pass | 검색 버튼 | 1057,305,63,32 | 1057.6,304.7,62.4,32 | 0.6 | Body/Medium·White 일치 |
| Pass | 인기 키워드 label | 380,378,55,18 | 380,377.7,54.3,18 | 0.7 | Label/Small 일치 |
| Pass | 키워드 칩 1–2 | 380/471,411 | 380/470.8,410.7 | ≤ 1 | Body/Small 일치 |
| Warning | 키워드 칩 3–6 | 574/665/745/825,411 | 572.8/663.7/743.4/823.1,410.7 | 1.2–1.9 | Body/Small 일치. 칩마다 글자 폭이 0.2–1px 좁아 오른쪽으로 갈수록 누적 |
| Pass | 최근 그래프 label | 380,469,89,18 | 380,468.7,88.1,18 | 0.9 | Label/Small 일치 |
| Pass | 전체 보기 | 1049,464,87,28 | 1049.3,463.7,86.7,28 | 0.3 | Body/Small 일치 |
| Pass | Graph card 1–4 | 380+191.5i,507,181.5,112 | 동일, y 506.7 | 0.3 | Label/Small 일치 |
| Pass | 안내문 | 661,790,196,18 | 660.2,791,195.5,18 | 1 | Label/Small 일치 |

#### 검색 결과 없음 — 19개 중 Pass 19

| 판정 | 요소 | Figma (x,y,w,h) | 구현 (x,y,w,h) | 최대 차이(px) | 폰트·색 |
|---|---|---|---|---|---|
| Pass | Sidebar·Logo·Nav·Status·Toggle (7개) | 홈과 동일 | 홈과 동일 | ≤ 0.5 | 일치 |
| Pass | 카테고리 Select (설비 데이터) | 396,305,120,32 | 396,304.7,119.7,32 | 0.3 | Body/Medium·Secondary 일치 |
| Pass | 검색어 값 | — | — | — | Body/Medium·Primary 일치 |
| Pass | 필터 Select (최근 30일) | 953,305,94,32 | 953.9,304.7,93.7,32 | 0.9 | 일치 |
| Pass | 검색 결과 0건 | 380,378,65,18 | 380,377.7,64.6,18 | 0.4 | Label/Small 일치 |
| Pass | Empty state 박스 | 380,411,756,199 | 380,410.7,756,199.4 | 0.4 | — |
| Pass | Empty 아이콘 | 742,437,32,32 | 742,436.7,32,32 | 0.3 | — |
| Pass | Empty 제목 | 626.5,479,263,21 | 627,478.7,262.1,21 | 0.9 | Body/Medium 일치 |
| Pass | Empty 설명 | 602.5,510,311,36 | 602.8,509.7,310.5,36.4 | 0.5 | **Body/Small 일치 (수정 후)** |
| Pass | 필터 초기화 | 709,556,98,28 | 709.1,556,97.8,28 | 0.2 | Body/Small 일치 |
| Pass | 이런 키워드 label | 380,635,133,18 | 380,635,132.1,18 | 0.9 | Label/Small 일치 |
| Pass | 키워드 칩 1 | 380,668,81,28 | 380,668,80.8,28 | 0.2 | — |
| Pass | 안내문 | 661,790,196,18 | 660.2,791,195.5,18 | 1 | 일치 |

#### 채팅·차트 — 25개 중 Pass 22, Warning 3

| 판정 | 요소 | Figma (x,y,w,h) | 구현 (x,y,w,h) | 최대 차이(px) | 폰트·색 |
|---|---|---|---|---|---|
| Pass | Sidebar·Logo·Nav·Status·Toggle (7개) | 홈과 동일 | 홈과 동일 | ≤ 0.5 | 일치 |
| Warning | 사용자 말풍선 | 610,71,526,43 | 611.1,71,524.9,43 | 1.1 | Body/Medium 일치 (글자 폭 −1px) |
| Pass | AI 헤더 | 380,139,190,18 | 380,139,189.2,18 | 0.8 | 이름 #5733EB·시간 Tertiary 일치 |
| Pass | Thinking step | 380,172,131,18 | 380,172,130.4,18 | 0.6 | Label/Small 일치 |
| Pass | 답변 본문 | 380,205,756,63 | 380,205,756,63 | 0 | Body/Medium·Secondary 일치 |
| Pass | 차트 카드 1–4 | 380/763 × 283/514, 373×221 | 동일 | 0 | — |
| Pass | 차트 제목 / 부제 | 396,299 / 396,320 | 396,299 / 396,320 | ≤ 1 | Body/Medium / Label/Small 일치 |
| Pass | 막대 그래프 영역 | 396,348,341,140 | 396,348,341,140 | 0 | — |
| Warning | 도넛 범례 | 954,367,107,102 | 953.9,367,105.8,102 | 1.2 | 글자 폭 −1.2px |
| Pass | 가로 막대 영역 | 779,579,341,130 | 779,579,341,130 | 0 | 막대 길이는 §5-1 |
| Warning | 액션 버튼 줄 | 380,750,367,28 | 380,750,364.4,28 | 2.6 | 버튼 3개 글자 폭 합계 −2.6px |
| Pass | Composer | 380,803,756,158 | 380,803,756,158 | 0 | — |
| Pass | 안내문 | 661,981,196,18 | 660.2,981,195.5,18 | 0.8 | 일치 |

> Warning 9건은 모두 **글자 폭** 차이입니다. 같은 Asta Sans라도 브라우저와 Figma의 글자 렌더링 폭이 0.2–1px 다르고, 이 차이가 가로로 쌓입니다. 높이·세로 위치·간격 토큰에는 차이가 없습니다. CSS로 맞추려면 요소마다 폭을 고정해야 해서 맞추지 않았습니다.

### 2-2. 폰트·색 토큰·이미지·아이콘·컴포넌트

| 판정 | 항목 | 근거 |
|---|---|---|
| Pass | 폰트 Asta Sans 로드 | `document.fonts.check('700 28px "Asta Sans"') = true`, 400/500/700 로드 확인. 측정한 텍스트 47개 모두 family 일치 |
| Pass | 텍스트 스타일 4종 | H1 28/700/1.0, Body/Medium 14/400/1.5/−0.28, Body/Small 13/400/1.4, Label/Small 12/500/1.5 — 측정 항목 전부 일치 (수정 1건 포함) |
| Pass | 색 토큰 | `tokens.css` 값이 Figma Variables(`Semantic` 컬렉션 32개)와 같음. 텍스트 색 측정 일치, diff 이미지에서 배경·카드·버튼 면 검정 |
| N/A | 비트맵 이미지 | Figma에 사진·비트맵이 없음 (`download_assets` rawImages 0건) |
| Pass | 로고 | Figma `Logo` SVG 사용, 34×34, diff 일치 |
| Pass | 아이콘 14종 (화면에 쓰인 것) | book-open, message-square, search, activity, file-text, trending-up, shield-check, refresh-cw, layers, chevron-down, circle-plus, image, arrow-right, sun — Figma SVG 그대로 사용, 4배 확대 diff에서 가장자리만 남음 |
| Not tested | 아이콘 moon | 다크 토글 상태에서만 보임. Figma 다크 토글과 픽셀 비교는 하지 않음 |
| Pass | Button — Main (검색, 보내기) | 크기·색·폰트 측정 일치 |
| Pass | Button — Outlined Small (키워드 칩) | 높이 28, 테두리 #DAE3EF, Body/Small 일치 |
| Pass | Button — Ghost Small (새로고침, 첨부, 전체 보기, 필터 초기화, 답변 액션) | 측정 일치 |
| Not tested | Button — Alternative 타입, 모든 Disabled 상태 | 화면 4개에 쓰이지 않음 |
| Pass | Field/Select — Placeholder / Selected / Open | 크기·색·아이콘 색 측정 일치, Open 시 테두리 표시 |
| Not tested | Field/Select — Small, Disabled | 화면에 쓰이지 않음 |
| Pass | Menu/List — Medium | 폭 176, 항목 3개, 선택 항목 배경 확인 |
| Not tested | Menu/List — Small | 화면에 쓰이지 않음 |
| Pass | Toggle — Light / Default | 60×28, diff 일치 |
| Not tested | Toggle — Dark 모양, Disabled | 상태 전환은 테스트함(§3), 모양을 Figma와 픽셀 비교하지는 않음 |
| Pass | Status/Engine — Connected | 점 #2E7D51, 라벨 측정 일치 |
| Not tested | Status/Engine — Disconnected | 화면에 쓰이지 않음 |
| Pass | Card/Prompt — Default, Graph Card | 측정 일치 |
| Not tested | Card/Prompt — Disabled, Field/Composer — Disabled | 화면에 쓰이지 않음 |
| Pass | 차트 — 막대·도넛·선 | 좌표·색(#5B3FE8, #2B3444, #6A6E72, #A2A4A7, #EAEAEA)이 Figma SVG와 같음 |
| Warning | 차트 — 가로 막대 길이 | §5-1 |
| N/A | 링크(`<a>`) | 디자인에 외부·내부 링크가 없음. 이동은 모두 버튼 (§3에서 테스트) |

## 3. PC·모바일 기능 테스트

PC(1440×1024)와 모바일(375×812)에서 같은 스크립트를 실행했고, 두 환경 결과가 같습니다. 스크립트 외에 **실제 클릭·타이핑**으로도 확인한 항목은 표시했습니다.

### 3-1. 링크·이동

| PC | 모바일 | ID | 항목 | 근거 |
|---|---|---|---|---|
| Pass | Pass | N1 | 사이드바 검색 → 검색 화면 | screen=search, `aria-current="page"` (실제 클릭으로도 확인) |
| Pass | Pass | N2 | 사이드바 채팅 목록 → 채팅 화면 | screen=chat, `aria-current="page"` (실제 클릭으로도 확인) |
| Pass | Pass | N3 | 로고 → 홈 | screen=home |
| Warning | Warning | N4 | 사이드바 가이드 | 이동할 화면이 Figma에 없어 눌러도 반응 없음 |
| Warning | Warning | — | 전체 보기, 다시 답변 받기, 데이터 표로 보기, 보고서로 저장 | 버튼은 있지만 대상 화면·기능이 디자인에 없어 동작 없음 |

### 3-2. 입력

| PC | 모바일 | ID | 항목 | 근거 |
|---|---|---|---|---|
| Pass | Pass | I1 | 입력 시 글자 수 표시 | "3/1000" (모바일 실제 타이핑 "모바일 테스트" → "7/1000") |
| Pass | Pass | I2 | 최대 1000자 속성 | `maxLength=1000` |
| Pass | Pass | I3 | 1000자 초과 입력 차단 | `insertText`로 1005자 입력 → 1000자, "1000/1000" |
| Pass | Pass | I4 | 공백만 입력 후 Enter → 전송 안 됨 | 홈 유지 |
| Pass | Pass | I5 | Shift+Enter → 전송 안 함 | 홈 유지, 기본 동작(줄바꿈) 막지 않음 |
| Pass | Pass | I6 | 한글 조합 중 Enter → 전송 안 함 | `isComposing:true` 합성 이벤트로 확인. **실제 IME 입력은 Not tested (§6)** |
| Pass | Pass | I7 | Enter → 전송, 채팅 화면에 말풍선 추가 | 실제 키 입력으로도 확인 (PC "설비 가동률 알려줘", 모바일 "모바일 테스트") |
| Pass | Pass | I8 | 전송 후 대화 맨 아래로 스크롤 | scrollTop+clientHeight = scrollHeight |
| Pass | Pass | I9 | 전송 후 입력창 비움 | value="", "0/1000" |
| Pass | Pass | H1 | 추천 질문 새로고침 → 카드 교체 | 카드 4개, 내용 바뀜 |
| Pass | Pass | H2 | 추천 질문 카드 클릭 → 해당 질문 전송 | 마지막 말풍선 = 카드 문구 |
| Pass | Pass | I10 | 파일·이미지 첨부 → 파일 선택 input 호출 | input 2개 호출, 이미지는 `accept="image/*"`. **실제 파일 선택 창은 Not tested** |
| Pass | Pass | Q1 | 빈 검색어 → 기본 화면 유지 | "인기 키워드", "최근에 만든 그래프" 유지 |
| Pass | Pass | Q2 | 결과 없는 검색 → 결과 없음 화면 | "검색 결과 0건" + 안내 문구 (PC 실제 타이핑·드롭다운 선택으로도 확인) |
| Pass | Pass | Q3 | 필터 초기화 → 초기화 후 기본 화면 | 검색어 "", 기본 화면 |
| Pass | Pass | Q4 | 키워드 칩 → 해당 검색어로 검색 | "설비 가동률" → 1건 |
| Pass | Pass | Q5 | 결과 있는 검색 → 카드 표시 | "자재" → 1건, 카드 1개 |

### 3-3. 상태

| PC | 모바일 | ID | 항목 | 근거 |
|---|---|---|---|---|
| Pass | Pass | S1 | Select 클릭 → 메뉴 열림 | `aria-expanded=true`, 옵션 3개 (모바일 실제 탭으로도 확인) |
| Pass | Pass | S2 | Esc → 메뉴 닫힘 | `aria-expanded=false` |
| Pass | Pass | S3 | 키보드 ↓↓ Enter → 항목 선택 | "설비 데이터" 선택 |
| Pass | Pass | S4 | 바깥 클릭 → 메뉴 닫힘 | listbox 제거 |
| Pass | Pass | S5 | 고른 도메인이 홈 → 채팅에서 유지 | **수정 후** 채팅 화면 Select = "설비 데이터" (§4-5) |
| Pass | Pass | T1 | 테마 토글 상태 전환 | `aria-checked`·`html[data-theme]` light↔dark 왕복. 다크 색은 미적용 (§5-3) |
| Pass | — | F1 | 키보드 포커스 표시 | Tab → "가이드" 버튼에 `outline: 2px solid #5B3FE8`, `:focus-visible` 적용 |
| Pass | — | F2 | Hover 피드백 | 카드 hover 시 테두리 #DAE3EF → #C2CDDD, 벗어나면 복귀. **Figma에 hover 디자인이 없어 임의로 정한 값** |

### 3-4. 잘림·가로 넘침

| 판정 | 뷰포트 | 근거 |
|---|---|---|
| Pass | PC — 홈 / 검색 / 결과 없음 / 채팅 / 드롭다운 열림 | 가로 스크롤 없음 (scrollWidth 1440), overflow로 잘린 텍스트 0, 화면 밖 요소 0 |
| Pass | 모바일 — 같은 5개 상태 | 가로 스크롤 없음 (scrollWidth 375), 화면 밖 요소 0, 드롭다운이 화면 안에 열림. 검출된 "파일 첨부/이미지 첨부" 잘림은 **의도한 처리** (520px 이하에서 아이콘만 보이고 라벨은 스크린리더용으로 숨김) |

모바일 화면: [mobile-home.jpg](verification/mobile-home.jpg), [mobile-search.jpg](verification/mobile-search.jpg), [mobile-chat.jpg](verification/mobile-chat.jpg)

## 4. 검증 중 찾아서 고친 오류 (고친 뒤 재검증 완료)

| # | 오류 | 발견 방법 | 수정 | 재검증 |
|---|---|---|---|---|
| 1 | 빈 상태 설명 문구가 Label/Small(12px/500)로 되어 있었음. Figma는 **Body/Small(13px/400)** | diff에서 글자가 겹쳐 보임 → Figma `get_design_context` 확인 | `SearchScreen.jsx` 클래스 `text-body-sm` | Empty 설명 Pass (0.5px, 스타일 일치), diff 일치 |
| 2 | Main·Alternative·Ghost 버튼에 1px 투명 테두리가 있어 Figma보다 2px 넓었음 (Figma는 Outlined만 테두리) | 요소 폭 비교 | `Button.module.css`: 기본 `border:0`, Outlined만 1px | 새로고침 134.4 (Figma 135), 검색 62.4 (63) Pass |
| 3 | Select 기본 상태에도 1px 투명 테두리 → 2px 넓음 (Figma Default 120, Open 122) | 요소 폭 비교 | 테두리를 `inset box-shadow`로 바꿈 → 폭 변화 없이 Open·Hover·Disabled 표시 | 도메인 Select 119.7 (120), 카테고리 120 Pass |
| 4 | 아이콘 없는 Select("검색 필터")에서 라벨이 아이콘 색(#6A6E72)으로 칠해짐. chevron은 반대로 글자 색(#A2A4A7)을 따름 | 색 측정 Fail + Figma 아이콘 SVG stroke `#6A6E72` 확인 | 아이콘에 전용 클래스를 주고 leading·chevron 모두 `--icon-neutral-secondary` | 필터 라벨 Tertiary, 아이콘 2개 #6A6E72 Pass |
| 5 | 홈에서 고른 도메인이 채팅 화면으로 넘어가면 "전체 도메인"으로 초기화됨 | 모바일 실제 조작 테스트 | 도메인 상태를 `App`으로 올려 두 화면의 Composer가 공유 | S5 PC·모바일 Pass |
| 6 | 좁은 화면에서 한국어가 단어 중간에서 줄바꿈됨 ("물어보세/요", "원인/과") | 모바일 스크린샷 | `body { word-break: keep-all }`, 입력창도 동일 | 모바일 "무엇이든 / 물어보세요....". PC 좌표 재측정 변화 없음 |

재검증 범위: 좌표·폰트·색 측정 99개, 기능 28개(PC·모바일), 잘림 10개, 콘솔, 빌드를 수정 후 처음부터 다시 실행했습니다.

## 5. 승인이 필요한 항목 (결정 변경 — 적용하지 않음)

| # | 항목 | 현재 구현 | Figma | 선택지 |
|---|---|---|---|---|
| 5-1 | 부서별 가로 막대 길이 | 최댓값 대비 비율 (생산팀 100%, 품질팀 82%) | 막대 폭이 트랙(237px)보다 길어 잘려 있음 (생산팀 276px, 품질팀 226px = 95%) | A) 데이터 비율 유지 (현재) / B) Figma와 같은 px 값으로 맞춤 |
| 5-2 | 모바일 차트 글자 크기 | SVG 전체가 줄어들어 축 라벨이 약 8px까지 작아짐 | 모바일 디자인 없음 | A) 현재 유지 / B) 모바일에서 차트 높이를 늘려 글자 12px 유지 |
| 5-3 | 다크 모드 색 | 토글만 동작, 색은 라이트 그대로 | Figma 변수에 **Light 모드만 있음** | 다크 토큰 초안을 계산하던 중 이 검증 요청으로 멈춤. 값을 정해 적용할지 승인 필요 |
| 5-4 | 버튼 Hover 색 | 토큰 안에서 테두리·배경만 살짝 바꿈 | 디자인 없음 | 현재 값 유지 여부 |
| 5-5 | 동작 없는 버튼 (가이드, 전체 보기, 답변 액션 3개) | 눌러도 반응 없음 | 대상 화면 없음 | A) 유지 / B) "준비 중" 안내 표시 / C) 숨김 |

## 6. Not tested — 이번 환경에서 확인하지 못한 항목

| 항목 | 이유 |
|---|---|
| 실제 한글 IME 조합 중 Enter | 자동화 입력은 IME를 거치지 않음. `isComposing` 합성 이벤트로만 확인 |
| 실제 파일 선택 창·파일 첨부 | OS 파일 대화상자는 자동화로 조작할 수 없음 |
| 실제 모바일 기기(iOS Safari, Android Chrome)·터치 제스처 | 데스크톱 브라우저의 모바일 에뮬레이션만 사용 |
| Firefox·Safari 등 다른 브라우저 | 내장 Chromium 브라우저만 사용 |
| 태블릿 폭(768–1024px) | 요청 범위가 PC·모바일. 중단점(860/800/720px)에서의 모양은 확인하지 않음 |
| 스크린리더 실제 낭독 | ARIA 속성만 확인 (`aria-label`, `aria-expanded`, `aria-current`, `role=switch` 등) |
| 컴포넌트 Disabled·Small·Disconnected 등 화면에 안 쓰인 변형 | 화면 4개에 나오지 않음 (§2-2) |
| 다크 토글 모양의 픽셀 비교, moon 아이콘 | 다크 디자인이 없어 기준 이미지가 없음 |
| Google Fonts를 못 불러올 때 대체 폰트 레이아웃 | 네트워크 차단 테스트를 하지 않음 |

## 8. 추가 검증 — 승인 항목 반영과 다크 모드 (2026-12-01)

### 8-1. 결정 반영

| 결정 | 반영 내용 | 판정 | 근거 |
|---|---|---|---|
| 5-1 가로 막대 = 데이터 비율 유지 | 코드 변경 없음 (주석에 결정 번호 기록) | Pass | 기존 구현 그대로 |
| 5-2 모바일 차트 글자 12px | 차트 viewBox를 실제 폭에 맞춤. 좁으면 월 라벨을 하나 걸러 표시(강조 월 포함), 도넛 범례는 아래로 | Pass | 375px에서 SVG 글자 12px/14px 확인, 라벨 겹침 0, 가로 스크롤 없음. PC(341px 폭)에서는 좌표가 Figma와 같음 — 재감사 Fail 0 |
| 5-3 그림자 | 미결 | N/A | 결정 전 |
| 5-4 Hover 색 | 답변 없음 → 그대로 | N/A | 변경 없음 |
| 5-5 빈 버튼 → "준비 중" 안내 | 가이드, 전체 보기, 답변 액션 3개 → "준비 중인 기능이에요" 안내(2초) | Pass | 기능 테스트 N4–N7 (PC 31/31). 안내는 콘텐츠 영역 가운데 위: PC 중심 x=758, 상태 표시와 겹침 없음, 모바일은 화면 안 |
| 5-5 안내 디자인 | Figma에 없음 → 기존 토큰(Inverse 면, Label/Small, Full 반경)으로 만듦 | Warning | 디자인 기준이 없음. 모바일에서는 2초 동안 제목 위를 가림 |

### 8-2. 다크 모드 — Figma `dark/…` 화면과 비교

기준: Figma `dark/AImain`·`dark/Search-01/02`·`dark/ChatList-04` 스크린샷 ([figma-dark-home.png](verification/figma-dark-home.png) 등 4장). 같은 오버레이(`&theme=dark`)와 같은 측정 스크립트를 사용했습니다(글자 색 기대값은 Dark 값으로 바꿔서 비교).

| 판정 | 화면 | 측정 결과 | 근거 |
|---|---|---|---|
| Pass | 홈 | 22/22 Pass | 차이 이미지가 대부분 검정. 글자 색(Primary #ECEEF2, Secondary #A3A8B0, Tertiary #757A83)과 그라데이션이 일치 |
| Pass (Warning 6) | 검색 기본 | 27 Pass / 6 Warning | Warning은 라이트와 같은 글자 폭 차이 |
| Pass (Warning 2) | 검색 결과 없음 | 17 Pass / 2 Warning | 빈 상태 제목·설명의 x 위치가 1.1·1.3px 차이(글자 폭). 색은 일치 |
| Pass (Warning 3) | 채팅·차트 | 22 Pass / 3 Warning | 차트·막대·도넛 색이 Dark 값과 일치. AI 이름·강조 숫자 #A594FF |
| Pass | 테마 토글 (Dark) | 노브 (6,3) 22px, 달 아이콘 (33,6), 노브 #1A1D23, 트랙 #64718C | Figma Dark 변형 좌표·색과 같음 (달 아이콘 1px 오차를 찾아 수정한 뒤 재측정) |
| Pass | 로고 (Dark) | 배경 #ECEEF2, S #111318 | Figma 바인딩(Inverse / OnInverse)과 같음 |
| Pass | 라이트 회귀 | 99개 중 Fail 0 (Warning 9, 이전과 같음) | 다크 작업 뒤 라이트 재측정 |
| Pass | 테마 유지 | 다크 선택 → 새로고침 → `data-theme=dark`, 토글 `aria-checked=true` | `localStorage` 저장 확인 |
| Pass | 모바일 다크 (375×812) | 5개 상태 모두 가로 스크롤·화면 밖 요소 0 | 잘림 2건은 의도적으로 숨긴 첨부 라벨 |
| Pass | 콘솔·빌드 | 새 탭 오류 0, `npm run build` 성공 | 편집 도중 HMR에서 난 일시 오류는 새 탭에서 재현되지 않음 |
| Not tested | 다크 모드 그림자 | 5-3 미결 | — |
| Not tested | OS 설정(prefers-color-scheme) 따르기 | 구현하지 않음 — 첫 방문은 Light | 요구사항에 없음 |

## 7. N/A

| 항목 | 이유 |
|---|---|
| 비트맵 이미지 | Figma에 없음 |
| 외부·내부 링크(`<a>`) | 디자인에 없음 |
| API·실데이터 응답 | 요구사항 단계에서 정적 목업으로 정함 |
