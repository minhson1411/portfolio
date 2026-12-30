import type { ReactNode } from 'react'
import styles from './ProjectFigure.module.css'

/**
 * A small schematic of how each project works, keyed by project id. They are
 * illustrations, not data, so they are hidden from assistive technology.
 */
const line = (d: string, key: number) => <path key={key} d={d} className={styles.line} />
const flow = (d: string, key: number) => <path key={key} d={d} className={styles.flow} />

function routes(paths: string[]) {
  return [...paths.map(line), ...paths.map((d, i) => flow(d, i + 100))]
}

const figures: Record<string, ReactNode> = {
  // Documents in, one orchestrator, five specialist agents.
  'rag-platform': (
    <>
      {routes([
        'M66 80C110 80 120 80 158 80',
        'M202 80C250 80 250 20 306 20',
        'M202 80C250 80 250 50 306 50',
        'M202 80H306',
        'M202 80C250 80 250 110 306 110',
        'M202 80C250 80 250 140 306 140',
      ])}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={22 + i * 9} y={62 - i * 9} width="34" height="44" rx="5" className={styles.pane} />
      ))}
      <circle cx="180" cy="80" r="22" className={styles.pane} />
      <circle cx="180" cy="80" r="8" className={styles.warm} />
      {[20, 50, 80, 110, 140].map((y) => (
        <circle key={y} cx="314" cy={y} r="8" className={styles.solid} />
      ))}
    </>
  ),
  // Candidates matched to jobs.
  recruitment: (
    <>
      {routes(['M106 28C170 28 190 80 254 80', 'M106 80C170 80 190 132 254 132', 'M106 132C170 132 190 28 254 28'])}
      {[28, 80, 132].map((y) => (
        <g key={y}>
          <rect x="22" y={y - 17} width="84" height="34" rx="8" className={styles.pane} />
          <circle cx="40" cy={y} r="7" className={styles.solid} />
          <path d={`M56 ${y - 4}h36M56 ${y + 5}h22`} className={styles.stroke} />
          <rect x="254" y={y - 17} width="84" height="34" rx="8" className={styles.pane} />
          <path d={`M268 ${y - 4}h52M268 ${y + 5}h32`} className={styles.stroke} />
        </g>
      ))}
    </>
  ),
  // A tilted card, its grid, and the detected cells.
  scorecard: (
    <g transform="rotate(-5 180 80)">
      <rect x="62" y="18" width="236" height="124" rx="10" className={styles.pane} />
      {[1, 2, 3].map((i) => (
        <path key={i} d={`M62 ${18 + i * 31}H298`} className={styles.line} />
      ))}
      {[1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${62 + i * 39.33} 18V142`} className={styles.line} />
      ))}
      {[[101.3, 49], [180, 80], [219.3, 49], [258.6, 111]].map(([x, y]) => (
        <rect key={`${x}`} x={x + 3} y={y + 3} width="33.3" height="25" rx="4" className={styles.box} />
      ))}
    </g>
  ),
  // Nearest neighbours of a query point.
  'palm-search': (
    <>
      {[26, 48, 70].map((r) => (
        <circle key={r} cx="180" cy="80" r={r} className={styles.line} />
      ))}
      {routes(['M180 80L160 64', 'M180 80L204 88', 'M180 80L176 105'])}
      {[[40, 40], [70, 112], [96, 58], [118, 128], [122, 26], [238, 30], [250, 116], [282, 64], [308, 128], [326, 34], [222, 138], [28, 84]].map(
        ([x, y]) => (
          <circle key={`${x}`} cx={x} cy={y} r="4" className={styles.dim} />
        ),
      )}
      {[[160, 64], [204, 88], [176, 105]].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="6" className={styles.solid} />
      ))}
      <circle cx="180" cy="80" r="8" className={styles.warm} />
    </>
  ),
  // Messages streaming through a log into a vector store and a chat window.
  'chatbot-milvus': (
    <>
      {routes(['M84 80H140', 'M220 80C246 80 246 46 270 46', 'M220 80C246 80 246 114 270 114'])}
      <rect x="22" y="54" width="62" height="40" rx="12" className={styles.pane} />
      <path d="M38 69h30M38 79h18" className={styles.stroke} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={140 + i * 20} y="58" width="20" height="44" className={i === 3 ? styles.warmPane : styles.pane} />
      ))}
      <rect x="270" y="26" width="66" height="40" rx="12" className={styles.pane} />
      <path d="M286 41h34M286 51h20" className={styles.stroke} />
      <path d="M272 104v24c0 6 14 10 31 10s31-4 31-10v-24" className={styles.pane} />
      <ellipse cx="303" cy="104" rx="31" ry="10" className={styles.pane} />
    </>
  ),
  // An oriented grasp rectangle over an object.
  'grasp-detection': (
    <>
      <path d="M22 22h20M22 22v20M338 22h-20M338 22v20M22 138h20M22 138v-20M338 138h-20M338 138v-20" className={styles.stroke} />
      <path d="M112 104c-10-26 20-54 62-60s88 10 82 40-54 30-84 34-52 6-60-14Z" className={styles.pane} />
      <g transform="rotate(-24 180 80)">
        <rect x="140" y="54" width="80" height="52" className={styles.box} />
        <path d="M140 46v68M220 46v68" className={styles.grip} />
      </g>
      <circle cx="180" cy="80" r="5" className={styles.warm} />
    </>
  ),
}

export function ProjectFigure({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 360 160" className={styles.figure} aria-hidden="true" focusable="false">
      {figures[id]}
    </svg>
  )
}
