import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import styles from './Toast.module.css';

const ToastContext = createContext(() => {});

/** `const notify = useToast(); notify('메시지')` — shows a short notice at the bottom. */
export const useToast = () => useContext(ToastContext);

/** Message for buttons whose screen/feature is not designed yet (decision 5-5). */
export const COMING_SOON = '준비 중인 기능이에요';

/**
 * Not in Figma — built only from existing tokens (inverse surface, Label/Small, full radius,
 * Elevation/Raised/Small) for decision 5-5.
 */
export function ToastProvider({ children, duration = 2000 }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const notify = useCallback(
    (message) => {
      clearTimeout(timer.current);
      setToast({ message, key: Date.now() });
      timer.current = setTimeout(() => setToast(null), duration);
    },
    [duration],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className={styles.region} role="status" aria-live="polite">
        {toast && (
          <div key={toast.key} className={`${styles.toast} text-label-sm`}>
            {toast.message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
