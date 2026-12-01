import { useState } from 'react';
import Button from '../components/Button';
import Composer from '../components/Composer';
import InfoCard from '../components/InfoCard';
import { PROMPT_SETS, USER_NAME } from '../data/mock';
import s from './Screen.module.css';
import styles from './HomeScreen.module.css';

/** Figma "light/AImain" (2002:79). */
export default function HomeScreen({ onSubmit, composer }) {
  const [setIndex, setSetIndex] = useState(0);
  const prompts = PROMPT_SETS[setIndex];

  return (
    <div className={`${s.page} ${s.centered}`} style={{ '--top': '24vh' }}>
      <section className={s.column}>
        <h1 className={`${styles.heading} text-h1`}>
          <span className={styles.line1}>
            <span>안녕하세요,</span>
            <span className={styles.highlight}>{USER_NAME}님</span>
          </span>
          <span className={styles.gradient}>무엇이 궁금하신가요?</span>
        </h1>

        <p className={`${s.subtext} ${styles.subtext} text-body-md`}>
          자주 쓰는 질문을 선택하거나
          <br />
          직접 질문을 입력해 보세요
        </p>

        <div className={`${s.cardRow} ${styles.cards}`}>
          {prompts.map((p) => (
            <InfoCard key={p.lines.join()} lines={p.lines} icon={p.icon} onClick={() => onSubmit({ text: p.lines.join(' ') })} />
          ))}
        </div>

        <div className={styles.refresh}>
          <Button variant="ghost" size="sm" icon="refresh-cw" onClick={() => setSetIndex((i) => (i + 1) % PROMPT_SETS.length)}>
            추천 질문 새로고침
          </Button>
        </div>

        <div className={styles.input}>
          <Composer onSubmit={onSubmit} {...composer} />
        </div>
      </section>

      <div className={s.spacer} />
      <p className={`${s.disclaimer} text-label-sm`}>AI가 부정확한 정보를 제공할 수 있습니다.</p>
    </div>
  );
}
