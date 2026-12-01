import styles from './Icon.module.css';

// SVGs exported from the Figma icon components (14x14, stroke 1; sun/moon 16x16).
const files = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' });
const urls = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
);

/**
 * Renders a Figma icon as a CSS mask so it takes the surrounding text colour
 * (`currentColor`) — the same SVG serves the grey, white and disabled variants.
 */
export default function Icon({ name, size = 14, className = '' }) {
  const url = urls[name];
  if (!url) return null;
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon} ${className}`}
      style={{ width: size, height: size, '--icon-url': `url("${url}")` }}
    />
  );
}
