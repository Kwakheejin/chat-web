# 분석 어시스턴트 — Figma 시안 웹 구현

Figma 시안(`DPju12snEMCuohSDB6bof1`, 화면 4개)을 React + Vite로 구현한 웹 앱입니다. 라이트·다크 모드를 지원합니다.

| 화면 | 내용 |
|---|---|
| 홈 (`light/AImain`) | 인사말, 추천 질문 카드, 질문 입력창 |
| 검색 (`Search-01/02`) | 카테고리·필터 검색, 인기 키워드, 결과 없음 화면 |
| 채팅 (`ChatList-04`) | 사용자 말풍선, AI 답변, 차트 4종(막대·도넛·선·가로 막대) |

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성
```

## 구조

```
src/
  styles/tokens.css     Figma Semantic 변수 → CSS 변수 (Light + Dark)
  components/           Button, Select, ThemeToggle, Sidebar, Composer, Toast, Logo, charts/ …
  screens/              HomeScreen, SearchScreen, ChatScreen
  data/mock.js          화면 문구·차트 데이터 (정적 목업)
  assets/icons/         Figma에서 내보낸 아이콘 SVG
docs/
  prompt.md, figma-research.md            1단계 디자인 조사
  verification-prompt.md, verification.md 구현 검증 결과 (Pass/Fail/Warning/Not tested/N/A)
  dark-mode-variables.md                  다크 모드 변수 표와 Figma·앱 반영 기록
  verification/                           Figma 기준 이미지, 비교 이미지, 측정 스크립트
```

## 참고

- 폰트: Asta Sans (Google Fonts)
- 데이터는 정적 목업입니다. 실제 분석 엔진·API는 연결되어 있지 않습니다.
- 검증 도구: dev 서버 실행 중 `/docs/verification/overlay.html?screen=home&mode=diff&theme=light`로 Figma 원본과 겹쳐 비교할 수 있습니다.
