import Icon from './Icon';
import Logo from './Logo';
import styles from './Sidebar.module.css';

const NAV = [
  { id: 'guide', label: '가이드', icon: 'book-open' },
  { id: 'chat', label: '채팅 목록', icon: 'message-square' },
  { id: 'search', label: '검색', icon: 'search' },
];

/** Figma "Sidebar" (2002:324). */
export default function Sidebar({ current, onNavigate }) {
  return (
    <aside className={styles.sidebar}>
      <button type="button" className={styles.logo} aria-label="홈" onClick={() => onNavigate('home')}>
        <Logo />
      </button>
      <nav className={styles.nav} aria-label="주 메뉴">
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-current={current === item.id ? 'page' : undefined}
            className={`${styles.navItem} ${current === item.id ? styles.active : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} />
          </button>
        ))}
      </nav>
    </aside>
  );
}
