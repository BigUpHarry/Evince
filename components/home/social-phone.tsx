"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { useAnimate, useInView, useReducedMotion } from "framer-motion"
import { EASE_GLIDE, EASE_IN_OUT, EASE_OUT } from "@/lib/motion"
import { SOCIAL_PHONE_VIDEO } from "@/lib/projects"
import { SOCIAL_PLAYED_COOKIE, hasSessionFlag, setSessionFlag } from "@/lib/session-flag"
import { PlaceholderScene } from "./how-it-works/placeholder-scene"
import { useMediaQuery } from "./use-media-query"

type State = "idle" | "playing" | "final"

const PHONE = {
  wide: { w: 240, h: 480, pad: 10 },
  narrow: { w: 160, h: 320, pad: 8 },
}

function Phone({ size }: { size: { w: number; h: number; pad: number } }) {
  const screenW = size.w - size.pad * 2
  const screenH = size.h - size.pad * 2
  return (
    <div
      data-phone
      className="relative rounded-[2.5rem] bg-ink shadow-[0_1.875rem_3.75rem_-1.25rem_rgba(26,26,26,.5)]"
      style={{ width: `${size.w / 16}rem`, height: `${size.h / 16}rem`, padding: `${size.pad / 16}rem` }}
    >
      <div className="absolute top-4 left-1/2 z-10 h-2.5 w-14 -translate-x-1/2 rounded-full bg-ink" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.875rem] bg-[#0d0d0d]">
        {/* The 16:9 film is laid sideways inside the upright phone; it reads upright once the phone turns. */}
        {SOCIAL_PHONE_VIDEO ? (
          <video
            className="phone-video"
            style={{ width: `${screenH / 16}rem`, height: `${screenW / 16}rem` }}
            src={SOCIAL_PHONE_VIDEO.src}
            poster={SOCIAL_PHONE_VIDEO.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : (
          <div className="phone-video" style={{ width: `${screenH / 16}rem`, height: `${screenW / 16}rem` }}>
            <PlaceholderScene palette={0} className="h-full w-full" />
          </div>
        )}
      </div>
    </div>
  )
}

function Copy() {
  return (
    <>
      <p className="text-lg leading-relaxed text-muted-foreground">
        Every Evince property film comes with a cut made for the feed, <strong className="text-foreground">at no extra cost</strong>.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Post it straight to Reels, TikTok and Shorts, where buyers are already scrolling.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {["Instagram Reels", "TikTok", "YouTube Shorts"].map((p) => (
          <span key={p} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold">{p}</span>
        ))}
      </div>
    </>
  )
}

export function SocialPhone() {
  const [scope, animate] = useAnimate<HTMLElement>()
  const inView = useInView(scope, { once: true, margin: "0px 0px -35% 0px" })
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 1024px)")
  const [state, setState] = useState<State>("idle")

  // Already played this browser session (or reduced motion) → render the final state, no animation.
  useEffect(() => {
    if (reduce || hasSessionFlag(SOCIAL_PLAYED_COOKIE)) setState("final")
  }, [reduce])

  // Wide idle pose: phone centred under the title (its final home is the right column).
  // When the state jumps straight to "final" (repeat session, reduced motion) without ever
  // running the "playing" animation, the centring transform must be cleared explicitly —
  // otherwise the phone stays translated left of its final column position.
  useLayoutEffect(() => {
    if (!wide) return
    const glide = scope.current?.querySelector<HTMLElement>("[data-glide]")
    if (!glide) return
    if (state === "final") {
      glide.style.transform = ""
      return
    }
    if (state !== "idle") return
    const place = () => {
      const stage = scope.current?.querySelector<HTMLElement>("[data-stage]")
      if (stage) glide.style.transform = `translateX(${-stage.clientWidth * 0.25}px)`
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [wide, state, scope])

  // Unmount guard. This is a real-unmount-only ref (set in its own empty-deps effect below),
  // not a value tied to this effect's own cleanup — the effect below intentionally re-runs when
  // `state` flips idle -> playing (via the setState call inside it), and that re-run must NOT be
  // treated as a cancellation of the sequence it just kicked off.
  const unmountedRef = useRef(false)
  useEffect(() => {
    return () => {
      unmountedRef.current = true
    }
  }, [])

  useEffect(() => {
    if (!inView || state !== "idle" || wide === null) return
    setState("playing")
    const run = async () => {
      try {
        await Promise.all([
          animate("[data-title]", { opacity: [0, 1], y: [18, 0] }, { duration: 0.6, ease: EASE_OUT }),
          animate("[data-rise]", { opacity: [0, 1], y: [30, 0] }, { duration: 0.7, delay: 0.15, ease: EASE_OUT }),
        ])
        if (unmountedRef.current) return
        if (wide) {
          const stage = scope.current?.querySelector<HTMLElement>("[data-stage]")
          if (!stage) return
          const shift = stage.clientWidth * 0.25
          // Hold 1s, then glide right while the text slides out from behind the phone.
          // Fire-and-forget: not awaited (it overlaps the glide), but must not surface as an
          // unhandled rejection if it's interrupted by an unmount.
          void (async () => {
            try {
              await animate("[data-text]", { opacity: [0, 1], x: [300, 0], scale: [0.96, 1], filter: ["blur(6px)", "blur(0px)"] }, { duration: 1.25, delay: 1.08, ease: EASE_OUT })
            } catch {
              // Interrupted (e.g. unmount) — nothing to do.
            }
          })()
          await animate("[data-glide]", { x: [-shift, 0] }, { duration: 1.1, delay: 1, ease: EASE_GLIDE })
          if (unmountedRef.current) return
          await animate("[data-phone]", { rotate: [0, 90] }, { duration: 0.9, delay: 0.3, ease: EASE_IN_OUT })
        } else {
          const turned = PHONE.narrow.w + 24
          await Promise.all([
            animate("[data-phone]", { rotate: [0, 90] }, { duration: 0.9, delay: 1, ease: EASE_IN_OUT }),
            animate("[data-phone-wrap]", { height: [PHONE.narrow.h + 24, turned] }, { duration: 0.9, delay: 1, ease: EASE_IN_OUT }),
          ])
          if (unmountedRef.current) return
          await animate("[data-text]", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, ease: EASE_OUT })
        }
        if (unmountedRef.current) return
        setSessionFlag(SOCIAL_PLAYED_COOKIE)
        setState("final")
      } catch {
        // An animation was interrupted (e.g. the component unmounted mid-sequence). There's
        // nothing to recover — the cookie/final state are only ever set on a completed run.
      }
    }
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, state, wide])

  return (
    <section ref={scope} id="social-media" data-social-state={state} className="overflow-hidden px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div data-title className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Included with every film</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Social Media Ready.</h2>
        </div>

        {wide === null ? (
          <div className="h-[32.5rem]" />
        ) : wide ? (
          <div data-stage className="relative mt-10 h-[32.5rem]">
            <div data-text className="absolute top-1/2 left-0 z-0 w-[44%] -translate-y-1/2">
              <Copy />
            </div>
            <div data-glide className="absolute top-1/2 left-3/4 z-10">
              <div data-rise className="-translate-x-1/2 -translate-y-1/2">
                <Phone size={PHONE.wide} />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center">
            <div
              data-phone-wrap
              data-rise
              className="grid place-items-center"
              style={{ height: PHONE.narrow.h + 24, ["--turned-h" as string]: `${PHONE.narrow.w + 24}px` }}
            >
              <Phone size={PHONE.narrow} />
            </div>
            <div data-text className="mt-8 max-w-md text-center [&_div]:justify-center">
              <Copy />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
