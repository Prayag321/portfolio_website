'use client'

import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import ScrollyCanvas from './ScrollyCanvas'
import Overlay from './Overlay'
import './Scrolly.css'

export default function ScrollySection() {
  const containerRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={containerRef}
      className="scrolly-stage"
      aria-label="Interactive portrait scroll sequence"
    >
      <div className="scrolly-sticky">
        <ScrollyCanvas scrollYProgress={scrollYProgress} />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </section>
  )
}
