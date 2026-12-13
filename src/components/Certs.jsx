import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { certs } from '../data'

export default function Certs() {
  const track = useRef(null)
  const [w, setW] = useState(0)
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const m = () => setW(track.current.scrollWidth - track.current.parentElement.offsetWidth)
    m(); window.addEventListener('resize', m); return () => window.removeEventListener('resize', m)
  }, [])
  return (
    <section className="section certs" id="certifications">
      <div className="head"><p className="mono">Certifications</p><h2>Six certificates. Drag to browse, click to inspect.</h2></div>
      <div className="viewport" tabIndex={0}>
        <motion.div className="track" ref={track} drag="x" dragConstraints={{ left: -w - 24, right: 0 }} dragElastic={0.08}>
          {certs.map((c, i) => (
            <motion.button key={c.title} className="cert" onClick={() => setOpen(c)} whileHover={{ y: -10, rotate: i % 2 ? 1 : -1 }} aria-label={`Open ${c.title}`}>
              <img src={c.img} alt={`${c.title} certificate`} draggable="false" loading="lazy" />
              <span className="mono">{c.when}</span><strong>{c.title}</strong><em>{c.by}</em>
            </motion.button>
          ))}
        </motion.div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <motion.img initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={open.img} alt={open.title} />
          <button className="btn solid" onClick={() => setOpen(null)}>Close</button>
          {open.pdf && <a className="btn" href={open.pdf} download onClick={(e) => e.stopPropagation()}>Download PDF</a>}
        </div>
      )}
    </section>
  )
}
