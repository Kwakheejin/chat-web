import { useEffect, useRef } from 'react';
import Button from '../components/Button';
import Composer from '../components/Composer';
import EngineStatus from '../components/EngineStatus';
import { COMING_SOON, useToast } from '../components/Toast';
import { BarChart, ChartCard, DonutChart, HBarChart, LineChart } from '../components/charts/Charts';
import {
  DEPARTMENT_CREDITS,
  FEATURE_SHARE,
  MONTHLY_BUDGET,
  MONTHLY_CREDITS,
  MONTHS,
} from '../data/mock';
import s from './Screen.module.css';
import styles from './ChatScreen.module.css';

const total = MONTHLY_CREDITS.reduce((a, b) => a + b, 0);

function ChartProposals() {
  return (
    <div className={styles.charts}>
      <ChartCard title="월별 크레딧 사용량" subtitle="막대 그래프 · 단위 크레딧">
        <BarChart labels={MONTHS} values={MONTHLY_CREDITS} />
      </ChartCard>
      <ChartCard title="기능별 크레딧 사용 비중" subtitle="도넛 그래프 · 단위 %">
        <DonutChart data={FEATURE_SHARE} total={total} />
      </ChartCard>
      <ChartCard title="누적 사용량과 예산 비교" subtitle="선 그래프 · 단위 크레딧">
        <LineChart labels={MONTHS} values={MONTHLY_CREDITS} monthlyBudget={MONTHLY_BUDGET} />
      </ChartCard>
      <ChartCard title="부서별 크레딧 사용량" subtitle="가로 막대 그래프 · 단위 크레딧">
        <HBarChart data={DEPARTMENT_CREDITS} />
      </ChartCard>
    </div>
  );
}

function AssistantTurn({ message }) {
  const notify = useToast();
  const soon = () => notify(COMING_SOON);
  return (
    <article className={styles.aiTurn}>
      <header className={`${styles.aiHeader} text-label-sm`}>
        <span className={styles.aiName}>분석 어시스턴트</span>
        <span className={styles.aiMeta}>답변 완료 · {message.time}</span>
      </header>
      <EngineStatus connected label={message.step} />
      <div className={`${styles.answer} text-body-md`}>
        {message.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {message.charts && <ChartProposals />}
      <div className={styles.actions}>
        <Button variant="ghost" size="sm" icon="refresh-cw" onClick={soon}>
          다시 답변 받기
        </Button>
        <Button variant="ghost" size="sm" icon="file-text" onClick={soon}>
          데이터 표로 보기
        </Button>
        <Button variant="ghost" size="sm" icon="layers" onClick={soon}>
          보고서로 저장
        </Button>
      </div>
    </article>
  );
}

/** Figma "light/ChatList-04-CreditReport" (2008:464). */
export default function ChatScreen({ messages, onSubmit, composer }) {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length]);

  return (
    <div className={`${s.page} ${styles.page}`}>
      <div ref={listRef} className={`${s.column} ${styles.conversation}`} aria-live="polite">
        {messages.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className={styles.userTurn}>
              <p className={`${styles.bubble} text-body-md`}>{m.text}</p>
            </div>
          ) : (
            <AssistantTurn key={m.id} message={m} />
          ),
        )}
      </div>

      <div className={`${s.column} ${styles.footer}`}>
        <Composer onSubmit={onSubmit} autoFocus {...composer} />
        <p className={`${s.disclaimer} ${styles.disclaimer} text-label-sm`}>AI가 부정확한 정보를 제공할 수 있습니다.</p>
      </div>
    </div>
  );
}
