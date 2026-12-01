import { useRef, useState } from 'react';
import Button from './Button';
import Select from './Select';
import { DOMAIN_OPTIONS } from '../data/mock';
import styles from './Composer.module.css';

const MAX_LENGTH = 1000;

/** Figma "Field/Composer" (2002:292). */
export default function Composer({ onSubmit, disabled = false, autoFocus = false, domain: domainProp, onDomainChange }) {
  const [text, setText] = useState('');
  // Controlled when the parent passes `domain` (keeps the scope when moving home → chat).
  const [localDomain, setLocalDomain] = useState('all');
  const domain = domainProp ?? localDomain;
  const setDomain = onDomainChange ?? setLocalDomain;
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const fileRef = useRef(null);
  const imageRef = useRef(null);

  const submit = (e) => {
    e?.preventDefault();
    const value = text.trim();
    if (!value || disabled) return;
    onSubmit?.({ text: value, domain, files, images });
    setText('');
    setFiles([]);
    setImages([]);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      submit(e);
    }
  };

  return (
    <form className={`${styles.composer} ${disabled ? styles.disabled : ''}`} onSubmit={submit}>
      <div className={styles.top}>
        <label className="visually-hidden" htmlFor="composer-input">
          질문 입력
        </label>
        <textarea
          id="composer-input"
          className={`${styles.input} text-body-md`}
          placeholder="무엇이든 물어보세요...."
          value={text}
          maxLength={MAX_LENGTH}
          disabled={disabled}
          autoFocus={autoFocus}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <Select
          ariaLabel="도메인"
          options={DOMAIN_OPTIONS}
          value={domain}
          onChange={setDomain}
          disabled={disabled}
          align="right"
        />
      </div>

      <div className={styles.bottom}>
        <div className={styles.actions}>
          <Button
            variant="ghost"
            size="sm"
            icon="circle-plus"
            className={styles.attach}
            disabled={disabled}
            onClick={() => fileRef.current?.click()}
          >
            {files.length ? `파일 첨부 (${files.length})` : '파일 첨부'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="image"
            className={styles.attach}
            disabled={disabled}
            onClick={() => imageRef.current?.click()}
          >
            {images.length ? `이미지 첨부 (${images.length})` : '이미지 첨부'}
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple
            hidden
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          />
          <input
            ref={imageRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => setImages(Array.from(e.target.files ?? []))}
          />
        </div>
        <div className={styles.send}>
          <span className={`${styles.counter} text-body-md`} aria-live="polite">
            {text.length}/{MAX_LENGTH}
          </span>
          <Button type="submit" variant="main" size="md" icon="arrow-right" label="보내기" disabled={disabled} />
        </div>
      </div>
    </form>
  );
}
