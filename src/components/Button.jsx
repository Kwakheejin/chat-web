import Icon from './Icon';
import styles from './Button.module.css';

/**
 * Figma "Button" (2002:149).
 * variant: main | alternative | outlined | ghost
 * size:    md (32px) | sm (28px)
 * Icon-only when no children are passed — then `label` is required for screen readers.
 */
export default function Button({
  variant = 'main',
  size = 'md',
  icon,
  iconRight,
  label,
  children,
  className = '',
  type = 'button',
  ...rest
}) {
  const iconOnly = children == null;
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnly ? styles.iconOnly : '',
    className,
  ].join(' ');

  return (
    <button type={type} className={classes} aria-label={iconOnly ? label : undefined} {...rest}>
      {icon && <Icon name={icon} />}
      {!iconOnly && <span className={styles.label}>{children}</span>}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
}
