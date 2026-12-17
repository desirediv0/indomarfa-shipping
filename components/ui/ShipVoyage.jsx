'use client'

/*
 * Scroll-scrubbed "ship sailing" section, seen from directly above.
 * The sea scrolls under a ship that stays on screen; it follows a
 * curved course past three numbered buoys, each lighting its step.
 * Water = layered gradients + SVG turbulence, drifting continuously.
 */
import { useEffect, useRef, useState } from 'react'

const STEPS = [
  ['Request', 'Share your port call details and ETA.'],
  ['Appoint', 'We coordinate agency, husbandry and clearances.'],
  ['Sail', 'Your vessel sails on time, fully documented.'],
]

const SEA = { height: 620, shipY: 40, stations: [118, 214, 310], end: 520 }

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v)
const smooth = (u) => u * u * (3 - 2 * u)
const follow = (cur, target, dt, tau) => {
  const n = cur + (target - cur) * (1 - Math.exp(-dt / tau))
  return Math.abs(target - n) < 2e-5 ? target : n
}

function courseX(y, narrow) {
  const sm = (a, b) => smooth(clamp((y - a) / (b - a)))
  const base = narrow ? 50 : 64
  const bend = narrow ? 9 : 8
  return base - bend * sm(140, 190) + bend * 1.25 * sm(236, 290)
}
const shipY = (p) => 28 + 480 * (0.8 * p + 0.2 * p * p)

/* A ship's bell "tong", synthesised (no audio file). Browsers only allow sound
   after the visitor has interacted with the page (click, tap, key). */
let audioCtx = null
function unlockAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    audioCtx = audioCtx || new AC()
    if (audioCtx.state === 'suspended') audioCtx.resume()
  } catch {}
}
function bell(step) {
  if (!audioCtx || audioCtx.state !== 'running') return
  const f = [392, 440, 523.25][step] || 440
  const t = audioCtx.currentTime
  const master = audioCtx.createGain()
  master.gain.setValueAtTime(0.0001, t)
  master.gain.exponentialRampToValueAtTime(0.5, t + 0.01)
  master.gain.exponentialRampToValueAtTime(0.0001, t + 2.2)
  master.connect(audioCtx.destination)
  // inharmonic partials give the metallic bell colour
  ;[
    [1, 1],
    [2.01, 0.5],
    [2.76, 0.35],
    [5.4, 0.18],
  ].forEach(([m, g]) => {
    const o = audioCtx.createOscillator()
    const og = audioCtx.createGain()
    o.type = 'sine'
    o.frequency.value = f * m
    og.gain.setValueAtTime(g, t)
    og.gain.exponentialRampToValueAtTime(0.0001, t + 2.2 / m ** 0.5)
    o.connect(og).connect(master)
    o.start(t)
    o.stop(t + 2.3)
  })
}

const turbulence = (freq, seed) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.7 -0.62'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
  )}")`

export function ShipVoyage() {
  const root = useRef(null)
  const ground = useRef(null)
  const ship = useRef(null)
  const items = useRef([])
  const [narrow, setNarrow] = useState(false)
  const [still, setStill] = useState(false)
  const lastStep = useRef(-1)

  useEffect(() => {
    const a = window.matchMedia('(max-width: 640px), (max-aspect-ratio: 4/5)')
    const b = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => {
      setNarrow(a.matches)
      setStill(b.matches)
    }
    on()
    a.addEventListener('change', on)
    b.addEventListener('change', on)
    return () => {
      a.removeEventListener('change', on)
      b.removeEventListener('change', on)
    }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const events = ['pointerdown', 'touchend', 'keydown', 'click']
    events.forEach((e) => window.addEventListener(e, unlockAudio, { passive: true }))
    const draw = (p, w, h) => {
      const y = shipY(p)
      const x = courseX(y, narrow)
      const dx = ((courseX(y + 2, narrow) - courseX(y - 2, narrow)) / 100) * w
      const dy = (4 / 100) * h
      const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI
      ground.current.style.transform = `translate3d(0, ${(-((y - SEA.shipY) / SEA.height) * 100).toFixed(3)}%, 0)`
      // gentle bobbing
      const bob = Math.sin(y * 0.09) * 0.6
      ship.current.style.transform = `translate3d(${x.toFixed(3)}vw, 0, 0) translate(-50%, -50%) rotate(${(angle + bob).toFixed(2)}deg)`
      const active = Math.max(0, SEA.stations.reduce((n, s) => (y >= s - 6 ? n + 1 : n), 0) - 1)
      if (active !== lastStep.current) {
        if (lastStep.current !== -1 && !still) bell(active)
        lastStep.current = active
      }
      items.current.forEach((li, i) => {
        if (!li) return
        li.classList.toggle('is-on', i === active || (!narrow && i < active))
        li.classList.toggle('is-now', i === active)
      })
    }
    if (still) {
      draw(0.42, el.clientWidth, window.innerHeight)
      items.current.forEach((li) => li?.classList.add('is-on'))
      return () => events.forEach((e) => window.removeEventListener(e, unlockAudio))
    }
    let cur = -1
    let last = 0
    let raf = 0
    let active = false
    const tick = (now) => {
      raf = 0
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60
      last = now
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const target = clamp(-r.top / Math.max(1, r.height - vh))
      cur = cur < 0 ? target : follow(cur, target, dt, 0.09)
      draw(cur, el.clientWidth, vh)
      if (cur !== target && active) raf = requestAnimationFrame(tick)
      else last = 0
    }
    const wake = () => {
      if (active && !raf) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting
        wake()
      },
      { rootMargin: '50% 0px' },
    )
    io.observe(el)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      events.forEach((e) => window.removeEventListener(e, unlockAudio))
      cancelAnimationFrame(raf)
    }
  }, [narrow, still])

  const at = (y) => `${((y / SEA.height) * 100).toFixed(4)}%`

  return (
    <section ref={root} className={`sv${still ? 'sv--still' : ''}`} aria-labelledby="voyage-title">
      <style>{CSS}</style>
      <div className="sv-stage">
        {/* the sea */}
        <div className="sv-ground" ref={ground} aria-hidden="true">
          <div
            className="sv-tex sv-tex--a"
            style={{ backgroundImage: turbulence('0.006 0.02', 3) }}
          />
          <div
            className="sv-tex sv-tex--b"
            style={{ backgroundImage: turbulence('0.02 0.05', 9) }}
          />
          {SEA.stations.map((y, i) => (
            <span
              key={y}
              className="sv-buoy"
              style={{ top: at(y), left: `calc(${courseX(y, narrow)}% + ${narrow ? 22 : 15}vmin)` }}
            >
              <i />
              <b>{String(i + 1).padStart(2, '0')}</b>
            </span>
          ))}
        </div>
        <div className="sv-sun" aria-hidden="true" />
        <div className="sv-shade" aria-hidden="true" />

        {/* the ship */}
        <div className="sv-ship" ref={ship} aria-hidden="true">
          <div className="sv-wake" />
          <div className="sv-hullshadow" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ship-top.png" alt="" decoding="async" />
        </div>

        <div className="sv-copy">
          <p className="sv-label">How it works</p>
          <h2 id="voyage-title" className="sv-h">
            From request
            <br />
            to <em>open sea.</em>
          </h2>
          <ol className="sv-steps">
            {STEPS.map(([t, d], i) => (
              <li key={t} ref={(n) => (items.current[i] = n)}>
                <h3>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {t}
                </h3>
                <p className="text-left">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const CSS = `
.sv { position: relative; height: 420svh; background: #06293f; }
.sv--still { height: auto; }
.sv-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; contain: layout paint; color: #fff;
  background: linear-gradient(180deg, #0a5a7c 0%, #07405e 50%, #052e47 100%); }
.sv--still .sv-stage { position: relative; min-height: 540px; }

.sv-ground { position: absolute; inset: 0 0 auto 0; width: 100%; height: 620%; will-change: transform;
  background:
    radial-gradient(60% 8% at 30% 12%, rgb(120 200 230 / .35), transparent 70%),
    radial-gradient(50% 7% at 75% 40%, rgb(90 180 215 / .3), transparent 70%),
    radial-gradient(60% 8% at 25% 70%, rgb(120 200 230 / .3), transparent 70%),
    linear-gradient(180deg, #0b6285, #07486a 30%, #0a5a7c 55%, #064263 80%, #0b6285); }
.sv-tex { position: absolute; inset: 0; background-size: 600px 600px; opacity: .22; mix-blend-mode: soft-light; }
.sv-tex--a { animation: sv-drift-a 40s linear infinite; opacity: .35; }
.sv-tex--b { background-size: 420px 420px; animation: sv-drift-b 26s linear infinite; opacity: .28; mix-blend-mode: overlay; }
@keyframes sv-drift-a { to { background-position: 600px 300px; } }
@keyframes sv-drift-b { to { background-position: -420px 420px; } }

.sv-buoy { position: absolute; display: flex; align-items: center; gap: 14px; transform: translateY(-50%); }
.sv-buoy i { width: 22px; height: 22px; border-radius: 50%; background: #ff6a3d; border: 4px solid #fff;
  box-shadow: 0 0 0 6px rgb(255 255 255 / .18), 0 10px 18px rgb(0 20 40 / .5); }
.sv-buoy b { font-family: var(--font-display, sans-serif); font-weight: 600; font-size: clamp(56px, 10vmin, 120px); line-height: 1;
  letter-spacing: -.03em; color: rgb(255 255 255 / .55); }

.sv-sun { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light;
  background: radial-gradient(70% 55% at 70% 25%, rgb(255 255 255 / .5), transparent 70%); }
.sv-shade { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(90deg, rgb(2 14 24 / .78) 0%, rgb(2 14 24 / .3) 38%, transparent 56%),
    radial-gradient(120% 90% at 62% 40%, transparent 55%, rgb(0 10 20 / .4) 100%); }

.sv-ship { position: absolute; top: 40%; left: 0; height: min(60vmin, 640px); aspect-ratio: 1520 / 2688; will-change: transform; }
.sv-ship img { position: relative; display: block; width: 100%; height: 100%; max-width: none; }
.sv-hullshadow { position: absolute; inset: 2% 18% 0; transform: translate(-9%, 4%); border-radius: 45% 45% 30% 30% / 14% 14% 6% 6%;
  background: rgb(0 15 30 / .5); filter: blur(22px); }
/* foam trailing the stern (stern is the top of the unrotated picture's opposite end) */
.sv-wake { position: absolute; left: 50%; top: 96%; width: 110%; height: 120%; transform: translateX(-50%);
  background:
    radial-gradient(ellipse 22% 100% at 50% 0%, rgb(255 255 255 / .85), rgb(255 255 255 / .25) 45%, transparent 75%),
    radial-gradient(ellipse 50% 100% at 50% 0%, rgb(255 255 255 / .3), transparent 72%);
  clip-path: polygon(30% 0, 70% 0, 100% 100%, 0 100%); filter: blur(8px); opacity: .85; }

.sv-copy { position: absolute; top: 50%; left: clamp(24px, 3.3vw, 56px); width: min(30vw, 420px); transform: translateY(-50%); }
.sv-label { margin: 0 0 20px; font-size: 11px; font-weight: 600; letter-spacing: .17em; text-transform: uppercase; color: rgb(255 255 255 / .7); }
.sv-h { margin: 0; font-family: var(--font-display, sans-serif); font-size: clamp(32px, 3.6vw, 62px); font-weight: 600; line-height: 1.02; text-transform: uppercase; }
.sv-h em { font-style: normal; color: #9fd8ee; }
.sv-steps { display: grid; gap: clamp(16px, 2.6svh, 26px); margin: clamp(28px, 5svh, 52px) 0 0; padding: 0; list-style: none; }
.sv-steps li { opacity: .3; transition: opacity .5s; }
.sv-steps li.is-on { opacity: .55; }
.sv-steps li.is-now { opacity: 1; }
.sv-steps h3 { display: flex; gap: 14px; margin: 0; font-size: 12px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }
.sv-steps h3 span { color: rgb(255 255 255 / .5); }
.sv-steps p { margin: 6px 0 0; font-size: clamp(16px, 1.3vw, 21px); color: rgb(255 255 255 / .88); }

@media (max-width: 640px), (max-aspect-ratio: 4/5) {
  .sv { height: 380svh; }
  .sv-ship { top: 46%; height: min(88vw, 50svh); }
  .sv-shade { background: linear-gradient(180deg, rgb(2 14 24 / .8) 0%, transparent 30%, transparent 62%, rgb(2 14 24 / .85) 100%); }
  .sv-copy { inset: calc(56px + 4svh) clamp(24px, 5vw, 40px) 5svh; width: auto; display: flex; flex-direction: column; transform: none; }
  .sv-steps { margin-top: auto; }
  .sv-steps li { grid-area: 1 / 1; opacity: 0; }
  .sv-steps li.is-now { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .sv-tex { animation: none; } }
`

export default ShipVoyage
