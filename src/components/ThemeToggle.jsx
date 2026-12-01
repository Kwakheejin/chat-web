import Icon from './Icon';
import styles from './ThemeToggle.module.css';

/** Figma "Toggle" (2002:344). Rebuilt from tokens — the Figma symbol is a flattened SVG. */
export default function ThemeToggle({ mode, onChange, disabled = false }) {
  const dark = mode === 'dark';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      disabled={disabled}
      className={`${styles.toggle} ${dark ? styles.dark : ''}`}
      onClick={() => onChange(dark ? 'light' : 'dark')}
    >
      <span className={styles.icon}>
        <Icon name={dark ? 'moon' : 'sun'} size={16} />
      </span>
      <span className={styles.knob} />
    </button>
  );
}
