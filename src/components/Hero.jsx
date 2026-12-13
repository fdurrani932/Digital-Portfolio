import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CV } from '../data'

export default function Hero() {
  const frame = useRef(null)
  const [r, setR] = useState(0)
  const target = useRef({ x: 50, y: 40, r: 0 })
  const cur = useRef({ x: 50, y: 40, r: 0 })
  const { scrollY } = useScroll()
  const lift = useTransform(scrollY, [0, 600], [0, -80])

  useEffect(() => {
    const el = frame.current
    let raf
    const loop = () => {
      const c = cur.current, t = target.current
      c.x += (t.x - c.x) * 0.16; c.y += (t.y - c.y) * 0.16; c.r += (t.r - c.r) * 0.12
      el.style.setProperty('--x', c.x + '%'); el.style.setProperty('--y', c.y + '%'); el.style.setProperty('--r', c.r + 'px')
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  const move = (e) => {
    const b = frame.current.getBoundingClientRect()
    target.current = { x: ((e.clientX - b.left) / b.width) * 100, y: ((e.clientY - b.top) / b.height) * 100, r: 150 }
  }
  const leave = () => { target.current.r = 0 }
  // touch / no-hover devices: auto sweep so the reveal is still discovered
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return
    let a = 0
    const id = setInterval(() => { a += 0.05; target.current = { x: 50 + Math.sin(a) * 25, y: 38 + Math.cos(a * 1.3) * 18, r: 120 } }, 40)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.p className="mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>Civil Engineering · UET Taxila</motion.p>
        <h1 aria-label="Fakhir Masood Durrani">
          {['FAKHIR', 'MASOOD', 'DURRANI'].map((w, i) => (
            <span className="line" key={w}><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span></span>
          ))}
        </h1>
        <motion.p className="lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          I draw structures in AutoCAD, Revit and Civil 3D, and I have spent a summer on a live government contracting site. Move your cursor over the portrait to see the engineer under the desk job.
        </motion.p>
        <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <a className="btn solid" href={CV} download>Download CV</a>
          <a className="btn" href="#experience">See my experience</a>
        </motion.div>
      </div>
      <motion.div className="xray" ref={frame} onPointerMove={move} onPointerLeave={leave} style={{ y: lift }}>
        <img src="/img/hero-site.jpg" alt="Fakhir at his desk wearing a hi-vis vest" className="base" />
        <img src="/img/hero-helmet.jpg" alt="Fakhir on a bridge site in a hard hat" className="reveal" />
        <span className="ring" aria-hidden="true" />
        <span className="tag t1 mono">ENGINEER · ON SITE</span>
        <span className="tag t2 mono">DESK · REVIT / CAD</span>
      </motion.div>
      <a className="scroll-hint mono" href="#explode">scroll to take it apart</a>
    </section>
  )
}
