"use client"

import { useEffect, useRef, useState } from "react"

import { PsdFigure } from "./charts"
import { psdData as D } from "./data"

/*
 * Schematic figure for "Fitting the rotation": one stage, a switch between the four
 * interventions, each a looping animation on toy data. The clock only runs while the
 * figure is on screen, and restarts when the reader picks another method.
 */

const RED = "#b91c1c"
const OCHRE = "#c4924a"
const SLATE = "#4f7394"

/* ---------------------------------------------------------------- toy cloud */

/* rounded so server and browser produce identical markup (Math.sin differs in the last bits) */
const r3 = (v: number) => Math.round(v * 1000) / 1000
const rand = (i: number) => {
  const v = Math.sin(i * 91.345 + 12.9898) * 43758.5453
  return r3(v - Math.floor(v))
}

type V = [number, number]
const MU0: V = [-2.0, -0.45]
const MU1: V = [1.9, 0.45]
const THETA = (58 * Math.PI) / 180
const SCALE = 0.82

const rot = ([x, y]: V, a: number): V => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]

const LOCAL: V[] = Array.from({ length: 26 }, (_, i) => {
  const a = (2 * Math.PI * i) / 26 + (rand(i) - 0.5) * 0.4
  const r = 0.45 + 0.55 * rand(i + 100)
  return [r3(1.15 * r * Math.cos(a)), r3(0.42 * r * Math.sin(a))]
})
const TARGET: V[] = LOCAL.map((p) => {
  const q = rot(p, THETA)
  return [r3(MU1[0] + SCALE * q[0]), r3(MU1[1] + SCALE * q[1])]
})

const W = 480
const H = 220
const K = 62
const sx = (x: number) => Math.round((W / 2 + x * K) * 100) / 100
const sy = (y: number) => Math.round((H / 2 - y * K) * 100) / 100

const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
const ease = (t: number) => {
  const c = clamp(t)
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}
const seg = (u: number, a: number, b: number) => ease((u - a) / (b - a))

/* ---------------------------------------------------------------- shared clock */

function useClock(ref: React.RefObject<HTMLElement | null>) {
  const [t, setT] = useState(0)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true)
      return
    }
    let visible = false
    let raf = 0
    let last = 0
    let acc = 0
    const tick = (now: number) => {
      acc += Math.max(0, Math.min(now - last, 100)) / 1000
      last = now
      setT(acc)
      if (visible) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        cancelAnimationFrame(raf)
        if (visible) {
          last = performance.now()
          raf = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ref])
  return { t, reduced }
}

/* ---------------------------------------------------------------- shared bits */

function Rings() {
  return (
    <>
      {TARGET.map((p, i) => (
        <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={5} fill="none" stroke={OCHRE} strokeWidth={1.4} />
      ))}
    </>
  )
}

function Center({
  at,
  sub,
  color,
  dx,
  dy,
  opacity = 1,
}: {
  at: V
  sub: string
  color: string
  dx: number
  dy: number
  opacity?: number
}) {
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <g opacity={opacity}>
      <path d={`M${x - 5},${y} h10 M${x},${y - 5} v10`} stroke={color} strokeWidth={1.6} />
      <text x={x + dx} y={y + dy} className="psd-tf-svg-mu" fill={color}>
        μ
        <tspan dy={4} className="psd-tf-svg-sub">
          {sub}
        </tspan>
      </text>
    </g>
  )
}

function Axes() {
  return (
    <g className="psd-tf-axes">
      <line x1={0} x2={W} y1={H / 2} y2={H / 2} />
      <line x1={W / 2} x2={W / 2} y1={0} y2={H} />
    </g>
  )
}

/* ---------------------------------------------------------------- 1. full rotation */

const T1 = 7.4

function RotationPanel({ t, reduced }: { t: number; reduced: boolean }) {
  const u = reduced ? 6 : t % T1
  const eC = seg(u, 0.7, 1.6)
  const eR = seg(u, 1.8, 2.8)
  const eS = seg(u, 3.0, 3.7)
  const eT = seg(u, 3.9, 4.9)
  const landed = u >= 4.9
  const fade = u > 6.8 ? 1 - clamp((u - 6.8) / 0.6) : 1
  const phase = u < 0.7 ? "" : u < 1.75 ? "center" : u < 2.95 ? "rotate" : u < 3.85 ? "scale" : u < 6.8 ? "shift" : ""
  const sc = 1 + (SCALE - 1) * eS
  const pts = LOCAL.map((p) => {
    const c: V = [p[0] + MU0[0] * (1 - eC), p[1] + MU0[1] * (1 - eC)]
    const q = rot(c, THETA * eR)
    return [MU1[0] * eT + sc * q[0], MU1[1] * eT + sc * q[1]] as V
  })
  const on = (k: string) => (phase === k ? "is-on" : undefined)
  return (
    <Panel
      label="Full rotation"
      formula={
        <>
          ĥ = <span className={on("shift")}>
            μ<sub>ICL</sub> +
          </span>{" "}
          <span className={on("scale")}>s ·</span> <span className={on("center")}>(h − μ<sub>0</sub>)</span>{" "}
          <span className={on("rotate")}>
            R<sup>⊤</sup>
          </span>
        </>
      }
      note={
        phase === "center"
          ? "Center the 0-shot cloud."
          : phase === "rotate"
            ? "Rotate it rigidly with R."
            : phase === "scale"
              ? "Match the spread with one scale s."
              : phase === "shift"
                ? "Move it onto the 3-shot mean: each state lands on its partner."
                : "Grey: 0-shot states. Rings: their 3-shot partners."
      }
    >
      <Axes />
      <Rings />
      <Center at={MU0} sub="0" color="#7a746c" dx={-6} dy={-34} opacity={1 - eC} />
      <Center at={MU1} sub="ICL" color={OCHRE} dx={26} dy={30} />
      <g opacity={fade}>
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={sx(p[0])}
            cy={sy(p[1])}
            r={3.8}
            className={landed ? "psd-tf-dot is-rot" : "psd-tf-dot"}
          />
        ))}
      </g>
    </Panel>
  )
}

/* ---------------------------------------------------------------- 2. mean shift */

const T2 = 6.6

function MeanShiftPanel({ t, reduced }: { t: number; reduced: boolean }) {
  const u = reduced ? 5 : t % T2
  const e = seg(u, 0.7, 2.1)
  const lines = clamp((u - 2.3) / 0.5)
  const fade = u > 5.9 ? 1 - clamp((u - 5.9) / 0.6) : 1
  const d: V = [MU1[0] - MU0[0], MU1[1] - MU0[1]]
  const pts = LOCAL.map((p) => [MU0[0] + p[0] + d[0] * e, MU0[1] + p[1] + d[1] * e] as V)
  const arrowEnd: V = [MU0[0] + d[0] * e, MU0[1] + d[1] * e]
  return (
    <Panel
      label="Mean shift"
      formula={
        <>
          ĥ = h <span className={u >= 0.7 && u < 5.9 ? "is-on" : undefined}>
            + μ<sub>ICL</sub> − μ<sub>0</sub>
          </span>
        </>
      }
      note={
        u < 0.7
          ? "Same 0-shot cloud, same 3-shot rings."
          : u < 2.3
            ? "Slide every state by the same vector."
            : "The centers match, but each state misses its partner."
      }
    >
      <defs>
        <marker id="psd-tf-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={SLATE} />
        </marker>
      </defs>
      <Axes />
      <Rings />
      <Center at={MU1} sub="ICL" color={OCHRE} dx={26} dy={30} />
      <g opacity={fade}>
        {e > 0.02 ? (
          <line
            x1={sx(MU0[0])}
            y1={sy(MU0[1])}
            x2={sx(arrowEnd[0])}
            y2={sy(arrowEnd[1])}
            stroke={SLATE}
            strokeWidth={1.4}
            strokeDasharray="4 3"
            markerEnd="url(#psd-tf-arrow)"
          />
        ) : null}
        {pts.map((p, i) => (
          <line
            key={`l${i}`}
            x1={sx(p[0])}
            y1={sy(p[1])}
            x2={sx(TARGET[i][0])}
            y2={sy(TARGET[i][1])}
            stroke={SLATE}
            strokeWidth={0.9}
            opacity={lines * 0.55}
          />
        ))}
        {pts.map((p, i) => (
          <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={3.8} className={e > 0.98 ? "psd-tf-dot is-ms" : "psd-tf-dot"} />
        ))}
      </g>
    </Panel>
  )
}

/* ---------------------------------------------------------------- 3. rank-k */

const DIM = 12
const KS = [0, 2, 4, 8, 12]
const T3 = KS.length * 1.5

function orthogonal(k: number, seed: number): number[][] {
  // Gram-Schmidt on a deterministic random k x k matrix
  const Q: number[][] = []
  for (let i = 0; i < k; i++) {
    let v = Array.from({ length: k }, (_, j) => rand(seed + i * 31 + j * 7) - 0.5)
    for (const q of Q) {
      const dot = v.reduce((s, x, j) => s + x * q[j], 0)
      v = v.map((x, j) => x - dot * q[j])
    }
    const n = Math.hypot(...v) || 1
    Q.push(v.map((x) => r3(x / n)))
  }
  return Q
}
const QS = Object.fromEntries(KS.map((k) => [k, orthogonal(k, 400 + k)])) as Record<number, number[][]>

function RankPanel({ t, reduced }: { t: number; reduced: boolean }) {
  const idx = reduced ? 2 : Math.min(Math.floor((t % T3) / 1.5), KS.length - 1)
  const k = KS[idx]
  const Q = QS[k]
  const cell = 14
  const x0 = 118
  const y0 = (H - DIM * cell) / 2
  return (
    <Panel
      label="Rank-k rotation"
      formula={
        <>
          rotate the top <em>k</em> shared directions, identity elsewhere
        </>
      }
      note={
        k === 0
          ? "k = 0: no rotation at all, just the mean shift."
          : k === DIM
            ? "k = d: the full rotation."
            : `k = ${k}: only a ${k} × ${k} block rotates.`
      }
    >
      {Array.from({ length: DIM }, (_, i) =>
        Array.from({ length: DIM }, (_, j) => {
          let fill = "#f4f4f3"
          let op = 1
          if (i < k && j < k) {
            const v = Q[i][j]
            fill = v >= 0 ? RED : SLATE
            op = r3(0.18 + 0.82 * Math.min(Math.abs(v) * 1.6, 1))
          } else if (i === j) {
            fill = "#4d4d4d"
          }
          return (
            <rect
              key={`${i}-${j}`}
              x={x0 + j * cell}
              y={y0 + i * cell}
              width={cell - 1.5}
              height={cell - 1.5}
              rx={1.5}
              fill={fill}
              fillOpacity={op}
              className="psd-tf-cell"
            />
          )
        }),
      )}
      {k > 0 ? (
        <rect
          x={x0 - 2}
          y={y0 - 2}
          width={k * cell + 2.5}
          height={k * cell + 2.5}
          rx={3}
          fill="none"
          stroke={RED}
          strokeWidth={1.5}
          className="psd-tf-block"
        />
      ) : null}
      <text x={x0 + DIM * cell + 24} y={H / 2 - 4} className="psd-tf-svg-k">
        k = {k === DIM ? "d" : k}
      </text>
      <text x={x0 + DIM * cell + 26} y={H / 2 + 20} className="psd-tf-svg-label" fill="#8c8c8c">
        {k === 0 ? "identity" : k === DIM ? "dense rotation" : "block + identity"}
      </text>
    </Panel>
  )
}

/* ---------------------------------------------------------------- 4. block freezing */

const FREEZE = [
  { key: "none", label: "Nothing frozen", kept: 100 },
  { key: "attn", label: "Attention frozen", kept: Math.round(100 - D.mlp.allAttn) },
  { key: "mlp", label: "MLPs frozen", kept: Math.round(100 - D.mlp.allMlp) },
] as const
const T4 = FREEZE.length * 2.6

function FreezePanel({ t, reduced }: { t: number; reduced: boolean }) {
  const u = reduced ? 2.6 * 2 + 2 : t % T4
  const st = FREEZE[Math.min(Math.floor(u / 2.6), FREEZE.length - 1)]
  const frac = (u % 2.6) / 2.2
  const xStart = 64
  const xEnd = 404
  const layers = D.mlp.layers
  const step = (xEnd - xStart - 40) / (layers.length - 1)
  const lx = (i: number) => xStart + 34 + i * step
  const pulseX = xStart + (xEnd - xStart) * clamp(frac)
  const yLine = 108
  return (
    <Panel
      label="Downstream block freezing"
      formula={
        <span className="psd-tf-kept">
          <span>{st.label}</span>
          <span className="psd-tf-kept-bar">
            <span style={{ width: `${st.kept}%` }} />
          </span>
          <strong>{st.kept}%</strong> of the gain kept
        </span>
      }
      note="Frozen blocks replay their cached 0-shot output; the patch at L18 is unchanged."
    >
      <defs>
        <pattern id="psd-tf-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#ebe8e3" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#bdb7ae" strokeWidth="1.6" />
        </pattern>
      </defs>
      <line x1={xStart} x2={xEnd} y1={yLine} y2={yLine} stroke="#cfcfcf" strokeWidth={2} />
      <circle cx={xStart} cy={yLine} r={6} fill={RED} />
      <text x={xStart} y={yLine + 24} textAnchor="middle" className="psd-tf-svg-label" fill={RED}>
        L18
      </text>
      {layers.map((l, i) => {
        const x = lx(i)
        const lit = Math.abs(pulseX - x) < 12
        const attnFrozen = st.key === "attn"
        const mlpFrozen = st.key === "mlp"
        return (
          <g key={l}>
            <line x1={x} x2={x} y1={yLine - 16} y2={yLine + 16} stroke="#cfcfcf" strokeWidth={1} />
            <rect
              x={x - 9}
              y={yLine - 40}
              width={18}
              height={22}
              rx={3}
              fill={attnFrozen ? "url(#psd-tf-hatch)" : lit ? "#fbeeee" : "#fff"}
              stroke={attnFrozen ? "#bdb7ae" : "#8c8c8c"}
              strokeWidth={1.2}
            />
            <rect
              x={x - 9}
              y={yLine + 18}
              width={18}
              height={22}
              rx={3}
              fill={mlpFrozen ? "url(#psd-tf-hatch)" : lit ? "#f6d6d3" : "#fff"}
              stroke={mlpFrozen ? "#bdb7ae" : lit ? RED : "#4d4d4d"}
              strokeWidth={1.2}
            />
          </g>
        )
      })}
      <text x={lx(0)} y={yLine + 58} textAnchor="middle" className="psd-tf-svg-label" fill="#8c8c8c">
        L{layers[0]}
      </text>
      <text x={lx(layers.length - 1)} y={yLine + 58} textAnchor="middle" className="psd-tf-svg-label" fill="#8c8c8c">
        L{layers[layers.length - 1]}
      </text>
      <text x={xEnd + 6} y={yLine - 25} className="psd-tf-svg-label" fill="#8c8c8c">
        attn
      </text>
      <text x={xEnd + 6} y={yLine + 33} className="psd-tf-svg-label" fill="#8c8c8c">
        MLP
      </text>
      {!reduced && frac <= 1 ? (
        <circle cx={pulseX} cy={yLine} r={4} fill={RED} opacity={st.key === "mlp" && pulseX > lx(0) ? 0.35 : 0.9} />
      ) : null}
    </Panel>
  )
}

/* ---------------------------------------------------------------- frame */

function Panel({
  label,
  formula,
  note,
  children,
}: {
  label: string
  formula: React.ReactNode
  note: string
  children: React.ReactNode
}) {
  return (
    <div className="psd-tf-panel">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
        {children}
      </svg>
      <div className="psd-tf-formula">
        <span>{formula}</span>
      </div>
      <p className="psd-tf-note">{note}</p>
    </div>
  )
}

const METHODS = [
  { label: "Full rotation", Panel: RotationPanel },
  { label: "Mean shift", Panel: MeanShiftPanel },
  { label: "Rank-k", Panel: RankPanel },
  { label: "Block freezing", Panel: FreezePanel },
]

export function TransformsFigure() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, reduced } = useClock(ref)
  const [active, setActive] = useState(0)
  const [start, setStart] = useState(0)
  const Active = METHODS[active].Panel
  return (
    <PsdFigure>
      <div ref={ref} className="psd-tf">
        <div className="psd-cloud-states psd-tf-tabs" role="tablist" aria-label="Intervention">
          {METHODS.map((m, i) => (
            <button
              key={m.label}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={active === i ? "is-active" : undefined}
              onClick={() => {
                setActive(i)
                setStart(t)
              }}
            >
              <span className="psd-tf-tab-num">{i + 1}</span>
              {m.label === "Rank-k" ? (
                <>
                  Rank-<em>k</em>
                </>
              ) : (
                m.label
              )}
            </button>
          ))}
        </div>
        <Active key={active} t={Math.max(0, t - start)} reduced={reduced} />
      </div>
    </PsdFigure>
  )
}
