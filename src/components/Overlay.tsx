'use client'

import { motion, useTransform, type MotionValue } from 'framer-motion'
import { ArrowRight, Globe } from './icons'
import {
  climaxScrollContent,
  heroContent,
  midScrollContent,
  siteMeta,
} from '@/data/portfolio'

interface OverlayProps {
  scrollYProgress: MotionValue<number>
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Stage 1: Hero Opening (0% -> 25%)
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0])
  const stage1Y = useTransform(scrollYProgress, [0, 0.25], [0, -48])
  const stage1Pointer = useTransform(scrollYProgress, (v) => (v < 0.23 ? 'auto' : 'none'))

  // Stage 2: Production Impact + Glass Stat Cards (26% -> 57%)
  const stage2Opacity = useTransform(
    scrollYProgress,
    [0.24, 0.33, 0.47, 0.57],
    [0, 1, 1, 0],
  )
  const stage2Y = useTransform(
    scrollYProgress,
    [0.24, 0.33, 0.47, 0.57],
    [44, 0, 0, -44],
  )

  // Stage 3: Final Climax (58% -> 100%, holds cleanly on frame_103 from 85% -> 100%)
  const stage3Opacity = useTransform(scrollYProgress, [0.56, 0.66, 1], [0, 1, 1])
  const stage3Y = useTransform(scrollYProgress, [0.56, 0.66, 1], [44, 0, 0])
  const stage3Pointer = useTransform(scrollYProgress, (v) => (v > 0.6 ? 'auto' : 'none'))

  const scrubScaleX = useTransform(scrollYProgress, [0, 0.85, 1], [0, 1, 1])

  return (
    <div className="scrolly__overlay">
      {/* Stage 1: Hero Opening */}
      <motion.div
        className="overlay__stage overlay__stage--hero"
        style={{ opacity: stage1Opacity, y: stage1Y, pointerEvents: stage1Pointer }}
      >
        <div className="hero__lead">
          <p className="hero__note">
            <Globe className="hero__note-icon" />
            <span>{siteMeta.locationNote}</span>
          </p>

          <h1 className="hero__title">
            {heroContent.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block">
              {heroContent.headlineLastPrefix}
              <em>{heroContent.headlineItalicWord}</em>
            </span>
          </h1>

          <p className="hero__sub">{heroContent.subheadline}</p>

          <div className="hero__cta">
            <a className="btn btn--flame hero__go" href={heroContent.ctaHref}>
              {heroContent.ctaLabel}
              <span className="btn__dot" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>

        <div className="hero__foot">
          <span className="hero__watermark" aria-hidden="true">
            {siteMeta.watermark}
          </span>
          <span className="hero__scroll-cue">Scroll down ↓</span>
        </div>
      </motion.div>

      {/* Stage 2: Production Impact & Stat Cards */}
      <motion.div
        className="overlay__stage overlay__stage--mid"
        style={{ opacity: stage2Opacity, y: stage2Y }}
      >
        <div className="mid__block">
          <span className="stage__eyebrow">{midScrollContent.eyebrow}</span>
          <h2 className="stage__title">{midScrollContent.title}</h2>
          <p className="stage__copy">{midScrollContent.copy}</p>

          <ul className="hero__stats">
            {midScrollContent.stats.map((stat) => (
              <li key={stat.label} className="stat">
                <span className="stat__mark" aria-hidden="true">
                  *
                </span>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
                <span className="stat__rule" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Stage 3: Final Frame Hold & Scroll-Down Handoff */}
      <motion.div
        className="overlay__stage overlay__stage--climax"
        style={{ opacity: stage3Opacity, y: stage3Y, pointerEvents: stage3Pointer }}
      >
        <div className="climax__block">
          <span className="stage__eyebrow">{climaxScrollContent.eyebrow}</span>
          <h2 className="stage__title">{climaxScrollContent.title}</h2>
          <p className="stage__copy">{climaxScrollContent.copy}</p>

          <div className="stage3__actions">
            <a className="btn btn--flame hero__go" href={climaxScrollContent.ctaHref}>
              {climaxScrollContent.ctaLabel}
              <span className="btn__dot" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
            <span className="hero__scroll-cue">Keep scrolling for details ↓</span>
          </div>
        </div>

        <div className="hero__foot">
          <aside className="hero__ghost" aria-hidden="true">
            <div className="ghost__row">
              <div className="ghost__bars">
                {climaxScrollContent.ghostBars.map((height, idx) => (
                  <span key={idx} style={{ height: `${height}%` }} />
                ))}
              </div>
              <p className="ghost__kpi">
                <strong>{climaxScrollContent.ghostKpiValue}</strong>
                {climaxScrollContent.ghostKpiLabel.split('\n').map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </aside>
        </div>
      </motion.div>

      {/* Hairline bottom scrub progress bar */}
      <div className="scrolly__progress" aria-hidden="true">
        <motion.span style={{ scaleX: scrubScaleX }} />
      </div>
    </div>
  )
}
