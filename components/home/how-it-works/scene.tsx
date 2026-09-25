"use client"

import { useEffect, useRef } from "react"
import type { MotionValue } from "framer-motion"
import {
  STAGE, ROW_X, ROW_Y, tileState, wandState, wandTip, filmState, chipsState, publishState,
} from "@/lib/how-it-works-timeline"
import { clamp01, easeOutCubic, lerp } from "@/lib/motion"
import { PlaceholderScene } from "./placeholder-scene"

export type SceneSource =
  | { kind: "scroll"; progress: MotionValue<number> }
  | { kind: "loop"; range: [number, number]; periodMs: number }
  | { kind: "static"; p: number }

const HEART = "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2.1 0 3.6 1.2 4.6 2.6C12 6.2 13.5 5 15.6 5 19 5 21.1 8.4 19.6 11.8 17.5 16.4 12 21 12 21z"
const STAR = "M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"

function Star({ color, part }: { color: string; part: string }) {
  return (
    <div data-part={part} className="pointer-events-none absolute top-0 left-0 h-3 w-3 opacity-0">
      <svg viewBox="0 0 24 24" className="h-full w-full"><path d={STAR} fill={color} /></svg>
    </div>
  )
}

const chip = "absolute whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-bold opacity-0"

/**
 * The How It Works stage. Choreography comes from lib/how-it-works-timeline; this component
 * only renders elements and writes styles each frame (no React state per frame).
 */
export function Scene({ source }: { source: SceneSource }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef(source)
  sourceRef.current = source

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return

    const fit = new ResizeObserver(() => {
      const k = root.clientWidth / STAGE.width
      stage.style.transform = `scale(${k})`
      root.style.height = `${STAGE.height * k}px`
    })
    fit.observe(root)

    const all = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel))
    const one = (sel: string) => root.querySelector<HTMLElement>(sel)!
    const tiles = all("[data-tile]").map((el) => ({
      el,
      scn: el.querySelector<HTMLElement>("[data-part=scn]"),
      vui: el.querySelector<HTMLElement>("[data-part=vui]"),
      bar: el.querySelector<HTMLElement>("[data-part=bar]"),
      flash: el.querySelector<HTMLElement>("[data-part=flash]"),
      sun: el.querySelector<SVGElement>("[data-part=sun]"),
    }))
    const trail = all("[data-part=trail]")
    const bursts = all("[data-part=burst]")
    const hearts = all("[data-part=heart]")
    const sparkles = all("[data-part=sparkle]")
    const wand = one("[data-part=wand]")
    const film = one("[data-part=film]")
    const filmScn = one("[data-part=film-scn]")
    const filmFlash = one("[data-part=film-flash]")
    const ready = one("[data-part=ready]")
    const play = one("[data-part=play]")
    const received = one("[data-part=received]")
    const magicChip = one("[data-part=magic]")
    const chrome = one("[data-part=chrome]")
    const lines = one("[data-part=lines]")
    const phone = one("[data-part=phone]")
    const phoneScn = one("[data-part=phone-scn]")
    const views = one("[data-part=views]")
    const viewsCount = one("[data-part=views-count]")
    const live = one("[data-part=live]")

    let inView = false
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting }, { rootMargin: "100px" })
    io.observe(root)

    const t0 = performance.now()
    let raf = 0
    let lastViews = -1

    function progressAt(now: number) {
      const s = sourceRef.current
      if (s.kind === "scroll") return s.progress.get()
      if (s.kind === "static") return s.p
      const [a, b] = s.range
      return a + (((now - t0) % s.periodMs) / s.periodMs) * (b - a)
    }

    function render(p: number, t: number) {
      // Tiles (steps 1-2)
      tiles.forEach((tile, i) => {
        const s = tileState(i, p, t)
        tile.el.style.transform = `translate(${s.x}px,${s.y}px) rotate(${s.rotate}deg) scale(${s.scale})`
        tile.el.style.opacity = String(s.opacity)
        if (i > 3 || !tile.scn || !tile.vui || !tile.bar || !tile.flash) return
        const m = s.magic
        tile.flash.style.opacity = String(Math.sin(Math.PI * m) * 0.95)
        tile.vui.style.opacity = String(m)
        tile.bar.style.width = `${m * ((t / 40 + i * 30) % 100)}%`
        tile.scn.style.filter = `saturate(${lerp(0.15, 1.15, m)}) brightness(${lerp(1.08, 1, m)})`
        tile.scn.style.transform = `translateX(${-m * (14 + 14 * Math.sin(t / 1300 + i))}%) scale(${1 + m * 0.06})`
        tile.sun?.setAttribute("transform", `translate(0,${m * 6 * Math.sin(t / 700 + i)})`)
        tile.el.style.boxShadow = m > 0 && m < 1
          ? `0 0 0 3px rgba(255,220,124,${Math.sin(Math.PI * m)}),0 12px 26px -10px rgba(26,26,26,.35)`
          : ""
        for (let b = 0; b < 6; b++) {
          const el = bursts[i * 6 + b]
          const ang = (b / 6) * Math.PI * 2 + i
          const rad = 10 + 46 * easeOutCubic(m)
          el.style.transform = `translate(${ROW_X[i] + 60 + Math.cos(ang) * rad - 6}px,${ROW_Y + 40 + Math.sin(ang) * rad * 0.8 - 6}px) scale(${1 - m * 0.4}) rotate(${m * 180}deg)`
          el.style.opacity = String(Math.sin(Math.PI * m))
        }
      })

      // Chips
      const c = chipsState(p)
      received.style.opacity = String(c.received)
      received.style.transform = `scale(${0.6 + 0.4 * c.received})`
      magicChip.style.opacity = String(c.magic)
      magicChip.style.transform = `scale(${0.6 + 0.4 * c.magic})`

      // Wand + sparkle trail
      const w = wandState(p, t)
      wand.style.opacity = String(w.opacity)
      wand.style.transform = `translate(${w.x}px,${w.y - 7}px) rotate(${w.rotate}deg)`
      trail.forEach((el, j) => {
        const q = wandTip(clamp01(w.u - j * 0.012))
        const jitter = Math.sin(t / 150 + j * 2) * 6
        el.style.transform = `translate(${q.x - 6 + jitter}px,${q.y - 6 + j * 2.2}px) scale(${1 - j / 18}) rotate(${t / 6 + j * 30}deg)`
        el.style.opacity = String(w.opacity * (w.u > 0 && w.u < 1 ? 1 - j / 16 : 0))
      })

      // One film -> listing page
      const f = filmState(p)
      film.style.opacity = String(f.opacity)
      film.style.left = `${f.x}px`
      film.style.top = `${f.y}px`
      film.style.width = `${f.width}px`
      film.style.height = `${f.height}px`
      filmScn.style.transform = `translateX(${-14 - 12 * Math.sin(t / 1800)}%) scale(${1.06 + 0.04 * Math.sin(t / 1500)})`
      filmFlash.style.opacity = String(f.flash)
      ready.style.opacity = String(f.ready)
      play.style.opacity = String(f.play)
      play.style.transform = `scale(${0.4 + 0.6 * f.play})`

      // Step 3: publish
      const s3 = publishState(p)
      chrome.style.opacity = String(s3.chrome)
      lines.style.opacity = String(s3.lines)
      phone.style.opacity = s3.phone > 0 ? "1" : "0"
      phone.style.top = `${lerp(470, 110, s3.phone)}px`
      phone.style.transform = `rotate(${lerp(12, -4, clamp01(s3.phone))}deg)`
      phoneScn.style.transform = `translateY(${-8 - 8 * Math.sin(t / 1400)}%)`
      hearts.forEach((el, i) => {
        const cyc = (t / 1700 + i / hearts.length) % 1
        el.style.transform = `translate(${420 + Math.sin(cyc * 6 + i) * 22 + (i - 3) * 8}px,${250 - cyc * 170}px) scale(${0.6 + cyc * 0.7})`
        el.style.opacity = String(s3.hearts * Math.sin(Math.PI * cyc))
      })
      if (s3.views !== lastViews) {
        viewsCount.textContent = s3.views.toLocaleString("en-NZ")
        lastViews = s3.views
      }
      views.style.opacity = String(clamp01(s3.viewsPop))
      views.style.transform = `scale(${0.5 + 0.5 * s3.viewsPop})`
      live.style.opacity = String(clamp01(s3.live))
      live.style.transform = `scale(${0.5 + 0.5 * s3.live}) rotate(-3deg)`
      sparkles.forEach((el, i) => {
        const ang = (i / sparkles.length) * Math.PI * 2
        const rad = 100 + 18 * Math.sin(t / 500 + i)
        const tw = 0.5 + 0.5 * Math.sin(t / 260 + i * 1.7)
        el.style.transform = `translate(${430 + Math.cos(ang) * rad * 1.1}px,${232 + Math.sin(ang) * rad * 1.25}px) scale(${s3.sparkles * (0.8 + tw * 0.8)}) rotate(${t / 20 + i * 40}deg)`
        el.style.opacity = String(s3.sparkles * tw)
      })
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!inView) return
      const isStatic = sourceRef.current.kind === "static"
      render(progressAt(now), isStatic ? 0 : now - t0)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      fit.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="relative w-full" aria-hidden>
      <div ref={stageRef} className="absolute top-0 left-0 origin-top-left" style={{ width: STAGE.width, height: STAGE.height }}>
        {/* Tiles: 4 placeholder photos + floor plan */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-tile
            className="absolute top-0 left-0 h-20 w-[120px] origin-top-left overflow-hidden rounded-[10px] bg-white opacity-0 shadow-[0_12px_26px_-10px_rgba(26,26,26,.35)]"
            style={{ zIndex: i }}
          >
            {i < 4 ? (
              <>
                <div data-part="scn" className="absolute top-0 left-0 h-full w-[140%]">
                  <PlaceholderScene palette={i} className="h-full w-full" />
                </div>
                <div data-part="vui" className="pointer-events-none absolute inset-0 opacity-0">
                  <div className="absolute top-1.5 left-1.5 grid h-5 w-5 place-items-center rounded-full bg-white/90">
                    <svg width="8" height="8" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="#1a1a1a" /></svg>
                  </div>
                  <span className="absolute top-1.5 right-1.5 rounded-[5px] bg-black/45 px-1.5 py-0.5 text-[9px] font-bold text-white">0:0{6 + i}</span>
                  <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/35">
                    <i data-part="bar" className="absolute top-0 left-0 h-full bg-secondary" />
                  </div>
                </div>
                <div data-part="flash" className="pointer-events-none absolute inset-0 opacity-0 [background:radial-gradient(circle,#fff,rgba(255,244,200,.8)_50%,rgba(255,220,124,0))]" />
              </>
            ) : (
              <svg viewBox="0 0 120 80" className="h-full w-full">
                <rect width="120" height="80" fill="#fff" />
                <g fill="none" stroke="#39998e" strokeWidth="2">
                  <rect x="10" y="10" width="100" height="60" />
                  <path d="M60 10v28M10 42h34M76 42h34M60 52v18" />
                </g>
                <text x="14" y="76" fontSize="6" fontFamily="sans-serif" fill="#999">FLOOR PLAN</text>
              </svg>
            )}
          </div>
        ))}

        {/* Film (merge target) -> listing video */}
        <div data-part="film" className="absolute overflow-hidden rounded-[14px] bg-[#111] opacity-0 shadow-[0_30px_60px_-24px_rgba(26,26,26,.55)]">
          <div data-part="film-scn" className="absolute top-0 left-0 h-full w-[140%]">
            <PlaceholderScene palette={0} className="h-full w-full" />
          </div>
          <div data-part="film-flash" className="pointer-events-none absolute inset-0 bg-white opacity-0" />
          <span data-part="ready" className={`${chip} top-2.5 left-2.5 bg-black/50 text-white backdrop-blur-md`}>✓ Film ready</span>
          <div data-part="play" className="absolute top-1/2 left-1/2 -mt-[23px] -ml-[23px] grid h-[46px] w-[46px] place-items-center rounded-full bg-white/90 opacity-0">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="#1a1a1a" /></svg>
          </div>
        </div>

        {/* Listing page chrome + text lines */}
        <div data-part="chrome" className="absolute flex h-6 items-center gap-[5px] rounded-t-xl bg-muted px-2.5 opacity-0" style={{ left: 14, top: 60, width: 300 }}>
          <i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" /><i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" /><i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" />
          <span className="ml-2 h-3 flex-1 rounded-md bg-white pl-1.5 text-[8px] leading-3 text-[#999]">yourlisting.co.nz</span>
        </div>
        <div data-part="lines" className="absolute opacity-0" style={{ left: 14, top: 268, width: 300 }}>
          <div className="mb-[7px] h-[9px] w-[60%] rounded bg-muted" />
          <div className="mb-[7px] h-[9px] w-[85%] rounded bg-muted" />
          <div className="h-[9px] w-[40%] rounded bg-muted" />
        </div>

        {/* Phone */}
        <div data-part="phone" className="absolute h-64 w-32 rounded-3xl bg-ink p-1.5 opacity-0 shadow-[0_30px_50px_-20px_rgba(26,26,26,.55)]" style={{ left: 372, top: 470 }}>
          <div className="relative h-full w-full overflow-hidden rounded-[19px]">
            <div data-part="phone-scn" className="absolute inset-x-0 top-0 h-[130%]">
              <PlaceholderScene palette={1} orientation="portrait" className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Wand, trail, bursts, hearts, sparkles */}
        <div data-part="wand" className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-[110px] origin-[0_50%] opacity-0">
          <div className="absolute top-1 left-2 h-1.5 w-[102px] rounded-sm shadow-[0_6px_14px_rgba(0,0,0,.25)] [background:linear-gradient(90deg,#fff_0_14%,#1a1a1a_14%_100%)]" />
          <div className="absolute -top-3.5 -left-3.5 h-[42px] w-[42px] rounded-full [background:radial-gradient(circle,#fff_0,#ffdc7c_30%,rgba(255,220,124,0)_70%)]" />
        </div>
        {Array.from({ length: 16 }, (_, i) => <Star key={`t${i}`} part="trail" color={i % 3 ? "#ffdc7c" : "#fff"} />)}
        {Array.from({ length: 24 }, (_, i) => <Star key={`b${i}`} part="burst" color={i % 2 ? "#ffdc7c" : "#39998e"} />)}
        {Array.from({ length: 6 }, (_, i) => <Star key={`s${i}`} part="sparkle" color={i % 2 ? "#39998e" : "#ffdc7c"} />)}
        {Array.from({ length: 7 }, (_, i) => (
          <div key={`h${i}`} data-part="heart" className="pointer-events-none absolute top-0 left-0 h-[22px] w-[22px] opacity-0">
            <svg viewBox="0 0 24 24"><path d={HEART} fill={i % 3 ? "#ff6b6b" : "#ffdc7c"} /></svg>
          </div>
        ))}

        {/* Chips */}
        <span data-part="received" className={`${chip} bg-white text-primary shadow-[0_10px_24px_-10px_rgba(26,26,26,.35)]`} style={{ left: 330, top: 96 }}>✓ 5 files received</span>
        <span data-part="magic" className={`${chip} bg-ink text-secondary shadow-[0_10px_24px_-10px_rgba(26,26,26,.5)]`} style={{ left: 196, top: 26 }}>✦ Adding the magic…</span>
        <span data-part="views" className={`${chip} bg-white text-xs text-ink shadow-[0_10px_24px_-10px_rgba(26,26,26,.4)]`} style={{ left: 250, top: 330 }}>● <span data-part="views-count">0</span> views</span>
        <span data-part="live" className={`${chip} bg-primary text-white shadow-[0_10px_24px_-10px_rgba(57,153,142,.6)]`} style={{ left: 386, top: 386 }}>✓ Listing live</span>
      </div>
    </div>
  )
}
