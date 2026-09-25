"use client"

import { useEffect, useRef } from "react"
import {
  LEAF_COLORS, GUST_MAX_S, type Leaf,
  spawnLeaves, stepLeaf, isLeafGone, wipeProgress, leafCountFor, scaleFor,
} from "@/lib/leaf-physics"

function drawLeaf(ctx: CanvasRenderingContext2D, leaf: Leaf) {
  const face = Math.cos(leaf.flip)
  const [front, back] = LEAF_COLORS[leaf.color]
  const s = leaf.size
  ctx.save()
  ctx.translate(leaf.x, leaf.y)
  ctx.rotate(leaf.rot)
  ctx.scale(1, Math.max(0.08, Math.abs(face))) // 3D flip
  ctx.beginPath()
  ctx.moveTo(-s, 0)
  ctx.bezierCurveTo(-s * 0.5, -s * (0.55 + leaf.curl * 0.2), s * 0.45, -s * 0.6, s, 0)
  ctx.bezierCurveTo(s * 0.45, s * 0.6, -s * 0.5, s * (0.55 - leaf.curl * 0.2), -s, 0)
  ctx.closePath()
  ctx.fillStyle = face > 0 ? front : back
  ctx.fill()
  ctx.strokeStyle = `rgba(255,255,255,${face > 0 ? 0.35 : 0.15})` // midrib
  ctx.lineWidth = 0.9
  ctx.beginPath()
  ctx.moveTo(-s * 0.85, 0)
  ctx.lineTo(s * 0.9, 0)
  ctx.stroke()
  ctx.strokeStyle = back // stem
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(-s, 0)
  ctx.lineTo(-s * 1.35, s * 0.12)
  ctx.stroke()
  ctx.restore()
}

export function LeafGust({ onWipe, onDone }: { onWipe: (progress: number) => void; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onWipeRef = useRef(onWipe)
  const onDoneRef = useRef(onDone)
  onWipeRef.current = onWipe
  onDoneRef.current = onDone

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) {
      onDoneRef.current()
      return
    }
    const W = window.innerWidth
    const H = window.innerHeight
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const scale = scaleFor(W)
    const leaves = spawnLeaves(leafCountFor(W), W, H)
    const start = performance.now()
    let last = start
    let raf = 0

    const frame = (now: number) => {
      const t = (now - start) / 1000
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, W, H)
      let alive = 0
      for (const leaf of leaves) {
        stepLeaf(leaf, t, dt, scale)
        if (!isLeafGone(leaf, W, H)) {
          alive++
          if (t >= leaf.delay) drawLeaf(ctx, leaf)
        }
      }
      const wipe = wipeProgress(t)
      onWipeRef.current(wipe)
      if (t < GUST_MAX_S && (alive > 0 || wipe < 1)) raf = requestAnimationFrame(frame)
      else onDoneRef.current()
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[101] h-full w-full" />
}
