import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';
import styles from './Select.module.css';

/**
 * Figma "Field/Select" (2002:357) + "Menu/List" (2002:330).
 * `value` null → placeholder style. `options`: [{ value, label }].
 */
export default function Select({
  options,
  value,
  onChange,
  placeholder,
  icon = 'layers',
  size = 'md',
  disabled = false,
  ariaLabel,
  align = 'left',
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const listId = useId();

  const selected = options.find((o) => o.value === value);
  const label = selected ? selected.label : placeholder;

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const openMenu = () => {
    const idx = options.findIndex((o) => o.value === value);
    setActive(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const choose = (opt) => {
    onChange?.(opt.value);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(options[active]);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={[
          styles.trigger,
          styles[size],
          open ? styles.open : '',
          selected ? styles.selected : '',
        ].join(' ')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel ? `${ariaLabel}: ${label}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        {icon && <Icon name={icon} className={styles.icon} />}
        <span className={styles.label}>{label}</span>
        <Icon name="chevron-down" className={styles.icon} />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className={`${styles.menu} ${styles[size]} ${align === 'right' ? styles.alignRight : ''}`}
        >
          {options.map((opt, i) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              className={[
                styles.item,
                opt.value === value ? styles.itemSelected : '',
                i === active ? styles.itemActive : '',
              ].join(' ')}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(opt)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
