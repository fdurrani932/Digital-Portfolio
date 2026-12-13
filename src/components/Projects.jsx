import { motion } from 'framer-motion'
import { projects } from '../data'

const draw = { hidden: { pathLength: 0 }, show: (d = 0) => ({ pathLength: 1, transition: { duration: 2.2, delay: d, ease: 'easeInOut' } }) }

function Truss() {
  return (
    <motion.svg viewBox="0 0 400 140" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }} className="vec" aria-hidden="true">
      <motion.path variants={draw} d="M20 90 H380 M20 90 L70 40 L120 90 L170 40 L220 90 L270 40 L320 90 L370 40 M70 40 H370" />
      <motion.path variants={draw} custom={0.6} d="M20 90 L70 40 M120 90 L170 40 M220 90 L270 40 M320 90 L370 40 M20 90 V125 M380 90 V125" className="thin" />
    </motion.svg>
  )
}
function Hydraulic() {
  return (
    <motion.svg viewBox="0 0 400 140" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }} className="vec" aria-hidden="true">
      <motion.path variants={draw} d="M10 100 H150 M250 100 H390" />
      <motion.path variants={draw} custom={0.4} d="M150 100 L200 100 L250 100" className="thin" />
      <motion.g animate={{ rotate: [0, -24, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '150px', originY: '100px', transformBox: 'view-box' }}><motion.path variants={draw} d="M150 100 L200 100 M150 100 V94 H200" /></motion.g>
      <motion.path variants={draw} custom={0.8} d="M170 130 V108 M160 130 H180 M165 118 H175" className="thin" />
    </motion.svg>
  )
}

export default function Projects() {
  const art = [<Hydraulic key="h" />, <Truss key="t" />]
  return (
    <section className="section" id="projects">
      <div className="head"><p className="mono">Projects</p><h2>Physics you can load-test.</h2></div>
      <div className="proj-grid">
        {projects.map((p, i) => (
          <article className="proj" key={p.name}>
            {art[i]}
            <h3>{p.name}</h3><p className="law">{p.law}</p><p>{p.text}</p>
          </article>
        ))}
        <figure className="field"><img src="/img/field-blueprint.jpg" alt="Engineers reading a floor plan on site" loading="lazy" /><figcaption>Reading drawings against the ground, the part of the job I like most.</figcaption></figure>
      </div>
    </section>
  )
}
