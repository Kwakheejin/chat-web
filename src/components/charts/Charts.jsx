import { useLayoutEffect, useRef, useState } from 'react';
import styles from './Charts.module.css';

const fmt = (n) => n.toLocaleString('ko-KR');

// Figma graph box is 341 x 140: grid lines at y 18/68/118, x labels at y 122.
// The viewBox follows the real width so text stays 12px on narrow screens (decision 5-2);
// at 341px every coordinate equals the Figma value.
const FIGMA_W = 341;
const H = 140;
const BASE = 118;
const GRID = [18, 68, 118];
const MIN_LABEL_SLOT = 26; // px per month label at 12px ("10월" ≈ 22px wide)

/** Width of the element in CSS px (defaults to the Figma width before the first measure). */
function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(FIGMA_W);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setWidth(Math.round(el.getBoundingClientRect().width) || FIGMA_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

function Grid({ w }) {
  return GRID.map((y) => <line key={y} x1={0} x2={w} y1={y} y2={y} className={styles.grid} />);
}

export function ChartCard({ title, subtitle, children }) {
  return (
    <figure className={styles.card}>
      <figcaption className={styles.header}>
        <span className={`${styles.title} text-body-md`}>{title}</span>
        <span className={`${styles.subtitle} text-label-sm`}>{subtitle}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/** Vertical bars; the maximum value is highlighted in brand colour with its value on top. */
export function BarChart({ labels, values, unitPx = 70 }) {
  const [ref, w] = useWidth();
  const step = (w - 8.59 - 6.59 - 14) / (values.length - 1); // 31.18px at Figma width
  const maxIdx = values.indexOf(Math.max(...values));
  // Narrow screens: label every other month (plus the highlighted one) so 12px labels don't collide.
  const showLabel = (i) => step >= MIN_LABEL_SLOT || i % 2 === 0 || i === maxIdx;
  return (
    <svg ref={ref} className={styles.svg} viewBox={`0 0 ${w} ${H}`} height={H} role="img" aria-label="월별 막대 그래프">
      <Grid w={w} />
      {values.map((v, i) => {
        const x = 8.59 + i * step;
        const h = v / unitPx;
        const isMax = i === maxIdx;
        return (
          <g key={labels[i]}>
            <path
              d={`M${x},${BASE} v${-(h - 2)} q0,-2 2,-2 h10 q2,0 2,2 v${h - 2} z`}
              className={isMax ? styles.barHighlight : styles.bar}
            >
              <title>{`${labels[i]} ${fmt(v)}`}</title>
            </path>
            {showLabel(i) && (
              <text x={x + 7} y={135} textAnchor="middle" className={styles.axis}>
                {labels[i]}
              </text>
            )}
            {isMax && (
              <text x={x + 7} y={BASE - h - 7} textAnchor="middle" className={styles.valueLabel}>
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Donut with total in the middle and a legend on the right (below it on narrow screens). */
export function DonutChart({ data, total }) {
  const [ref, w] = useWidth();
  const stacked = w < 300; // 20 + 120 + 35 + legend 107 + margin doesn't fit
  const R = 60;
  const r = 37.2;
  const cx = stacked ? w / 2 : 80;
  const cy = 70;
  let acc = 0;
  const arc = (start, end) => {
    const a0 = (start / 100) * 2 * Math.PI;
    const a1 = (end / 100) * 2 * Math.PI;
    const p = (rad, ang) => [cx + rad * Math.sin(ang), cy - rad * Math.cos(ang)];
    const large = end - start > 50 ? 1 : 0;
    const [x0, y0] = p(R, a0);
    const [x1, y1] = p(R, a1);
    const [x2, y2] = p(r, a1);
    const [x3, y3] = p(r, a0);
    return `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3} Z`;
  };

  return (
    <div ref={ref} className={`${styles.donutWrap} ${stacked ? styles.stacked : ''}`}>
      <svg className={styles.svg} viewBox={`0 0 ${w} ${H}`} height={H} role="img" aria-label="기능별 비중 도넛 그래프">
        {data.map((d) => {
          const path = arc(acc, acc + d.value);
          acc += d.value;
          return (
            <path key={d.label} d={path} style={{ fill: d.color }}>
              <title>{`${d.label} ${d.value}%`}</title>
            </path>
          );
        })}
        <text x={cx} y={cy + 5} textAnchor="middle" className={styles.center}>
          {fmt(total)}
        </text>
      </svg>
      <ul className={styles.donutLegend}>
        {data.map((d) => (
          <li key={d.label} className="text-label-sm">
            <span className={styles.dot} style={{ background: d.color }} />
            <span className={styles.legendLabel}>{d.label}</span>
            <span className={styles.legendValue}>{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cumulative line vs. dashed budget line. */
export function LineChart({ labels, values, monthlyBudget, unitPx = 600 }) {
  const [ref, w] = useWidth();
  const x0 = 10;
  const x1 = w - 8; // 333 at Figma width
  const step = (x1 - x0) / (values.length - 1);
  let sum = 0;
  const cumulative = values.map((v) => (sum += v));
  const pts = cumulative.map((c, i) => [x0 + i * step, BASE - c / unitPx]);
  const budget = values.map((_, i) => [x0 + i * step, BASE - (monthlyBudget * (i + 1)) / unitPx]);
  const toPath = (arr) => arr.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const marks = [0, Math.floor((values.length - 1) / 2), values.length - 1];
  const last = pts[pts.length - 1];

  return (
    <div ref={ref} className={styles.lineWrap}>
      <ul className={styles.lineLegend}>
        <li className="text-label-sm">
          <span className={styles.dot} style={{ background: 'var(--surface-brand-primary)' }} />
          누적 사용량
        </li>
        <li className="text-label-sm">
          <span className={styles.dot} style={{ background: 'var(--icon-neutral-tertiary)' }} />
          예산 기준 (월 {fmt(monthlyBudget)})
        </li>
      </ul>
      <svg className={styles.svg} viewBox={`0 0 ${w} ${H}`} height={H} role="img" aria-label="누적 사용량과 예산 선 그래프">
        <Grid w={w} />
        <path d={toPath(budget)} className={styles.budget} />
        <path d={toPath(pts)} className={styles.line} />
        {marks.map((i) => (
          <circle key={i} cx={pts[i][0]} cy={pts[i][1]} r={3.5} className={styles.point} />
        ))}
        {marks.map((i, k) => (
          <text
            key={labels[i]}
            x={k === 0 ? x0 : k === 2 ? x1 : pts[i][0]}
            y={135}
            textAnchor={k === 0 ? 'start' : k === 2 ? 'end' : 'middle'}
            className={styles.axis}
          >
            {labels[i]}
          </text>
        ))}
        <text x={x1} y={last[1] + 19} textAnchor="end" className={styles.valueLabel}>
          {fmt(cumulative[cumulative.length - 1])}
        </text>
      </svg>
    </div>
  );
}

/** Horizontal bars with label and value columns (length = value / max, decision 5-1). */
export function HBarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className={styles.hbars}>
      {data.map((d) => (
        <li key={d.label} className="text-label-sm">
          <span className={styles.hLabel}>{d.label}</span>
          <span className={styles.track}>
            <span className={styles.fill} style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <span className={styles.hValue}>{fmt(d.value)}</span>
        </li>
      ))}
    </ul>
  );
}
