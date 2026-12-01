import styles from './EngineStatus.module.css';

/** Figma "Status/Engine" (2002:285). Also used for the AI "분석 완료" step line. */
export default function EngineStatus({ connected = true, label }) {
  return (
    <span className={`${styles.status} text-label-sm`} role="status">
      <span className={`${styles.dot} ${connected ? styles.on : styles.off}`} />
      {label ?? (connected ? '분석 엔진 연결됨' : '분석 엔진 연결 끊김')}
    </span>
  );
}
