# 다크 모드 변수 초안 (Figma 작업 전)

- 작성일: 2026-12-01
- 대상: Figma `DPju12snEMCuohSDB6bof1` (화면 4개: AImain, Search-01, Search-02, ChatList-04)
- 상태: **Figma 반영 완료 (§7), 앱 반영 완료 (§8, 2026-12-01).**

## 요청 원문

```
https://www.figma.com/design/DPju12snEMCuohSDB6bof1/%EA%B3%BD%ED%9D%AC%EC%A7%84?node-id=0-1
위 피그마 링크에 있는 디자인 시안들을 다크모드로 만들거야 피그마 작업하기 전에 다크모드에 사용될 변수를 표로 정리해줘. 아직 피그마엔 만들지마
```

## 1. 지금 Figma 변수 구조 (읽기만 함)

| 항목 | 확인 결과 |
|---|---|
| 로컬 컬렉션 | `Semantic` 1개, 변수 32개, 모드 `Light` 1개 |
| 원시값 컬렉션 | `Atomic` — **원격 라이브러리**(이 파일에서 수정 불가). 이 파일이 쓰는 색 18개 |
| 연결 방식 | Semantic 32개 중 색 24개가 모두 Atomic을 Alias로 참조. Spacing 5개·Radius 3개는 숫자 직접 입력 |
| 이름 | `용도/역할/변형` (예: `Surface/Neutral/Primary`), 코드 이름 `var(--surface-neutral-primary)` |

> ⚠️ `D:\곽희진\bootcamp-pratice\bootcamp-pratice\`의 MD 규칙(token.md 등)은 **다른 Figma 파일**(`viXoFDp2…`, Semantic 64 / Atomic 99, 모드 `Mode 1`) 기준입니다. 이 파일과는 변수 이름과 값이 다릅니다. 예를 들어 MD에서는 `Surface/Neutral/Primary`=#FFFFFF(카드)인데, 이 파일에서는 #F4F6F9(페이지 배경)입니다. 그래서 이 표는 **링크된 파일의 실제 변수 32개**를 기준으로 했습니다. 이름 규칙(`용도/역할/변형`)과 "새 값은 Atomic에 추가한 뒤 Alias로 연결" 원칙은 MD 규칙을 따랐습니다.

## 2. 만드는 방법 (제안)

1. `Semantic` 컬렉션에 모드 **`Dark`**를 추가합니다. 변수를 새로 만들지 않으므로 화면의 변수 연결은 그대로 둡니다.
2. 다크 원시값 **16개를 Atomic 라이브러리에 추가**합니다(아래 §4). Atomic은 원격 라이브러리라서 라이브러리 파일에서 작업하고 다시 게시해야 합니다.
3. Semantic의 Dark 열에서 각 변수를 Atomic Alias로 연결합니다.
4. 다크 화면 프레임은 `dark/페이지이름`으로 복제하고, 프레임에 `Semantic = Dark` 모드를 지정합니다.

## 3. Semantic 변수 — Light / Dark 대조표

대비는 WCAG 2.x 기준으로 계산했습니다. 글자는 4.5:1, 아이콘·그래프 같은 비텍스트는 3:1을 목표로 했습니다.

### Surface (배경)

| 변수 | Light (Atomic) | Dark 제안 (Atomic) | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|
| Surface/Neutral/Primary | `#F4F6F9` (Blue50) | **`#111318`** (DarkGray950) | 페이지 배경 | 순검정(#000)을 피해 눈부심 감소 |
| Surface/Neutral/Secondary | `#FFFFFF` (Neutral0) | **`#1A1D23`** (DarkGray900) | 사이드바, 카드, 입력창, 말풍선, 메뉴 | 페이지보다 한 단계 밝게 → 겹침(높이)을 밝기로 표현 |
| Surface/Neutral/Tertiary | `#F1F4F8` (Blue100) | **`#252932`** (DarkGray800) | Select, 메뉴 선택 항목, 가로 막대 트랙, 아이콘 원 | 그 위 Secondary 글자 6.09:1 |
| Surface/Neutral/Strong | `#6A6E72` (Neutral600) | **`#7D828A`** (DarkGray500) | 라이트 토글 트랙, 도넛 "문서 요약" | 카드 위 4.37:1 |
| Surface/Neutral/Strong-Inverse | `#2B3444` (Blue850) | **`#64718C`** (DarkSlate500) | 다크 토글 트랙, 도넛 "보고서 생성" | 카드 위 3.44:1 (#4A5670은 2.30이라 탈락) |
| Surface/Neutral/Inverse | `#1A1A1A` (Neutral950) | **`#ECEEF2`** (DarkGray100) | 로고 배경, 토스트 | 페이지 위 16:1. 위에 올라가는 심볼은 새 변수 `Icon/Neutral/OnInverse` 사용 (§3-1, 결정 5-1) |
| Surface/Brand/Primary | `#5B3FE8` (Violet500) | **`#6A50EE`** (Violet450) | Main 버튼, 전송 버튼, 강조 막대 | 흰 글자 5.26:1, 카드 위 막대 3.21:1 |
| Surface/Success/Primary | `#2E7D51` (Green600) | **`#3FA36B`** (Green500) | 엔진 연결 점, 완료 단계 점 | 페이지 위 5.90:1 |

### Foreground (글자)

| 변수 | Light | Dark 제안 | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|
| Foreground/Neutral/Primary | `#1C1C1C` (Neutral900) | **`#ECEEF2`** (DarkGray100) | 제목, 입력값, 차트 제목 | 페이지 16.0 / 카드 14.5 |
| Foreground/Neutral/Secondary | `#6A6E72` (Neutral600) | **`#A3A8B0`** (DarkGray300) | 본문, 버튼 라벨, 플레이스홀더 | 카드 7.06 |
| Foreground/Neutral/Tertiary | `#A2A4A7` (Neutral500) | **`#757A83`** (DarkGray600) | 설명, 글자 수, 안내문, 축 숫자 | 페이지 4.31 / 카드 3.91 (Light는 2.31 → 오히려 좋아짐) |
| Foreground/Neutral/Inverse | `#FFFFFF` (Neutral0) | `#FFFFFF` (Neutral0) **그대로** | 보라 버튼 위 글자 | 브랜드 위 5.26 |

### Foreground — 그라데이션 텍스트 (인사말)

| 변수 | Light | Dark 제안 | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|
| Foreground/Primary-Gradation/Highlight-From | `#A13D99` (Magenta500) | **`#D77FCF`** (Magenta300) | "이승연님" 시작 | 페이지 6.92 |
| Foreground/Primary-Gradation/Highlight-To | `#7042DB` (Violet400) | **`#A594FF`** (Violet300) | "이승연님" 끝 | 6.66 (등록 시 Heading-To와 같은 원시값으로 합침) |
| Foreground/Primary-Gradation/Heading-From | `#121212` (Neutral1000) | **`#F4F6F9`** (Blue50, 기존 값 재사용) | "무엇이 궁금하신가요?" 시작 | 17.16 |
| Foreground/Primary-Gradation/Heading-Via | `#241C52` (Navy800) | **`#C9C1FF`** (Violet200) | 중간 50% | 11.11 |
| Foreground/Primary-Gradation/Heading-To | `#5733EB` (Violet600) | **`#A594FF`** (Violet300a) | 끝 + **AI 이름, 차트 강조 숫자** | 카드 6.66 / 페이지 7.33 |

> Light의 Heading 그라데이션은 "검정 → 남색 → 보라"로 어두운 쪽에서 밝아집니다. Dark에서는 방향을 뒤집어 "흰색 → 연보라 → 보라"로 바꿨습니다. 어두운 배경에서 진한 남색(#241C52)을 쓰면 글자가 보이지 않기 때문입니다.

### Icon (아이콘)

| 변수 | Light | Dark 제안 | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|
| Icon/Neutral/Secondary | `#6A6E72` (Neutral600) | **`#A3A8B0`** (DarkGray300) | 기본 아이콘 | Foreground/Secondary와 같게 유지 |
| Icon/Neutral/Tertiary | `#A2A4A7` (Neutral500) | **`#757A83`** (DarkGray600) | 비활성 아이콘, 회색 막대, 도넛 "기타" | 카드 3.91 |
| Icon/Neutral/Inverse | `#FFFFFF` (Neutral0) | `#FFFFFF` **그대로** | 보라 버튼 위 아이콘 | 5.26 |
| Icon/Neutral/OnStrong | `#F1F4F8` (Blue100) | `#F1F4F8` **그대로** | 토글 안 해·달 아이콘 | 트랙 #7D828A 위 3.50, #64718C 위 약 4.4 |

### Border (테두리)

| 변수 | Light | Dark 제안 | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|
| Border/Neutral/Primary | `#DAE3EF` (Blue200) | **`#2E333D`** (DarkGray700) | 카드, 입력창, 칩, 말풍선 | 카드 1.33 / 페이지 1.47 (Light 1.30과 같은 수준) |
| Border/Neutral/Secondary | `#EAEAEA` (Neutral200) | **`#23272F`** (DarkGray850) | 사이드바 구분선, 차트 눈금선 | 카드 1.13 (은은한 선) |
| Border/Neutral/Strong | `#C2CDDD` (Blue300) | **`#3D4450`** (DarkGray650) | 토글 테두리, Select Open, Hover | 카드 1.72 |

### 3-1. 새로 만들 Semantic 변수 (결정 5-1 = A)

| 변수 | Light | Dark | 적용 범위(Scope) | 쓰는 곳 | 대비 확인 |
|---|---|---|---|---|---|
| **Icon/Neutral/OnInverse** | `#FFFFFF` (Neutral0) | `#111318` (DarkGray950) | `SHAPE_FILL`, `STROKE_COLOR`, `TEXT_FILL` | 로고 "S" 심볼(지금은 고정 흰색 → 이 변수로 연결), 토스트 글자(앱) | Light 흰색/#1A1A1A 17.4:1 → Dark #111318/#ECEEF2 16.0:1 |

- 왜 기존 `Icon/Neutral/Inverse`를 쓰지 않나: 그 변수는 **보라 버튼 위 흰 아이콘**에도 쓰여서 다크에서도 흰색이어야 합니다. 로고 심볼은 다크에서 어두워져야 하므로 역할이 다릅니다.
- `TEXT_FILL`도 포함: Figma 화면에는 없지만, 앱의 "준비 중" 토스트가 같은 Inverse 배경 위에 글자를 올립니다. 이름은 MD 규칙의 `용도/역할/변형`을 따랐습니다. `용도`를 Icon으로 둔 것은 Figma에서 실제로 쓰는 곳이 로고 심볼(도형)이기 때문입니다.
- 새 Atomic은 필요 없습니다. 기존 Neutral0과, 이미 추가 예정인 DarkGray950을 재사용합니다.
- Figma 작업 시 Logo 컴포넌트(`2002:315`)의 심볼 벡터 4개 fill을 이 변수에 연결해야 합니다. 이렇게 하면 Semantic 변수가 32개에서 **33개**가 됩니다.

### 모드와 관계없는 변수 (Dark에서도 같은 값)

| 변수 | 값 |
|---|---|
| Spacing/Scale/05 · 10 · 15 · 20 · 25 | 5 · 10 · 15 · 20 · 25 |
| Radius/Container/Medium · Control/Large · Control/Full | 12 · 14 · 9999 |

### 변수가 아닌 스타일

| 스타일 | Light | Dark 제안 | 이유 |
|---|---|---|---|
| Effect `Elevation/Raised/Small` | `0 1 3 #000000 22%` | `0 1 3 #000000 50%` | 어두운 바탕에서는 22% 그림자가 보이지 않음. Effect 스타일은 모드를 지원하지 않으므로 `Elevation/Raised/Small-Dark`를 따로 만들거나, 그림자 색을 Color 변수로 바꿔야 함 |
| 텍스트 스타일 4종 | — | 변경 없음 | 색은 텍스트 스타일이 아니라 변수에 연결되어 있음 |

## 4. Atomic 라이브러리에 추가할 원시값 (16개)

| 제안 이름 | 값 | 참조하는 Semantic (Dark) |
|---|---|---|
| DarkGray950 | `#111318` | Surface/Neutral/Primary |
| DarkGray900 | `#1A1D23` | Surface/Neutral/Secondary |
| DarkGray850 | `#23272F` | Border/Neutral/Secondary |
| DarkGray800 | `#252932` | Surface/Neutral/Tertiary |
| DarkGray700 | `#2E333D` | Border/Neutral/Primary |
| DarkGray650 | `#3D4450` | Border/Neutral/Strong |
| DarkGray600 | `#757A83` | Foreground/Neutral/Tertiary, Icon/Neutral/Tertiary |
| DarkGray500 | `#7D828A` | Surface/Neutral/Strong |
| DarkGray300 | `#A3A8B0` | Foreground/Neutral/Secondary, Icon/Neutral/Secondary |
| DarkGray100 | `#ECEEF2` | Foreground/Neutral/Primary, Surface/Neutral/Inverse |
| DarkSlate500 | `#64718C` | Surface/Neutral/Strong-Inverse |
| Violet450 | `#6A50EE` | Surface/Brand/Primary |
| Green500 | `#3FA36B` | Surface/Success/Primary |
| Magenta300 | `#D77FCF` | Highlight-From |
| Violet300 | `#A594FF` | Highlight-To, Heading-To |
| Violet200 | `#C9C1FF` | Heading-Via |

- 거의 같은 색이던 `#A58BFF`와 `#A594FF`는 **`#A594FF` 하나(Violet300)로 합쳐서 16개**를 등록했습니다. 기존 Neutral0, Blue50, Blue100은 재사용합니다.
- 이름은 기존 Atomic 규칙(`색이름+단계`)을 따랐습니다. 단계 번호는 제안입니다.

## 5. 결정이 필요한 것

| # | 항목 | 문제 | 선택지 |
|---|---|---|---|
| 5-1 ✅ | `Surface/Neutral/Inverse` (로고 배경·토스트) | 다크에서 #1A1A1A를 유지하면 페이지 대비가 1.07이라 로고가 사라짐. 밝게 바꾸면 고정 흰색 심볼이 보이지 않음 | **결정 (2026-12-01): A — 배경을 #ECEEF2로 밝게 하고, 심볼은 새 변수 `Icon/Neutral/OnInverse`에 연결 (§3-1)** |
| 5-2 ✅ | 도넛 차트 인접 조각 | 다크에서 "데이터 분석"(보라 #6A50EE)과 "보고서 생성"(#64718C)의 밝기가 거의 같음(1.08:1). 색상(보라↔회청색)으로는 구분되지만 색각 이상이 있으면 구분이 어려움 | **결정 (2026-12-01): A — 값 변경 없이 유지.** 범례(점 색 + 이름 + %)로 구분. `Surface/Neutral/Strong-Inverse` Dark는 `#64718C` 그대로. 알려진 한계로 기록 |
| 5-3 | 그림자 | Effect 스타일은 모드를 지원하지 않음 | A) Dark용 Effect 스타일 추가 / B) 그림자 색을 Color 변수로 분리 |
| 5-4 ✅ | Atomic 라이브러리 수정 권한 | Atomic은 원격 라이브러리라서 이 파일에서 추가할 수 없음 | **처리 (2026-12-01):** 이 파일에 로컬 `Atomic Dark` 컬렉션(게시 숨김)을 만들어 대신함. 나중에 라이브러리로 옮길 수 있음 |
| 5-5 | MD 규칙 문서와 이 파일의 차이 | §1 참고 | 이 파일 기준으로 진행할지 확인 |

## 7. Figma 반영 결과 (2026-12-01)

요청: "실제 피그마 파일에도 생성하고 변수 등록도 해줘"

| 항목 | 결과 | ID |
|---|---|---|
| 원시값 컬렉션 `Atomic Dark` (로컬, 게시 숨김, 모드 `Default`) | 색 16개 생성, scope 없음(`[]`), 설명 "Use via Semantic only" | `VariableCollectionId:2017:550` |
| `Semantic` 컬렉션에 `Dark` 모드 추가 | 모드 `Light`(1032:1) + `Dark`(2017:1) | `VariableCollectionId:2002:697` |
| Dark 값 연결 | 색 24개 모두 Alias (16개 → Atomic Dark, 8개 → 기존 원격 Atomic: Neutral0·Blue100·Blue50 재사용). Spacing·Radius 8개는 Light 값 복사 | — |
| 새 변수 `Icon/Neutral/OnInverse` | Light → Neutral0 `#FFFFFF`, Dark → DarkGray950 `#111318`, scope `SHAPE_FILL·STROKE_COLOR·TEXT_FILL`, 코드 `var(--icon-neutral-on-inverse)` | `VariableID:2017:567` |
| 로고 "S" 심볼 연결 변경 | `Icon/Neutral/Inverse` → `Icon/Neutral/OnInverse`. Logo 컴포넌트 4개 + **Sidebar 컴포넌트 안 Logo 인스턴스의 재정의(override)** 4개 + 화면 8개의 재정의 32개 = 40개 벡터. Light 값이 같아서 라이트 화면은 그대로 | Logo `2002:315`, Sidebar `2002:324` |
| 다크 화면 4개 | 라이트 화면을 복제해 `dark/…`로 이름을 붙이고 `Semantic = Dark` 모드 지정. 테마 토글 인스턴스는 `Mode=Dark` | `dark/AImain` 2017:568 (0, 1287) · `dark/Search-01-Default` 2017:597 (0, 3719) · `dark/Search-02-NoResult` 2017:640 (1938, 3719) · `dark/ChatList-04-CreditReport` 2017:681 (3876, 3719) |

### 검증

| 판정 | 항목 | 근거 |
|---|---|---|
| Pass | 변수 수·모드 | Semantic 33개, 모드 Light/Dark. 모든 변수의 Dark 값을 끝까지 따라가 확인했고 §3 표와 일치 |
| Pass | scope·코드 이름 | 기존 32개는 변경 없음. 새 변수 scope 3개와 `var(--icon-neutral-on-inverse)` 확인 |
| Pass | 바인딩 누락 | 화면 4개의 보이는 단색 채우기·선 395개가 모두 변수에 연결되어 있음. 그라데이션 2개도 색 지점 5개가 모두 변수에 연결되어 있어, 다크 모드에서 자동으로 바뀜 |
| Pass | 다크 화면 4개 스크린샷 | 배경·카드·글자·아이콘·차트·그라데이션이 다크 값으로 표시됨. 로고는 밝은 바탕 + 어두운 S, 토글은 Dark 변형 |
| Pass | 다크 프레임 모드 | 4개 모두 `explicitVariableModes` = Dark(2017:1) |
| Not tested | 라이트 화면 픽셀 비교 | 로고 심볼만 변수를 바꿨고 Light 값(#FFFFFF)이 같으므로 시각 변화는 없다고 판단. 픽셀 비교는 하지 않음 |

### 남은 일

- **5-3 그림자:** 토글 노브 그림자(22% 검정)는 다크에서도 같은 값입니다. Effect 스타일은 아직 정하지 않았습니다.
- **5-5 MD 규칙 문서:** `bootcamp-pratice/token.md`는 다른 파일 기준이라, 이 파일의 다크 모드를 반영하려면 문서를 새로 써야 합니다.
- ~~**앱 코드:** `tokens.css`에 다크 값 반영~~ → §8에서 완료.

## 8. 앱 반영 (2026-12-01)

요청: "앱에도 적용"

| 파일 | 변경 |
|---|---|
| `src/styles/tokens.css` | `:root[data-theme='dark']`에 Figma Dark 값 25개(색 24 + `--icon-neutral-on-inverse`)를 넣고, 주석에 Atomic 이름을 적음. `color-scheme`(light/dark)도 지정. 그림자는 5-3 미결이라 Light 값 유지 |
| `src/components/Logo.jsx` (신규) | 로고를 이미지 대신 inline SVG로 그림. 경로 데이터는 내보낸 `logo.svg`와 같음. 배경은 `--surface-neutral-inverse`, S는 `--icon-neutral-on-inverse` (Figma 바인딩과 같음) |
| `ThemeToggle.module.css` | 노브 색을 `#fff` 고정에서 `--surface-neutral-secondary`로 바꿈(Figma Knob 바인딩과 같음). 다크 달 아이콘 위치를 1px 수정(Figma x=33) |
| `Toast.module.css` | 글자 색을 `--icon-neutral-on-inverse`로 바꿈. 다크에서는 밝은 바탕에 어두운 글자 |
| `App.jsx`, `index.html` | 마지막으로 고른 테마를 `localStorage`에 저장하고, 첫 화면을 그리기 전에 적용(새로고침해도 깜빡이지 않음). 저장이 막혀 있으면 Light로 시작 |

검증 결과는 `docs/verification.md` §8에 있습니다.
- **Atomic Dark 위치:** 원격 Atomic 라이브러리를 고칠 권한이 생기면, 16개를 라이브러리로 옮기고 Alias만 바꾸면 됩니다.

## 6. 근거로 쓴 원칙

- **순검정 대신 짙은 회청색 배경**: 라이트 테마의 푸른 회색(Blue50/100/200)과 같은 색 온도를 유지하고, 순검정 위 흰 글자의 번짐을 줄입니다.
- **높이 = 밝기**: 다크에서는 그림자가 잘 보이지 않습니다. 그래서 페이지 → 카드 → 채움 순으로 한 단계씩 밝게 했습니다(#111318 → #1A1D23 → #252932). 기존 디자인의 "그림자 없이 테두리로 구분" 원칙과도 맞습니다.
- **채도 낮추고 밝기 올리기**: 보라·초록·자홍은 어두운 바탕에서 진하게 번져 보입니다. 그래서 한두 단계 밝은 톤을 골랐습니다. 다만 전송 버튼처럼 흰 글자가 올라가는 브랜드 면은 흰 글자 4.5:1을 지키는 선(#6A50EE)까지만 밝혔습니다.
- **같은 역할은 같은 값**: Foreground/Secondary와 Icon/Secondary, Foreground/Tertiary와 Icon/Tertiary처럼 Light에서 같은 Atomic을 쓰던 쌍은 Dark에서도 같은 Atomic을 씁니다.
- **흰 글자·아이콘 변수는 유지**: `Foreground/Neutral/Inverse`, `Icon/Neutral/Inverse`, `Icon/Neutral/OnStrong`은 항상 보라·진한 면 위에 올라가므로 Dark에서도 그대로 둡니다.
