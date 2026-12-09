"use client"

import { useEffect, useRef, useState } from "react"

import { PsdFigure } from "./charts"
import { readoutData, type Readout } from "./readout-data"

/*
 * Figure: pick a prompt, slide the patch layer, and watch the next-token distribution reorder.
 * Bars are keyed by token so the same word slides between ranks instead of re-rendering.
 */

type Method = "mean_shift" | "rotated"

const METHODS: { key: Method; label: string }[] = [
  { key: "mean_shift", label: "Mean shift" },
  { key: "rotated", label: "Rotation" },
]

const LAYERS = readoutData.layers
const STEP_MS = 1100

const shortLabel = (prompt: string) => {
  const words = prompt.split(" ")
  return words.length <= 3 ? prompt : `${words.slice(0, 3).join(" ")}…`
}

const showToken = (t: string) => {
  if (t === "\\n") return "⏎"
  const trimmed = t.trim()
  return trimmed.length ? trimmed : "␣"
}

const isTarget = (tok: string, target: string) => {
  const a = tok.trim().toLowerCase()
  const b = target.trim().toLowerCase()
  return a.length > 0 && (a === b || (a.length >= 3 && b.startsWith(a)))
}

const pct = (p: number) => (p >= 0.995 ? "99%" : p >= 0.1 ? `${Math.round(p * 100)}%` : `${(p * 100).toFixed(1)}%`)

function Bars({ readout, target }: { readout: Readout; target: string }) {
  const prev = useRef<string[]>([])
  const current = readout.top.map(([t]) => t)
  const leaving = prev.current.filter((t) => !current.includes(t))
  useEffect(() => {
    prev.current = current
  })
  const n = readout.top.length
  return (
    <div className="psd-ro-bars" style={{ height: `${n * 2.1}em` }}>
      {readout.top.map(([tok, p], rank) => (
        <div
          key={tok}
          className={`psd-ro-row${isTarget(tok, target) ? " is-target" : ""}`}
          style={{ transform: `translateY(${rank * 2.1}em)` }}
        >
          <span className="psd-ro-tok">{showToken(tok)}</span>
          <span className="psd-ro-track">
            <span className="psd-ro-fill" style={{ width: `${Math.max(p * 100, 0.6)}%` }} />
          </span>
          <span className="psd-ro-val">{pct(p)}</span>
        </div>
      ))}
      {leaving.map((tok) => (
        <div key={tok} className="psd-ro-row is-leaving" style={{ transform: `translateY(${n * 2.1}em)` }}>
          <span className="psd-ro-tok">{showToken(tok)}</span>
          <span className="psd-ro-track">
            <span className="psd-ro-fill" style={{ width: "0%" }} />
          </span>
          <span className="psd-ro-val" />
        </div>
      ))}
    </div>
  )
}

function Ref({ label, readout, target }: { label: string; readout: Readout; target: string }) {
  const [tok, p] = readout.top[0]
  return (
    <div className="psd-ro-ref">
      <span className="psd-ro-ref-label">{label}</span>
      <span className={isTarget(tok, target) ? "psd-ro-ref-tok is-target" : "psd-ro-ref-tok"}>{showToken(tok)}</span>
      <span className="psd-ro-ref-val">{pct(p)}</span>
    </div>
  )
}

export function LayerReadout() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [exIdx, setExIdx] = useState(0)
  const [method, setMethod] = useState<Method>("rotated")
  const [li, setLi] = useState(0)
  const [playing, setPlaying] = useState(false)
  const played = useRef(false)

  const ex = readoutData.examples[exIdx]
  const layer = LAYERS[li]
  const cur = ex.layers[String(layer)][method]
  const top1 = cur.top[0][0]
  const targetInTop = cur.top.some(([t]) => isTarget(t, ex.target))

  useEffect(() => {
    if (!playing) return
    if (li >= LAYERS.length - 1) {
      setPlaying(false)
      return
    }
    const id = window.setTimeout(() => setLi((v) => v + 1), STEP_MS)
    return () => window.clearTimeout(id)
  }, [playing, li])

  const play = () => {
    setLi(0)
    window.setTimeout(() => setPlaying(true), 350)
  }

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current && !reduce) {
          played.current = true
          window.setTimeout(() => setPlaying(true), 600)
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className="psd-ro">
      <div className="psd-ro-controls">
        <label className="psd-ro-select">
          <span className="psd-visually-hidden">Prompt</span>
          <select
            value={exIdx}
            onChange={(e) => {
              setPlaying(false)
              setExIdx(Number(e.target.value))
            }}
          >
            {readoutData.examples.map((x, i) => (
              <option key={x.prompt} value={i}>
                {shortLabel(x.prompt)}
              </option>
            ))}
          </select>
        </label>
        <div className="psd-cloud-states" role="group" aria-label="Which map to patch">
          {METHODS.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={method === m.key}
              className={method === m.key ? "is-active" : undefined}
              onClick={() => setMethod(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <p className="psd-ro-sentence">
        {ex.prompt}{" "}
        <span key={`${exIdx}-${method}-${layer}`} className={isTarget(top1, ex.target) ? "psd-ro-next is-target" : "psd-ro-next"}>
          {showToken(top1)}
        </span>
        <span className="psd-ro-target">target: {ex.target}</span>
      </p>

      <div className="psd-ro-layer">
        <button
          type="button"
          className="psd-ro-play"
          onClick={() => (playing ? setPlaying(false) : play())}
          aria-label={playing ? "Pause layer sweep" : "Play layer sweep"}
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="psd-ro-slider">
          <input
            type="range"
            min={0}
            max={LAYERS.length - 1}
            step={1}
            value={li}
            onChange={(e) => {
              setPlaying(false)
              setLi(Number(e.target.value))
            }}
            aria-label="Patched layer"
            aria-valuetext={`Layer ${layer}`}
          />
          <div className="psd-ro-ticks" aria-hidden="true">
            {LAYERS.map((l, i) => (
              <span key={l} className={i === li ? "is-active" : undefined}>
                L{l}
                {l === 18 ? <em>used</em> : null}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Bars readout={cur} target={ex.target} />
      {!targetInTop ? (
        <p className="psd-ro-miss">
          {ex.target} is not in the top {cur.top.length} ({pct(cur.target_p)}).
        </p>
      ) : null}

      <div className="psd-ro-refs">
        <Ref label="0-shot, no patch" readout={ex.zero_shot} target={ex.target} />
        <Ref label="3-shot prompt" readout={ex.icl_3shot} target={ex.target} />
      </div>
    </div>
  )
}

export function LayerReadoutFigure() {
  return (
    <PsdFigure
      headline="Watch the answer surface as the patch moves deeper."
      caption="Next-token distribution on Qwen after patching the final prompt token at each layer with the mean-shifted or rotated state (unseen-relation maps). Green marks the target. The two reference rows show the unpatched 0-shot prediction and the prediction with three examples in the prompt."
    >
      <LayerReadout />
    </PsdFigure>
  )
}
