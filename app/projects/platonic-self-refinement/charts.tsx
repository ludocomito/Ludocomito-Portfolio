"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { psdData as D } from "./data"

/*
 * Palette matched to the site: neutral inks, the site's red (#b91c1c) for the method,
 * warm neutrals for baselines, ochre for the 3-shot ICL reference, slate blue for mean shift.
 */
const C = {
  ink: "#1c1c1c",
  ink2: "#555555",
  ink3: "#8c8c8c",
  rule: "#cfcfcf",
  grid: "#eeeeee",
  zs: "#cdc8c1",
  zsInk: "#7a746c",
  rot: "#b91c1c",
  rotSoft: "#fbeeee",
  icl: "#c4924a",
  iclInk: "#8f6526",
  iclWash: "#f8efe2",
  ms: "#4f7394",
  msInk: "#3b5a76",
  slate: "#4d4d4d",
}

/* Chart text sizes in real pixels (charts are drawn at the column's actual width). */
const T = { tick: 13, label: 15, value: 14, note: 13 }
const T_NARROW = { tick: 11.5, label: 12.5, value: 12, note: 11.5 }
const NARROW = 480
const sizes = (w: number) => (w < NARROW ? T_NARROW : T)

type Kind = "zs" | "rot" | "icl" | "ms" | "slate"
const FILL: Record<Kind, string> = { zs: C.zs, rot: C.rot, icl: C.iclWash, ms: C.ms, slate: C.slate }
const INK: Record<Kind, string> = { zs: C.zsInk, rot: C.rot, icl: C.iclInk, ms: C.msInk, slate: C.ink2 }

const pct = (v: number) => `${v.toFixed(1)}%`
const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0)

/* ------------------------------------------------------------------ frame */

type LegendItem = { kind: Kind | "line:rot" | "dash:rot" | "line:ms" | "dot:zs" | "dot:rot" | "dot:ms"; label: string }

function Swatch({ kind }: { kind: LegendItem["kind"] }) {
  if (kind.startsWith("line:") || kind.startsWith("dash:")) {
    const k = kind.split(":")[1] as Kind
    return (
      <svg width="22" height="10" aria-hidden="true">
        <line
          x1="1"
          x2="21"
          y1="5"
          y2="5"
          stroke={INK[k]}
          strokeWidth="2"
          strokeDasharray={kind.startsWith("dash:") ? "4 3" : undefined}
        />
      </svg>
    )
  }
  if (kind.startsWith("dot:")) {
    const k = kind.split(":")[1] as Kind
    return <span className="psd-swatch psd-swatch-dot" style={{ background: FILL[k] }} />
  }
  const k = kind as Kind
  return (
    <span
      className="psd-swatch"
      style={{ background: FILL[k], boxShadow: k === "icl" ? `inset 0 0 0 1.5px ${C.icl}` : undefined }}
    />
  )
}

export function PsdFigure({
  headline,
  legend,
  caption,
  children,
}: {
  headline?: string
  legend?: LegendItem[]
  caption?: string
  children: ReactNode
}) {
  return (
    <figure className="psd-figure l-text">
      {headline ? <p className="psd-headline">{headline}</p> : null}
      {legend ? (
        <div className="psd-legend">
          {legend.map((l) => (
            <span key={l.label}>
              <Swatch kind={l.kind} />
              {l.label}
            </span>
          ))}
        </div>
      ) : null}
      <div className="psd-body">{children}</div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver((entries) => setWidth(Math.floor(entries[0].contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/**
 * Draws the chart at the column's real pixel width, so chart text keeps a fixed size next to
 * the prose instead of zooming with the column. Narrower than `minWidth`, it scrolls sideways.
 */
function Svg({
  h,
  label,
  minWidth = 440,
  children,
}: {
  h: number
  label: string
  minWidth?: number
  children: (w: number) => ReactNode
}) {
  const [ref, measured] = useWidth()
  const w = Math.max(measured ?? 680, minWidth)
  return (
    <div ref={ref} className="psd-scroll">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={label}
        className="psd-svg"
        style={measured === null ? undefined : { width: w, height: h }}
      >
        {children(w)}
      </svg>
    </div>
  )
}

/** A bar with rounded far end. Works for vertical (grows up from base) and horizontal (grows right/left). */
function Bar({
  x,
  y,
  w,
  h,
  kind,
  dir = "up",
  title,
}: {
  x: number
  y: number
  w: number
  h: number
  kind: Kind
  dir?: "up" | "down" | "right" | "left"
  title?: string
}) {
  const r = Math.min(3, Math.abs(dir === "up" || dir === "down" ? h : w) / 2, (dir === "up" || dir === "down" ? w : h) / 2)
  let d: string
  if (dir === "up") d = `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`
  else if (dir === "down") d = `M${x},${y} V${y + h - r} Q${x},${y + h} ${x + r},${y + h} H${x + w - r} Q${x + w},${y + h} ${x + w},${y + h - r} V${y} Z`
  else if (dir === "right") d = `M${x},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x} Z`
  else d = `M${x + w},${y} H${x + r} Q${x},${y} ${x},${y + r} V${y + h - r} Q${x},${y + h} ${x + r},${y + h} H${x + w} Z`
  return (
    <path
      d={d}
      fill={FILL[kind]}
      stroke={kind === "icl" ? C.icl : "none"}
      strokeWidth={kind === "icl" ? 1.5 : 0}
      className="psd-mark"
    >
      {title ? <title>{title}</title> : null}
    </path>
  )
}

/** Push label y positions apart so they keep at least `gap` between them. */
function spread<T extends { y: number }>(items: T[], gap: number): (T & { ly: number })[] {
  const s = [...items].sort((a, b) => a.y - b.y).map((it) => ({ ...it, ly: it.y }))
  for (let i = 1; i < s.length; i++) if (s[i].ly - s[i - 1].ly < gap) s[i].ly = s[i - 1].ly + gap
  const mean = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length
  const shift = mean(s.map((v) => v.y)) - mean(s.map((v) => v.ly))
  // re-centre, then re-enforce ordering
  s.forEach((v) => (v.ly += shift))
  for (let i = 1; i < s.length; i++) if (s[i].ly - s[i - 1].ly < gap) s[i].ly = s[i - 1].ly + gap
  return s
}

/* ------------------------------------------------------------------ grouped bars */

type Group = { label: string; lines: { text: string; color?: string; weight?: number }[] }

function GroupedBars({
  groups,
  series,
  yMax,
  plotH = 220,
  minWidth = 300,
  label,
}: {
  groups: Group[]
  series: { kind: Kind; name: string; values: number[] }[]
  yMax: number
  plotH?: number
  minWidth?: number
  label: string
}) {
  const top = 26
  const base = top + plotH
  const nLines = Math.max(...groups.map((g) => g.lines.length))
  const h = base + 32 + nLines * 19
  const y = lin(0, yMax, base, top)
  return (
    <Svg h={h} label={label} minWidth={minWidth}>
      {(w) => {
        const T = sizes(w)
        const padX = 4
        const gw = (w - 2 * padX) / groups.length
        const gap = 5
        const bw = Math.min(56, (gw * 0.78 - gap * (series.length - 1)) / series.length)
        const inner = series.length * bw + (series.length - 1) * gap
        return (
          <>
            {groups.map((g, i) => {
              const x0 = padX + i * gw + (gw - inner) / 2
              const cx = padX + i * gw + gw / 2
              return (
                <g key={g.label + i}>
                  {series.map((s, j) => {
                    const v = s.values[i]
                    const x = x0 + j * (bw + gap)
                    return (
                      <g key={s.name}>
                        <Bar x={x} y={y(v)} w={bw} h={base - y(v)} kind={s.kind} title={`${g.label} · ${s.name}: ${pct(v)}`} />
                        <text
                          x={x + bw / 2}
                          y={y(v) - 7}
                          textAnchor="middle"
                          fill={INK[s.kind]}
                          fontSize={bw < 40 && w >= NARROW ? T.note : T.value}
                          fontWeight={s.kind === "rot" ? 650 : 500}
                        >
                          {w < NARROW ? v.toFixed(1) : pct(v)}
                        </text>
                      </g>
                    )
                  })}
                  <text
                    x={cx}
                    y={base + 24}
                    textAnchor="middle"
                    fill={C.ink}
                    fontSize={w < NARROW ? T.note : T.label}
                    fontWeight={600}
                  >
                    {g.label}
                  </text>
                  {g.lines.map((ln, k) => (
                    <text
                      key={k}
                      x={cx}
                      y={base + 43 + k * 19}
                      textAnchor="middle"
                      fill={ln.color ?? C.ink3}
                      fontSize={T.note}
                      fontWeight={ln.weight ?? 400}
                    >
                      {ln.text}
                    </text>
                  ))}
                </g>
              )
            })}
            <line x1={padX} x2={w - padX} y1={base} y2={base} stroke={C.rule} strokeWidth={1} />
          </>
        )
      }}
    </Svg>
  )
}

/* ------------------------------------------------------------------ figure 1 */

export function OverallImprovement() {
  const rows = [
    ...D.models.slice(0, 3).map((m) => ({ name: m.name, sub: `L${m.layer}`, a: m.zeroShot, b: m.rotation })),
    { name: "Qwen-Instruct", sub: "raw prompt · L18", a: D.models[3].zeroShot, b: D.models[3].rotation },
    { name: "Qwen-Instruct", sub: "chat template · L18", a: D.chat.zeroShot, b: D.chat.rotation },
  ]
  return (
    <PsdFigure
      headline="Rotation lifts 0-shot recall on every model tested."
      legend={[
        { kind: "zs", label: "0-shot" },
        { kind: "rot", label: "Rotation (ours)" },
      ]}
      caption="0-shot factual recall before and after patching one orthogonal rotation at a single layer, evaluated on strictly unseen relations and unseen subjects (CounterFact, 2,000 test prompts). Under each pair: the absolute and relative gain."
    >
      <GroupedBars
        plotH={210}
        yMax={48}
        minWidth={460}
        label="0-shot accuracy before and after the rotation for every model"
        groups={rows.map((r) => ({
          label: r.name,
          lines: [
            { text: r.sub },
            { text: `+${(r.b - r.a).toFixed(1)} pts  ×${(r.b / r.a).toFixed(1)}`, color: C.rot, weight: 600 },
          ],
        }))}
        series={[
          { kind: "zs", name: "0-shot", values: rows.map((r) => r.a) },
          { kind: "rot", name: "Rotation", values: rows.map((r) => r.b) },
        ]}
      />
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ figure 2 */

export function AccuracyByFamily() {
  return (
    <PsdFigure
      headline="The rotation recovers most of the in-context gain, without the context."
      legend={[
        { kind: "zs", label: "0-shot" },
        { kind: "rot", label: "Rotation (ours)" },
        { kind: "icl", label: "3-shot ICL" },
      ]}
      caption="Unseen-relation accuracy at one mid-to-late layer (L18 for Qwen and Falcon, L17 for OLMo) comparing 0-shot, the orthogonal rotation, and 3-shot ICL."
    >
      <GroupedBars
        yMax={53}
        label="Unseen-relation accuracy at the patch layer for four 7B models"
        groups={D.models.map((m) => ({ label: m.name, lines: [{ text: `L${m.layer} of ${m.nLayers}` }] }))}
        series={[
          { kind: "zs", name: "0-shot", values: D.models.map((m) => m.zeroShot) },
          { kind: "rot", name: "Rotation", values: D.models.map((m) => m.rotation) },
          { kind: "icl", name: "3-shot ICL", values: D.models.map((m) => m.icl) },
        ]}
      />
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ dumbbells (figures 3, 9) */

function Dumbbell({
  rows,
  domain,
  ticks,
  fmtTick,
  fmtValue,
  aKind,
  bKind,
  arrow,
  refLine,
  label,
}: {
  rows: { label: string; a: number; b: number }[]
  domain: [number, number]
  ticks: number[]
  fmtTick: (v: number) => string
  fmtValue: (v: number) => string
  aKind: Kind
  bKind: Kind
  arrow?: boolean
  refLine?: { value: number; label: string }
  label: string
}) {
  const right = refLine ? 72 : 44
  const top = 14
  const rowH = 48
  const bottom = top + rows.length * rowH
  const h = bottom + (refLine ? 46 : 28)
  return (
    <Svg h={h} label={label} minWidth={300}>
      {(w) => {
        const T = sizes(w)
        const narrow = w < NARROW
        const left = narrow ? 34 : 140
        const x = lin(domain[0], domain[1], left, w - right)
        return (
          <>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={x(t)} x2={x(t)} y1={top - 4} y2={bottom} stroke={C.grid} />
                <text x={x(t)} y={bottom + 20} textAnchor="middle" fill={C.ink3} fontSize={T.tick}>
                  {fmtTick(t)}
                </text>
              </g>
            ))}
            {refLine ? (
              <g>
                <line x1={x(refLine.value)} x2={x(refLine.value)} y1={top - 4} y2={bottom} stroke={C.icl} strokeWidth={1.5} />
                <text
                  x={narrow ? x(refLine.value) + 6 : x(refLine.value)}
                  y={narrow ? bottom + 38 : bottom + 20}
                  textAnchor={narrow ? "end" : "middle"}
                  fill={C.iclInk}
                  fontSize={T.tick}
                  fontWeight={600}
                >
                  {refLine.label}
                </text>
              </g>
            ) : null}
            {rows.map((r, i) => {
              const cy = top + i * rowH + rowH / 2 + (narrow ? 8 : 0)
              const xa = x(r.a)
              const xb = x(r.b)
              return (
                <g key={r.label}>
                  <text
                    x={narrow ? 0 : left - 16}
                    y={narrow ? cy - 14 : cy + 5}
                    textAnchor={narrow ? "start" : "end"}
                    fill={C.ink}
                    fontSize={T.label}
                    fontWeight={600}
                  >
                    {r.label}
                  </text>
                  {arrow ? (
                    <g>
                      <line x1={xa + 8} x2={xb - 13} y1={cy} y2={cy} stroke={C.rot} strokeWidth={2} />
                      <path d={`M${xb - 8},${cy} l-8,-4.5 v9 Z`} fill={C.rot} />
                    </g>
                  ) : (
                    <line x1={xa} x2={xb} y1={cy} y2={cy} stroke="#e6e2dc" strokeWidth={5} strokeLinecap="round" />
                  )}
                  <circle cx={xa} cy={cy} r={6.5} fill={FILL[aKind]} stroke="#fff" strokeWidth={1.5}>
                    <title>{`${r.label}: ${fmtValue(r.a)}`}</title>
                  </circle>
                  <circle cx={xb} cy={cy} r={7} fill={FILL[bKind]} stroke="#fff" strokeWidth={1.5}>
                    <title>{`${r.label}: ${fmtValue(r.b)}`}</title>
                  </circle>
                  <text x={xa - 13} y={cy + 5} textAnchor="end" fill={INK[aKind]} fontSize={T.value} fontWeight={500}>
                    {fmtValue(r.a)}
                  </text>
                  <text x={xb + 13} y={cy + 5} textAnchor="start" fill={INK[bKind]} fontSize={T.value} fontWeight={650}>
                    {fmtValue(r.b)}
                  </text>
                </g>
              )
            })}
          </>
        )
      }}
    </Svg>
  )
}

export function IclGapClosed() {
  const rows = D.models.map((m) => {
    const g = m.icl - m.zeroShot
    return { label: m.name, a: ((m.meanShift - m.zeroShot) / g) * 100, b: ((m.rotation - m.zeroShot) / g) * 100 }
  })
  const lo = Math.min(...rows.map((r) => r.b)).toFixed(0)
  const hi = Math.max(...rows.map((r) => r.b)).toFixed(0)
  return (
    <PsdFigure
      headline={`Rotation closes ${lo}–${hi}% of the gap to ICL, about twice a mean shift.`}
      legend={[
        { kind: "dot:ms", label: "Mean shift (translation only)" },
        { kind: "dot:rot", label: "Rotation (ours)" },
      ]}
      caption="Share of the 0-shot → 3-shot ICL gain recovered by a translation-only mean shift (blue) versus the full orthogonal rotation (red), on unseen relations: (method − 0-shot) / (ICL − 0-shot)."
    >
      <Dumbbell
        label="Share of the 0-shot to ICL gain recovered by mean shift and by rotation"
        rows={rows}
        domain={[0, 104]}
        ticks={[0, 25, 50, 75]}
        fmtTick={(v) => `${v}%`}
        fmtValue={(v) => `${v.toFixed(0)}%`}
        aKind="ms"
        bKind="rot"
        refLine={{ value: 100, label: "3-shot ICL = 100%" }}
      />
    </PsdFigure>
  )
}

export function ReadoutAlignment() {
  const sign = (v: number) => (v < 0 ? `−${Math.abs(v).toFixed(2)}` : `+${v.toFixed(2)}`)
  return (
    <PsdFigure
      headline="Rotated, the base model reads out more like its instruct twin."
      legend={[
        { kind: "dot:zs", label: "Base model as is" },
        { kind: "dot:rot", label: "Base model after its own rotation" },
      ]}
      caption={`Similarity between Qwen and Qwen-Instruct at the readout layer (~88% depth) before and after rotating only the base model at L18; higher means more alike. Base–base control pairs move by ${sign(D.readout.controlMin)} to ${sign(D.readout.controlMax)}.`}
    >
      <Dumbbell
        label="Base vs. Instruct similarity at the readout layer before and after rotation"
        rows={D.readout.metrics.map((m) => ({ label: m.label, a: m.before, b: m.after }))}
        domain={[0.3, 0.95]}
        ticks={[0.4, 0.5, 0.6, 0.7, 0.8, 0.9]}
        fmtTick={(v) => v.toFixed(1)}
        fmtValue={(v) => v.toFixed(2)}
        aKind="zs"
        bKind="rot"
        arrow
      />
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ figure 4: examples */

function Completion({ text, target }: { text: string; target: string }) {
  const hit = text.startsWith(target)
  return (
    <span className={`psd-ex-text ${hit ? "psd-ex-hit" : "psd-ex-miss"}`}>
      <span className="psd-ex-mark" aria-label={hit ? "correct" : "wrong"}>
        {hit ? "✓" : "✗"}
      </span>
      {hit ? (
        <span>
          <strong>{target}</strong>
          {text.slice(target.length)} …
        </span>
      ) : (
        <span>{text} …</span>
      )}
    </span>
  )
}

export function Examples() {
  return (
    <PsdFigure
      headline=""
      caption="Greedy continuations on Qwen at L18 (unseen relations) before and after rotation. ✓ marks a continuation that starts with the target; ✗ marks a miss."
    >
      <div className="psd-examples">
        {D.examples.groups.map((g) => (
          <section key={g.key} className="psd-ex-group">
            <p className="psd-ex-title">{g.title}</p>
            {g.rows.map((r) => (
              <div key={r.prompt} className="psd-ex">
                <div className="psd-ex-prompt">
                  <span>{r.prompt}</span>
                  <span className="psd-ex-target">
                    target <strong>{r.target}</strong>
                  </span>
                </div>
                <div className="psd-ex-runs">
                  <div className="psd-ex-line">
                    <span className="psd-ex-label">0-shot</span>
                    <Completion text={r.before} target={r.target} />
                  </div>
                  <div className="psd-ex-line">
                    <span className="psd-ex-label">rotated</span>
                    <Completion text={r.after} target={r.target} />
                  </div>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ figure 5 */

export function RescuedVsCorrupted() {
  const left = 124
  const right = 84
  const top = 10
  const rowH = 46
  const bh = 22
  const bottom = top + D.models.length * rowH
  const h = bottom + 46
  const ratios = D.models.map((m) => m.rescued / m.corrupted)
  return (
    <PsdFigure
      headline={`For every fact it corrupts, the rotation rescues ${Math.min(...ratios).toFixed(0)} to ${Math.max(...ratios).toFixed(0)}.`}
      legend={[
        { kind: "rot", label: "Rescued (wrong → right)" },
        { kind: "slate", label: "Corrupted (right → wrong)" },
      ]}
      caption="Facts rescued (miss → right) versus corrupted (right → wrong) out of 2,000 test prompts (L18 for Qwen and Falcon, L17 for OLMo), unseen relations."
    >
      <Svg h={h} label="Facts rescued versus corrupted per model" minWidth={420}>
        {(w) => {
          const T = sizes(w)
          const x = lin(-75, 470, left, w - right)
          const ratioX = w - 4
          return (
            <>
              {[-50, 0, 100, 200, 300, 400].map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={top} y2={bottom} stroke={C.grid} />
                  <text x={x(t)} y={bottom + 20} textAnchor="middle" fill={C.ink3} fontSize={T.tick}>
                    {Math.abs(t)}
                  </text>
                </g>
              ))}
              <text x={ratioX} y={top + 2} textAnchor="end" fill={C.ink3} fontSize={T.note}>
                ratio
              </text>
              {D.models.map((m, i) => {
                const cy = top + i * rowH + rowH / 2
                return (
                  <g key={m.key}>
                    <text x={left - 16} y={cy + 5} textAnchor="end" fill={C.ink} fontSize={T.label} fontWeight={600}>
                      {m.name}
                    </text>
                    <Bar x={x(0)} y={cy - bh / 2} w={x(m.rescued) - x(0)} h={bh} kind="rot" dir="right" title={`${m.name}: ${m.rescued} rescued`} />
                    <Bar x={x(-m.corrupted)} y={cy - bh / 2} w={x(0) - x(-m.corrupted)} h={bh} kind="slate" dir="left" title={`${m.name}: ${m.corrupted} corrupted`} />
                    <text x={x(m.rescued) + 8} y={cy + 5} fill={C.rot} fontSize={T.value} fontWeight={650}>
                      +{m.rescued}
                    </text>
                    <text x={x(-m.corrupted) - 8} y={cy + 5} textAnchor="end" fill={C.ink2} fontSize={T.value} fontWeight={500}>
                      −{m.corrupted}
                    </text>
                    <text x={ratioX} y={cy + 5} textAnchor="end" fill={C.ink} fontSize={T.label} fontWeight={650}>
                      {ratios[i].toFixed(0)} : 1
                    </text>
                  </g>
                )
              })}
              <line x1={x(0)} x2={x(0)} y1={top} y2={bottom} stroke={C.ink} strokeWidth={1} />
              <text x={x(0) - 10} y={bottom + 40} textAnchor="end" fill={C.ink2} fontSize={T.note}>
                ← corrupted
              </text>
              <text x={x(0) + 10} y={bottom + 40} fill={C.ink2} fontSize={T.note}>
                rescued →
              </text>
            </>
          )
        }}
      </Svg>
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ line charts (figures 6, 7, 10) */

type LineStyle = "rot" | "rotDash" | "ms" | "gray"
type Series = { name: string; xs: number[]; ys: number[]; style: LineStyle; strong?: boolean; endLabel?: boolean }

const LINE: Record<LineStyle, { stroke: string; width: number; dash?: string; dot: string; hollow?: boolean }> = {
  rot: { stroke: C.rot, width: 2.4, dot: C.rot },
  rotDash: { stroke: C.rot, width: 1.8, dash: "6 4", dot: C.rot, hollow: true },
  ms: { stroke: C.ms, width: 2, dot: C.ms },
  gray: { stroke: C.zs, width: 1.7, dot: C.zs },
}

function LineChart({
  series,
  xTicks,
  xDomain,
  yDomain,
  yTicks,
  yTitle,
  xTitle,
  refs = [],
  band,
  fmtY = (v) => `${v}`,
  label,
  annotation,
}: {
  series: Series[]
  xTicks: { x: number; label: string }[]
  xDomain: [number, number]
  yDomain: [number, number]
  yTicks: number[]
  yTitle: string
  xTitle: string
  refs?: { y: number; label: string; color: string; ink: string }[]
  band?: { x: number; half: number; label: string }
  fmtY?: (v: number) => string
  label: string
  annotation?: (x: (v: number) => number, y: (v: number) => number) => ReactNode
}) {
  const left = 70
  const right = 172
  const top = 28
  const plotH = 240
  const bottom = top + plotH
  const h = bottom + 54
  const y = lin(yDomain[0], yDomain[1], bottom, top)

  return (
    <Svg h={h} label={label} minWidth={480}>
      {(w) => {
        const T = sizes(w)
        const x = lin(xDomain[0], xDomain[1], left, w - right)
        const endX = w - right + 12
        const labels = spread(
          [
            ...refs.map((r) => ({ y: y(r.y), text: r.label, color: r.ink, weight: 550, from: null as null | number })),
            ...series.filter((s) => s.endLabel !== false).map((s) => ({
              y: y(s.ys[s.ys.length - 1]),
              text: s.name,
              color: s.strong ? C.ink : C.ink2,
              weight: s.strong ? 650 : 450,
              from: x(s.xs[s.xs.length - 1]),
            })),
          ],
          18,
        )
        return (
          <>
            {band ? (
              <g>
                <rect
                  x={x(band.x - band.half)}
                  y={top}
                  width={x(band.x + band.half) - x(band.x - band.half)}
                  height={plotH}
                  fill={C.rotSoft}
                />
                <text x={x(band.x)} y={top - 9} textAnchor="middle" fill={C.rot} fontSize={T.note} fontWeight={600}>
                  {band.label}
                </text>
              </g>
            ) : null}
            {yTicks.map((t) => (
              <g key={t}>
                <line x1={left} x2={w - right} y1={y(t)} y2={y(t)} stroke={C.grid} />
                <text x={left - 10} y={y(t) + 4.5} textAnchor="end" fill={C.ink3} fontSize={T.tick}>
                  {fmtY(t)}
                </text>
              </g>
            ))}
            <text
              transform={`translate(14 ${(top + bottom) / 2}) rotate(-90)`}
              textAnchor="middle"
              fill={C.ink3}
              fontSize={T.tick}
            >
              {yTitle}
            </text>
            {xTicks.map((t) => (
              <text key={t.label} x={x(t.x)} y={bottom + 22} textAnchor="middle" fill={C.ink2} fontSize={T.tick}>
                {t.label}
              </text>
            ))}
            <text x={(left + w - right) / 2} y={bottom + 46} textAnchor="middle" fill={C.ink3} fontSize={T.tick}>
              {xTitle}
            </text>
            {refs.map((r) => (
              <line key={r.label} x1={left} x2={w - right} y1={y(r.y)} y2={y(r.y)} stroke={r.color} strokeWidth={1.2} />
            ))}
            {[...series]
              .sort((a, b) => Number(!!a.strong) - Number(!!b.strong))
              .map((s) => {
                const st = LINE[s.style]
                const pts = s.xs.map((xv, i) => `${x(xv)},${y(s.ys[i])}`).join(" ")
                return (
                  <g key={s.name}>
                    <polyline
                      points={pts}
                      fill="none"
                      stroke={st.stroke}
                      strokeWidth={st.width}
                      strokeDasharray={st.dash}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                    {s.xs.map((xv, i) => (
                      <circle
                        key={xv}
                        cx={x(xv)}
                        cy={y(s.ys[i])}
                        r={s.strong || s.style !== "gray" ? 4 : 3.2}
                        fill={st.hollow ? "#fff" : st.dot}
                        stroke={st.hollow ? st.dot : "#fff"}
                        strokeWidth={st.hollow ? 1.6 : 1.4}
                        className="psd-mark"
                      >
                        <title>{`${s.name} · ${xTicks.find((t) => t.x === xv)?.label ?? xv}: ${s.ys[i].toFixed(1)}`}</title>
                      </circle>
                    ))}
                  </g>
                )
              })}
            {labels.map((l) => (
              <g key={l.text}>
                {l.from !== null && Math.abs(l.ly - l.y) > 3 ? (
                  <polyline points={`${l.from + 6},${l.y} ${endX - 3},${l.ly}`} fill="none" stroke={C.rule} strokeWidth={0.8} />
                ) : null}
                <text x={endX} y={l.ly + 4.5} fill={l.color} fontSize={T.note} fontWeight={l.weight}>
                  {l.text}
                </text>
              </g>
            ))}
            {annotation ? annotation(x, y) : null}
          </>
        )
      }}
    </Svg>
  )
}

export function LayerSweep({ metric }: { metric: "acc" | "col" }) {
  const s = D.layerSweepQwen
  const series: Series[] = [
    { name: "Rotation, unseen", xs: s.rotUnseen.L, ys: s.rotUnseen[metric], style: "rot", strong: true },
    { name: "Rotation, seen", xs: s.rotSeen.L, ys: s.rotSeen[metric], style: "rotDash" },
    { name: "Mean shift", xs: s.msUnseen.L, ys: s.msUnseen[metric], style: "ms" },
  ]
  const common = {
    series,
    xTicks: s.layers.map((l) => ({ x: l, label: `L${l}` })),
    xDomain: [s.layers[0] - 0.8, s.layers[s.layers.length - 1] + 0.6] as [number, number],
    xTitle: `patched layer (of ${s.nLayers})`,
    band: { x: s.universal, half: 0.42, label: "patch layer" },
  }
  if (metric === "acc") {
    return (
      <PsdFigure
        headline="The rescue peaks at layers 18–20."
        caption="Accuracy vs. patched layer on Qwen for unseen-relation maps (solid red), seen-relation maps (dashed red), and unseen mean shift (blue)."
      >
        <LineChart
          {...common}
          label="Layer sweep on Qwen: accuracy by patched layer"
          yDomain={[0, 60]}
          yTicks={[0, 10, 20, 30, 40, 50, 60]}
          yTitle="accuracy (%)"
          refs={[
            { y: s.icl, label: `3-shot ICL  ${s.icl.toFixed(1)}`, color: C.icl, ink: C.iclInk },
            { y: s.zeroShot, label: `0-shot  ${s.zeroShot.toFixed(1)}`, color: C.zs, ink: C.zsInk },
          ]}
        />
      </PsdFigure>
    )
  }
  return (
    <PsdFigure
      headline="Patch deeper, and unseen-relation maps start breaking facts."
      caption="Share of 0-shot-correct facts made wrong, by patched layer, on Qwen."
    >
      <LineChart
        {...common}
        label="Share of 0-shot-correct facts corrupted by patched layer on Qwen"
        yDomain={[0, 18]}
        yTicks={[0, 5, 10, 15]}
        yTitle="corrupted facts (%)"
      />
    </PsdFigure>
  )
}

export function RankSweep() {
  const xs = D.rank.ks.map((_, i) => (i < 10 ? i : 10.8))
  const inst = D.rank.series.find((s) => s.key === "instruct")!
  const peak = inst.share.indexOf(Math.max(...inst.share))
  return (
    <PsdFigure
      headline="Base models need the full rotation; the instruct model peaks at rank 64."
      caption="Share of the full-rotation gain recovered when rotating only the top-k directions and leaving all other directions unchanged; k = 0 is a pure mean shift."
    >
      <LineChart
        label="Share of the full-rotation gain vs. rotated subspace rank k"
        series={D.rank.series.map((s) => ({
          name: s.name,
          xs,
          ys: s.share,
          style: s.key === "instruct" ? "rot" : "gray",
          strong: s.key === "instruct",
          endLabel: false,
        }))}
        xTicks={D.rank.ks.map((k, i) => ({ x: xs[i], label: k }))}
        xDomain={[-0.5, 11.3]}
        yDomain={[0, 165]}
        yTicks={[0, 50, 100, 150]}
        fmtY={(v) => `${v}%`}
        yTitle="share of the full-rotation gain"
        xTitle="rank k of the rotated subspace"
        refs={[{ y: 100, label: "full rotation = 100%", color: C.ink3, ink: C.ink3 }]}
        annotation={(x, y) => (
          <g>
            <text x={x(xs[0]) - 4} y={y(84)} fill={C.ink2} fontSize={T.note}>
              <tspan fontWeight={650} fill={C.rot}>
                Qwen-Instruct, chat template
              </tspan>
              <tspan x={x(xs[0]) - 4} dy={17}>
                peaks at k = {D.rank.ks[peak]}: {inst.acc[peak].toFixed(1)}% vs. {inst.acc[inst.acc.length - 1].toFixed(1)}%
                at full rank
              </tspan>
            </text>
            <text x={x(xs[7])} y={y(30)} textAnchor="middle" fill={C.ink2} fontSize={T.note}>
              <tspan fontWeight={600}>base models</tspan>
              <tspan x={x(xs[7])} dy={17} fill={C.ink3}>
                Qwen, Falcon, OLMo
              </tspan>
            </text>
          </g>
        )}
      />
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ figure 8 */

export function InstructVsBase() {
  const qb = D.models[0]
  const qi = D.models[3]
  const zs = [qb.zeroShot, qi.zeroShot, D.chat.zeroShot]
  const rot = [qb.rotation, qi.rotation, D.chat.rotation]
  const icl = [qb.icl, qi.icl, D.chat.icl]
  const groups: [string, string][] = [
    ["Base", "raw prompt"],
    ["Instruct", "raw prompt"],
    ["Instruct", "chat template"],
  ]
  return (
    <PsdFigure
      headline={`With a chat template, the rotation adds only ${(rot[2] - zs[2]).toFixed(0)} points.`}
      legend={[
        { kind: "zs", label: "0-shot" },
        { kind: "rot", label: "Rotation (ours)" },
        { kind: "icl", label: "3-shot ICL" },
      ]}
      caption="Qwen base vs. Qwen-Instruct under raw completion prompts and under the chat template (unseen relations, L18)."
    >
      <GroupedBars
        yMax={60}
        label="Base versus Instruct Qwen under raw prompts and the chat template"
        groups={groups.map(([a, b], i) => ({
          label: a,
          lines: [{ text: b }, { text: `rotation +${(rot[i] - zs[i]).toFixed(1)} pts`, color: C.rot, weight: 600 }],
        }))}
        series={[
          { kind: "zs", name: "0-shot", values: zs },
          { kind: "rot", name: "Rotation", values: rot },
          { kind: "icl", name: "3-shot ICL", values: icl },
        ]}
      />
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ figure 11 */

export function MlpReadout() {
  const m = D.mlp
  const left = 52
  const right = 8
  const top = 24
  const plotH = 220
  const bottom = top + plotH
  const h = bottom + 52
  const y = lin(-8, 36, bottom, top)
  return (
    <PsdFigure
      headline="Freezing the MLPs after L18 undoes the gain, while freezing attention barely matters."
      legend={[
        { kind: "zs", label: "Attention frozen" },
        { kind: "slate", label: "MLP frozen" },
      ]}
      caption="Share of the L18 rotation's accuracy gain lost when freezing each downstream attention or MLP block back to its 0-shot output on Qwen."
    >
      <div className="psd-stats">
        <div>
          <strong style={{ color: C.ink }}>{m.allMlp.toFixed(0)}%</strong>
          <span>of the gain is lost when every MLP in L19–27 is frozen</span>
        </div>
        <div>
          <strong style={{ color: C.zsInk }}>{m.allAttn.toFixed(0)}%</strong>
          <span>when every attention block in L19–27 is frozen</span>
        </div>
      </div>
      <Svg h={h} label="Share of the rotation gain lost per frozen downstream block" minWidth={300}>
        {(w) => {
          const T = sizes(w)
          const gw = (w - left - right) / m.layers.length
          const bw = Math.min(24, gw * 0.34)
          const gap = 4
          return (
            <>
              {[-5, 0, 10, 20, 30].map((t) => (
                <g key={t}>
                  <line x1={left} x2={w - right} y1={y(t)} y2={y(t)} stroke={t === 0 ? C.rule : C.grid} />
                  <text x={left - 10} y={y(t) + 4.5} textAnchor="end" fill={C.ink3} fontSize={T.tick}>
                    {t}%
                  </text>
                </g>
              ))}
              {m.layers.map((l, i) => {
                const cx = left + i * gw + gw / 2
                const xa = cx - bw - gap / 2
                const xm = cx + gap / 2
                const a = m.attn[i]
                const v = m.mlp[i]
                return (
                  <g key={l}>
                    <Bar
                      x={xa}
                      y={a >= 0 ? y(a) : y(0)}
                      w={bw}
                      h={Math.abs(y(a) - y(0))}
                      kind="zs"
                      dir={a >= 0 ? "up" : "down"}
                      title={`L${l} attention frozen: ${a.toFixed(1)}% of gain lost`}
                    />
                    <Bar
                      x={xm}
                      y={v >= 0 ? y(v) : y(0)}
                      w={bw}
                      h={Math.abs(y(v) - y(0))}
                      kind="slate"
                      dir={v >= 0 ? "up" : "down"}
                      title={`L${l} MLP frozen: ${v.toFixed(1)}% of gain lost`}
                    />
                    {v > 5 ? (
                      <text x={xm + bw / 2} y={y(v) - 7} textAnchor="middle" fill={C.ink} fontSize={T.value} fontWeight={550}>
                        {v.toFixed(0)}
                      </text>
                    ) : null}
                    <text x={cx} y={bottom + 22} textAnchor="middle" fill={C.ink2} fontSize={T.tick}>
                      L{l}
                    </text>
                  </g>
                )
              })}
              <text x={(left + w - right) / 2} y={bottom + 46} textAnchor="middle" fill={C.ink3} fontSize={T.tick}>
                frozen block
              </text>
            </>
          )
        }}
      </Svg>
    </PsdFigure>
  )
}

/* ------------------------------------------------------------------ methods: where to patch */

const PROMPT = ["Ho", "Chi", "Minh", "holds", "a", "citizenship", "from"]
const POS_A = 2
const POS_B = 6

function TokenRow({ row, label, output, good }: { row: number; label: string; output: string; good: boolean }) {
  return (
    <>
      <span className="psd-tok-label" style={{ gridRow: row, gridColumn: 1 }}>
        {label}
      </span>
      {PROMPT.map((t, i) => (
        <span
          key={t}
          className={`psd-tok${i === POS_A ? " psd-tok-a" : ""}${i === POS_B ? " psd-tok-b" : ""}`}
          style={{ gridRow: row, gridColumn: i + 2 }}
        >
          {t}
        </span>
      ))}
      <span className="psd-tok-arrow" style={{ gridRow: row, gridColumn: PROMPT.length + 2 }}>
        →
      </span>
      <span
        className={`psd-tok-out ${good ? "psd-tok-out-good" : "psd-tok-out-bad"}`}
        style={{ gridRow: row, gridColumn: PROMPT.length + 3 }}
      >
        {output}
      </span>
    </>
  )
}

export function PatchPositions() {
  const col = (i: number) => i + 2
  return (
    <figure className="psd-figure psd-patch l-text" aria-label="The two candidate patch positions in the prompt">
      <div className="psd-scroll">
        <div className="psd-tokens">
          <span className="psd-tok-context" style={{ gridRow: 1, gridColumn: `2 / ${PROMPT.length + 2}` }}>
            + three other people's citizenship facts, one per line
          </span>
          <TokenRow row={2} label="3-shot" output="Vietnam." good />
          {[POS_A, POS_B].map((i) => (
            <span
              key={i}
              className={`psd-tok-copy${i === POS_B ? " psd-tok-copy-b" : ""}`}
              style={{ gridRow: 3, gridColumn: col(i) }}
              aria-hidden="true"
            />
          ))}
          <span className="psd-tok-copy-note" style={{ gridRow: 3, gridColumn: `${col(POS_A) + 1} / ${col(POS_B)}` }}>
            copy the 3-shot state
          </span>
          <TokenRow row={4} label="0-shot" output="which country?" good={false} />
          <span className="psd-tok-marker" style={{ gridRow: 5, gridColumn: col(POS_A) }}>
            A
          </span>
          <span className="psd-tok-marker psd-tok-marker-b" style={{ gridRow: 5, gridColumn: col(POS_B) }}>
            B
          </span>
        </div>
      </div>
      <dl className="psd-patch-key">
        <div>
          <dt>
            <span className="psd-tok-marker">A</span>
          </dt>
          <dd>
            <strong>Last subject token</strong> (end of “Minh”). Where cross-model Plato's Key patches.
          </dd>
        </div>
        <div>
          <dt>
            <span className="psd-tok-marker psd-tok-marker-b">B</span>
          </dt>
          <dd>
            <strong>Final prompt token</strong> (“from”). The state the model turns into its answer.
          </dd>
        </div>
      </dl>
    </figure>
  )
}
