import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { layers } from '../data'

export default function Exploded() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const spread = useTransform(p, [0.08, 0.7], [0, 1])
  const rot = useTransform(p, [0, 0.8], [0, -8])
  const [active, setActive] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setActive(Math.min(3, Math.max(0, Math.floor((v - 0.1) / 0.17)))))

  // each layer travels a different distance when spread goes 0 -> 1
  const dist = [-210, -70, 70, 210]
  const ys = dist.map((d) => useTransform(spread, [0, 1], [0, d]))
  const labelOp = useTransform(spread, [0.5, 1], [0, 1])

  return (
    <section className="explode" id="explode" ref={ref}>
      <div className="stick">
        <div className="explode-copy">
          <p className="mono">Exploded view</p>
          <h2>How I think about a structure: one layer at a time.</h2>
          <ul className="layer-list">
            {layers.map((l, i) => (
              <li key={l.id} className={i === active ? 'on' : ''}>
                <strong>{l.name}</strong><span>{l.tool} — {l.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <motion.svg className="exp-svg" viewBox="-300 -330 600 640" style={{ rotate: rot }} role="img" aria-label="Exploded isometric building: roof, slab, columns and foundation separate as you scroll">
          {/* ground / foundation */}
          <motion.g style={{ y: ys[3] }} className={active === 3 ? 'lyr on' : 'lyr'}>
            <path d="M-170 150 L0 235 L170 150 L0 65 Z" />
            <path d="M-170 150 L-170 175 L0 260 L0 235 M170 150 L170 175 L0 260" />
            <path d="M-100 150 L0 200 L100 150 M-60 130 L60 190 M60 130 L-60 190" className="thin" />
          </motion.g>
          {/* columns */}
          <motion.g style={{ y: ys[2] }} className={active === 2 ? 'lyr on' : 'lyr'}>
            {[[-110, 115], [110, 115], [0, 160], [0, 70]].map(([x, y]) => (
              <g key={x + '_' + y}><path d={`M${x - 9} ${y - 85} V${y} M${x + 9} ${y - 85} V${y}`} /><path d={`M${x - 9} ${y - 85} L${x} ${y - 80} L${x + 9} ${y - 85}`} className="thin" /></g>
            ))}
            <path d="M-110 30 L0 85 L110 30 M-110 30 L0 -25 L110 30" className="thin dash" />
          </motion.g>
          {/* slab */}
          <motion.g style={{ y: ys[1] }} className={active === 1 ? 'lyr on' : 'lyr'}>
            <path d="M-150 -30 L0 45 L150 -30 L0 -105 Z" />
            <path d="M-150 -30 V-10 L0 65 V45 M150 -30 V-10 L0 65" />
            <path d="M-75 -67 L75 8 M-75 8 L75 -67 M0 -105 L0 45" className="thin dash" />
          </motion.g>
          {/* roof */}
          <motion.g style={{ y: ys[0] }} className={active === 0 ? 'lyr on' : 'lyr'}>
            <path d="M-150 -30 L0 -105 L150 -30 L0 -180 Z" />
            <path d="M-150 -30 L0 45 L150 -30 M0 45 V-180" className="thin" />
            <path d="M-60 -50 L-60 -100 L-20 -120 L-20 -70 Z" className="thin" />
          </motion.g>
          {/* dimension callouts */}
          <motion.g style={{ opacity: labelOp }} className="dims">
            {layers.map((l, i) => {
              const y0 = [-90, -30, 60, 160][i]
              return (
                <g key={l.id}>
                  <motion.line x1="175" x2="265" y1={y0} y2={y0} style={{ y: ys[i] }} />
                  <motion.text x="272" y={y0 + 4} style={{ y: ys[i] }}>{l.tool}</motion.text>
                </g>
              )
            })}
          </motion.g>
        </motion.svg>
      </div>
    </section>
  )
}
