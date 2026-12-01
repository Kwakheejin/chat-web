import { useState } from 'react';
import Button from '../components/Button';
import Icon from '../components/Icon';
import InfoCard from '../components/InfoCard';
import Select from '../components/Select';
import { COMING_SOON, useToast } from '../components/Toast';
import { CATEGORY_OPTIONS, FILTER_OPTIONS, POPULAR_KEYWORDS, RECENT_GRAPHS, SEARCH_INDEX } from '../data/mock';
import s from './Screen.module.css';
import styles from './SearchScreen.module.css';

const normalize = (t) => t.replace(/\s+/g, '').toLowerCase();

function runSearch(query, category) {
  const q = normalize(query);
  return SEARCH_INDEX.filter(
    (item) => normalize(item.title).includes(q) && (category === 'all' || item.category === category),
  );
}

function KeywordChips({ onPick }) {
  return (
    <div className={s.chips}>
      {POPULAR_KEYWORDS.map((k) => (
        <Button key={k} variant="outlined" size="sm" onClick={() => onPick(k)}>
          {k}
        </Button>
      ))}
    </div>
  );
}

function GraphGrid({ items }) {
  return (
    <div className={`${s.cardRow} ${styles.cards}`}>
      {items.map((g) => (
        <InfoCard key={g.title} lines={[g.title, g.date]} icon={g.icon} />
      ))}
    </div>
  );
}

/** Figma "light/Search-01-Default" (2005:292) and "light/Search-02-NoResult" (2005:482). */
export default function SearchScreen() {
  const [category, setCategory] = useState(null);
  const [filter, setFilter] = useState(null);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null); // { query, items } after a search
  const notify = useToast();

  const search = (q = query) => {
    const value = q.trim();
    if (!value) {
      setResult(null);
      return;
    }
    setQuery(value);
    setResult({ query: value, items: runSearch(value, category ?? 'all') });
  };

  const reset = () => {
    setCategory(null);
    setFilter(null);
    setQuery('');
    setResult(null);
  };

  return (
    <div className={`${s.page} ${s.centered}`} style={{ '--top': '19.5vh' }}>
      <section className={s.column}>
        <h1 className={`${s.heading} text-h1`}>무엇을 찾고 계신가요?</h1>
        <p className={`${s.subtext} ${styles.subtext} text-body-md`}>
          카테고리와 필터를 선택하고 키워드로 데이터·문서·그래프를 찾아보세요
        </p>

        <form
          className={styles.searchBar}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <Select
            ariaLabel="카테고리"
            placeholder="전체 카테고리"
            options={CATEGORY_OPTIONS}
            value={category}
            onChange={setCategory}
          />
          <span className={styles.divider} aria-hidden="true" />
          <label className={styles.query}>
            <Icon name="search" />
            <span className="visually-hidden">검색어</span>
            <input
              className="text-body-md"
              type="search"
              placeholder="검색어를 입력하세요"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <Select
            icon={null}
            ariaLabel="검색 필터"
            placeholder="검색 필터"
            options={FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
            align="right"
          />
          <Button type="submit" variant="main" size="md" icon="search">
            검색
          </Button>
        </form>

        {result === null && (
          <>
            <div className={styles.section}>
              <h2 className={`${s.sectionLabel} text-label-sm`}>인기 키워드</h2>
              <KeywordChips onPick={search} />
            </div>
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={`${s.sectionLabel} text-label-sm`}>최근에 만든 그래프</h2>
                <Button variant="ghost" size="sm" iconRight="arrow-right" onClick={() => notify(COMING_SOON)}>
                  전체 보기
                </Button>
              </div>
              <GraphGrid items={RECENT_GRAPHS} />
            </div>
          </>
        )}

        {result !== null && (
          <div className={styles.section}>
            <h2 className={`${s.sectionLabel} text-label-sm`} aria-live="polite">
              검색 결과 {result.items.length}건
            </h2>
            {result.items.length > 0 ? (
              <GraphGrid items={result.items} />
            ) : (
              <div className={styles.empty}>
                <span className={styles.emptyIcon}>
                  <Icon name="search" />
                </span>
                <p className={`${styles.emptyTitle} text-body-md`}>
                  &apos;{result.query}&apos;에 대한 검색 결과가 없어요
                </p>
                <p className={`${styles.emptyText} text-body-sm`}>
                  검색어의 철자를 확인하거나 더 짧은 키워드로 검색해 보세요.
                  <br />
                  카테고리나 필터 범위를 넓히면 더 많은 결과를 찾을 수 있어요.
                </p>
                <Button variant="ghost" size="sm" icon="refresh-cw" onClick={reset}>
                  필터 초기화
                </Button>
              </div>
            )}
          </div>
        )}

        {result !== null && result.items.length === 0 && (
          <div className={styles.section}>
            <h2 className={`${s.sectionLabel} text-label-sm`}>이런 키워드로 검색해 보세요</h2>
            <KeywordChips onPick={search} />
          </div>
        )}
      </section>

      <div className={s.spacer} />
      <p className={`${s.disclaimer} text-label-sm`}>AI가 부정확한 정보를 제공할 수 있습니다.</p>
    </div>
  );
}
