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
  // Chat, voice and QR in; a master agent; one verified answer out.
  'device-support': (
    <>
      {routes(['M74 28C122 28 116 80 158 80', 'M74 80H158', 'M74 132C122 132 116 80 158 80', 'M202 80H254'])}
      {[28, 80, 132].map((y) => (
        <rect key={y} x="30" y={y - 18} width="44" height="36" rx="9" className={styles.pane} />
      ))}
      <path d="M41 24h22M41 32h13" className={styles.stroke} />
      <path d="M42 76v8M48 71v18M54 74v12M60 77v6" className={styles.stroke} />
      {[[43, 123], [54, 123], [43, 134]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="7" height="7" rx="1.5" className={styles.solid} />
      ))}
      <rect x="55" y="135" width="5" height="5" rx="1" className={styles.dim} />
      <circle cx="180" cy="80" r="22" className={styles.pane} />
      <circle cx="180" cy="80" r="8" className={styles.warm} />
      <rect x="254" y="30" width="78" height="100" rx="10" className={styles.pane} />
      <path d="M266 74h12l7-18 12 36 8-18h15" className={styles.stroke} />
      <path d="M268 112h34" className={styles.stroke} />
    </>
  ),
  // Events ordered across partitions, then committed under one lock.
  'event-platform': (
    <>
      {routes([
        'M34 32H218C246 32 242 80 268 80',
        'M34 80H268',
        'M34 128H218C246 128 242 80 268 80',
      ])}
      {[32, 80, 128].map((y, row) => (
        <g key={y}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={62 + i * 30}
              y={y - 13}
              width="26"
              height="26"
              rx="5"
              className={i === 4 - row ? styles.warmPane : styles.pane}
            />
          ))}
          <circle cx="30" cy={y} r="6" className={styles.solid} />
        </g>
      ))}
      <path d="M268 54v52c0 6 14 11 32 11s32-5 32-11V54" className={styles.pane} />
      <ellipse cx="300" cy="54" rx="32" ry="11" className={styles.pane} />
      <path d="M293 84v-5a7 7 0 0 1 14 0v5" className={styles.stroke} />
      <rect x="289" y="84" width="22" height="17" rx="4" className={styles.warm} />
    </>
  ),
  // Tracked sessions on a day's timeline, summed into a weekly report.
  'workday-planner': (
    <>
      <rect x="22" y="18" width="172" height="124" rx="10" className={styles.pane} />
      {[49, 80, 111].map((y) => (
        <path key={y} d={`M22 ${y}H194`} className={styles.line} />
      ))}
      {[[36, 27, 58], [76, 58, 72], [56, 89, 46], [122, 120, 54]].map(([x, y, w], i) => (
        <rect key={y} x={x} y={y} width={w} height="13" rx="4" className={i === 1 ? styles.warm : styles.solid} />
      ))}
      <path d="M130 18V142" className={styles.stroke} />
      {routes(['M194 80H232'])}
      <path d="M232 138H338" className={styles.stroke} />
      {[44, 72, 58, 92, 66].map((h, i) => (
        <rect key={i} x={238 + i * 20} y={138 - h} width="13" height={h} rx="3" className={i === 3 ? styles.warmPane : styles.pane} />
      ))}
    </>
  ),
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
