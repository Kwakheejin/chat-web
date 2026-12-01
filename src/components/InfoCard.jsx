import Icon from './Icon';
import styles from './InfoCard.module.css';

/**
 * Figma "Card/Prompt" (2002:278) — also used for the search "Graph Card".
 * `lines`: text lines shown at the top; `icon`: 14px icon at the bottom.
 */
export default function InfoCard({ lines, icon, onClick, disabled = false }) {
  return (
    <button type="button" className={styles.card} onClick={onClick} disabled={disabled}>
      <span className={`${styles.text} text-label-sm`}>
        {lines.map((line) => (
          <span key={line} className={styles.line}>
            {line}
          </span>
        ))}
      </span>
      <Icon name={icon} />
    </button>
  );
}
