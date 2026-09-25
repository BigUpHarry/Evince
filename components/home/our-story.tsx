"use client"

import { Fragment, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { STORY, pieces, isSpace, wordCount, type Mark, type Token } from "@/lib/our-story"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

const MARK_STYLE: Record<Mark, { image: string; size: [string, string]; position: string }> = {
  teal: { image: "linear-gradient(var(--primary), var(--primary))", size: ["0% 2px", "100% 2px"], position: "0 100%" },
  butter: { image: "linear-gradient(rgba(255,220,124,.6), rgba(255,220,124,.6))", size: ["0% 40%", "100% 40%"], position: "0 88%" },
}

function Highlight({ mark, progress, range, children }: { mark: Mark; progress: MotionValue<number>; range: [number, number]; children: React.ReactNode }) {
  const s = MARK_STYLE[mark]
  const backgroundSize = useTransform(progress, range, s.size)
  return (
    <motion.span style={{ backgroundImage: s.image, backgroundRepeat: "no-repeat", backgroundPosition: s.position, backgroundSize }}>
      {children}
    </motion.span>
  )
}

function Paragraph({ tokens }: { tokens: Token[] }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const progress = reduce ? undefined : scrollYProgress
  const total = wordCount(tokens)
  let index = 0

  return (
    <p ref={ref} className="text-xl leading-snug text-foreground md:text-[1.7rem]">
      {tokens.map((token, ti) => {
        const start = index
        const inner = pieces(token.text).map((piece, pi) => {
          if (isSpace(piece) || !progress) return <Fragment key={pi}>{piece}</Fragment>
          const i = index++
          return <Word key={pi} progress={progress} range={[i / total, (i + 1) / total]}>{piece}</Word>
        })
        if (!progress) index += pieces(token.text).filter((p) => !isSpace(p)).length
        if (!token.mark) return <Fragment key={ti}>{inner}</Fragment>
        if (!progress) {
          const s = MARK_STYLE[token.mark]
          return (
            <span key={ti} style={{ backgroundImage: s.image, backgroundRepeat: "no-repeat", backgroundPosition: s.position, backgroundSize: s.size[1] }}>
              {inner}
            </span>
          )
        }
        return (
          <Highlight key={ti} mark={token.mark} progress={progress} range={[start / total, index / total]}>
            {inner}
          </Highlight>
        )
      })}
    </p>
  )
}

export function OurStory() {
  return (
    <section className="bg-surface-seam px-6 py-24 md:py-36">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="mb-14 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our Story</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Why Evince Exists</h2>
        </ScrollReveal>
        <div className="space-y-8 text-center">
          {STORY.map((tokens, i) => <Paragraph key={i} tokens={tokens} />)}
        </div>
      </div>
    </section>
  )
}
