import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience, education } from '../data'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <section className="section" id="experience">
      <div className="head"><p className="mono">Work experience</p><h2>Site, studio and screen.</h2></div>
      <div className="timeline" ref={ref}>
        <div className="rail"><motion.i style={{ scaleY: h }} /></div>
        {experience.map((e, i) => (
          <motion.article key={e.role} className="job" initial={{ opacity: 0, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
            <span className="node" />
            <time className="mono">{e.when}</time>
            <h3>{e.role}</h3>
            <p className="org">{e.org}</p>
            <p>{e.text}</p>
            <span className="chip">{e.tag}</span>
          </motion.article>
        ))}
      </div>
      <div className="edu">
        {education.map((d, i) => (
          <motion.div key={d.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <time className="mono">{d.when}</time><h4>{d.title}</h4><p>{d.org}</p><b>{d.note}</b>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
