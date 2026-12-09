'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, type MotionValue } from 'framer-motion'

const FRAME_COUNT = 104
const REDUCED_MOTION_FRAME = 103
// Finish scrubbing all 104 frames by 85% scroll so frame_103 holds cleanly before unpinning
const ANIMATION_END_PROGRESS = 0.85

function getFramePath(index: number): string {
  return `/sequence/frame_${String(index).padStart(3, '0')}.webp`
}

interface ScrollyCanvasProps {
  scrollYProgress: MotionValue<number>
}

export default function ScrollyCanvas({ scrollYProgress }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: FRAME_COUNT }, () => null),
  )
  const currentFrameRef = useRef<number>(0)
  const rafRef = useRef<number | null>(null)
  const reducedMotionRef = useRef<boolean>(false)

  const [loadedCount, setLoadedCount] = useState(0)
  const [ready, setReady] = useState(false)

  const drawFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let img = imagesRef.current[targetIndex]
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let fallback = targetIndex; fallback >= 0; fallback -= 1) {
        const candidate = imagesRef.current[fallback]
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          img = candidate
          break
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const isDesktop = window.innerWidth >= 1024

    // Wide hero portrait scaling across laptops and large PC monitors without face cropping
    const scale = isDesktop
      ? Math.min(Math.max((ch * 1.1) / ih, (cw * 0.64) / iw), (ch * 1.24) / ih)
      : Math.min((ch * 0.72) / ih, (cw * 0.98) / iw)

    const dw = iw * scale
    const dh = ih * scale

    const dx = isDesktop
      ? cw - dw * 0.96
      : (cw - dw) * 0.5

    const dy = isDesktop
      ? (ch - dh) * 0.36
      : Math.max(ch * 0.06, (ch - dh) * 0.16)

    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, dw, dh)

    // Gradual, subtle S-curve edge melt so there is no harsh seam or heavy vignette
    ctx.globalCompositeOperation = 'destination-in'

    const leftFadeWidth = isDesktop ? dw * 0.42 : dw * 0.14
    const leftGrad = ctx.createLinearGradient(dx, 0, dx + leftFadeWidth, 0)
    leftGrad.addColorStop(0, 'rgba(0, 0, 0, 0)')
    leftGrad.addColorStop(0.25, 'rgba(0, 0, 0, 0.14)')
    leftGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.46)')
    leftGrad.addColorStop(0.75, 'rgba(0, 0, 0, 0.82)')
    leftGrad.addColorStop(1, 'rgba(0, 0, 0, 1)')
    ctx.fillStyle = leftGrad
    ctx.fillRect(0, 0, cw, ch)

    // Soft right-edge melt only when the image's right border sits inside the viewport
    if (dx + dw < cw - 2) {
      const rightGrad = ctx.createLinearGradient(dx + dw * 0.86, 0, dx + dw, 0)
      rightGrad.addColorStop(0, 'rgba(0, 0, 0, 1)')
      rightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = rightGrad
      ctx.fillRect(0, 0, cw, ch)
    }

    // Subtle bottom floor blend (and gentle top melt only on stacked mobile layout)
    if (!isDesktop) {
      const topGrad = ctx.createLinearGradient(0, dy, 0, dy + dh * 0.1)
      topGrad.addColorStop(0, 'rgba(0, 0, 0, 0)')
      topGrad.addColorStop(1, 'rgba(0, 0, 0, 1)')
      ctx.fillStyle = topGrad
      ctx.fillRect(0, 0, cw, ch)
    }

    const bottomFadeStart = isDesktop ? dy + dh * 0.86 : dy + dh * 0.72
    const bottomGrad = ctx.createLinearGradient(0, bottomFadeStart, 0, dy + dh)
    bottomGrad.addColorStop(0, 'rgba(0, 0, 0, 1)')
    bottomGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.62)')
    bottomGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = bottomGrad
    ctx.fillRect(0, 0, cw, ch)

    ctx.globalCompositeOperation = 'source-over'
  }, [])

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = container.clientWidth
    const height = container.clientHeight

    if (width === 0 || height === 0) return

    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    drawFrame(currentFrameRef.current)
  }, [drawFrame])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotionRef.current = mediaQuery.matches
    if (mediaQuery.matches) {
      currentFrameRef.current = REDUCED_MOTION_FRAME
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches
      if (event.matches) {
        currentFrameRef.current = REDUCED_MOTION_FRAME
        drawFrame(REDUCED_MOTION_FRAME)
      }
    }

    mediaQuery.addEventListener('change', handleMotionChange)
    return () => mediaQuery.removeEventListener('change', handleMotionChange)
  }, [drawFrame])

  useEffect(() => {
    syncCanvasSize()
    const observer = new ResizeObserver(syncCanvasSize)
    if (containerRef.current) {
      observer.observe(containerRef.current)
    }
    return () => observer.disconnect()
  }, [syncCanvasSize])

  useEffect(() => {
    let isCancelled = false

    const loadFrame = (index: number) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = getFramePath(index)

      const onSettle = () => {
        if (isCancelled) return
        imagesRef.current[index] = img
        setLoadedCount((prev) => prev + 1)

        if (index === currentFrameRef.current) {
          setReady(true)
          drawFrame(index)
        }
      }

      img.onload = onSettle
      img.onerror = () => {
        if (!isCancelled) {
          setLoadedCount((prev) => prev + 1)
        }
      }
    }

    const priorityIndex = reducedMotionRef.current ? REDUCED_MOTION_FRAME : 0
    loadFrame(priorityIndex)

    for (let i = 0; i < FRAME_COUNT; i += 1) {
      if (i !== priorityIndex) {
        loadFrame(i)
      }
    }

    return () => {
      isCancelled = true
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [drawFrame])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotionRef.current) return

    const normalized = Math.min(1, Math.max(0, latest / ANIMATION_END_PROGRESS))
    const nextIndex = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(normalized * (FRAME_COUNT - 1))),
    )

    if (nextIndex === currentFrameRef.current) return
    currentFrameRef.current = nextIndex

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
    }

    rafRef.current = requestAnimationFrame(() => {
      drawFrame(nextIndex)
      rafRef.current = null
    })
  })

  const progressPct = Math.round((loadedCount / FRAME_COUNT) * 100)

  return (
    <div ref={containerRef} className="scrolly__media">
      <canvas
        ref={canvasRef}
        className={`scrolly__canvas ${ready ? 'is-ready' : ''}`}
        aria-hidden="true"
      />
      <div className="scrolly__scrim" aria-hidden="true" />
      <div className="scrolly__rules" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      {loadedCount < FRAME_COUNT && (
        <div className="scrolly__loader" aria-live="polite">
          <span>Preloading frames</span>
          <strong>{progressPct}%</strong>
        </div>
      )}
    </div>
  )
}
