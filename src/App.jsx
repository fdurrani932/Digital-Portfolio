import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { A, CV, LETTER_PDF, EMAIL, LINKEDIN, PHONE, software, experience, certs, layers, projects } from './data.js'

const rise = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [.2, .7, .2, 1] } } }
const Reveal = ({ children, className, delay = 0 }) => (
  <motion.div className={className} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} transition={{ delay }}>{children}</motion.div>
)
const Eyebrow = ({ n, children }) => <p className="eyebrow"><b>{n}</b> / {children}</p>

/* ---------- Civil vector graphics ---------- */
const Draw = ({ d, delay = 0, ...p }) => (
  <motion.path d={d} fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay, ease: 'easeInOut' }} {...p} />
)
function TrussBridge() {
  const top = 'M20 90 L100 40 L180 90 L260 40 L340 90 L420 40 L500 90 L580 40 L660 90 L740 40 L820 90'
  return (
    <svg viewBox="0 0 840 150" className="truss" stroke="currentColor" strokeWidth="1.6">
      <Draw d="M20 90 H820" /><Draw d={top} delay={.3} /><Draw d="M100 40 H740" delay={.5} />
      <Draw d="M100 40 V90 M260 40 V90 M420 40 V90 M580 40 V90 M740 40 V90" delay={.9} />
      <Draw d="M0 130 H840 M60 90 V130 M780 90 V130" delay={1.2} strokeDasharray="4 4" />
    </svg>
  )
}
const Crane = () => (
  <svg viewBox="0 0 200 240" className="crane" stroke="currentColor" strokeWidth="1.6">
    <Draw d="M60 235 V40 M80 235 V40 M60 60 L80 80 L60 100 L80 120 L60 140 L80 160 L60 180 L80 200 L60 220" />
    <Draw d="M20 40 H190 M20 40 L70 15 L190 40 M70 15 L150 40" delay={.6} />
    <Draw d="M170 40 V110" delay={1.1} /><Draw d="M158 110 H182 V126 H158 Z" delay={1.3} />
  </svg>
)
const Dim = ({ w = 120, label }) => (
  <svg width={w} height="22" className="dim" stroke="currentColor"><path d={`M0 11 H${w} M0 3 V19 M${w} 3 V19`} /><text x={w / 2} y="9" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none">{label}</text></svg>
)

/* ---------- Nav ---------- */
function Nav() {
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [m, setM] = useState(false)
  useEffect(() => { document.body.style.overflow = m ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [m])
  const links = [['skills', 'Build'], ['experience', 'Experience'], ['certs', 'Certificates'], ['letters', 'Letters'], ['contact', 'Contact']]
  return (
    <header className="nav">
      <a href="#top" className="logo" onClick={() => setM(false)}>F<span>.</span>M<span>.</span>D</a>
      <nav className="desk">{links.map(([h, t]) => <a key={h} href={'#' + h}>{t}</a>)}</nav>
      <a className="btn sm" href={CV} download>CV ↓</a>
      <button className={'burger' + (m ? ' open' : '')} onClick={() => setM(!m)} aria-label="Menu" aria-expanded={m}><i /><i /></button>
      <AnimatePresence>{m && (
        <motion.nav className="sheet" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {links.map(([h, t], i) => <motion.a key={h} href={'#' + h} onClick={() => setM(false)} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 * i }}><span>0{i + 2}</span>{t}</motion.a>)}
          <a className="btn" href={CV} download>Download CV ↓</a>
        </motion.nav>)}</AnimatePresence>
      <motion.i className="progress" style={{ scaleX: w }} />
    </header>
  )
}

/* ---------- Hero with X-ray lens ---------- */
function Hero() {
  const ref = useRef(null), touched = useRef(false)
  const setPos = (x, y, r) => { const s = ref.current.style; s.setProperty('--x', x + 'px'); s.setProperty('--y', y + 'px'); if (r) s.setProperty('--r', r + 'px') }
  useEffect(() => {
    const el = ref.current; let raf, t0 = performance.now()
    const tick = (t) => {
      if (!touched.current) { const b = el.getBoundingClientRect(), k = (t - t0) / 1400; setPos(b.width * (.5 + Math.cos(k) * .22), b.height * (.42 + Math.sin(k * 1.3) * .16), Math.min(130, b.width * .27)) }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [])
  const move = (e) => { touched.current = true; const b = ref.current.getBoundingClientRect(); setPos(e.clientX - b.left, e.clientY - b.top, Math.min(150, b.width * .3)) }
  return (
    <section id="top" className="hero grid-bg">
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><b>SHEET 01</b> / CIVIL ENGINEER · UET TAXILA</motion.p>
        <h1>{['FAKHIR', 'MASOOD', 'DURRANI'].map((w, i) => (
          <span key={w} className="mask"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, delay: .15 * i, ease: [.2, .7, .2, 1] }}>{w}</motion.span></span>))}</h1>
        <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}>
          BS Civil Engineering student building fluency across site, design and planning — from Capital Smart City to the contractor’s yard. Move your cursor: the lens shows the engineer behind the drawing.
        </motion.p>
        <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <a className="btn" href={CV} download>Download CV ↓</a><a className="btn ghost" href="#experience">See experience</a>
        </motion.div>
        <Dim w={200} label="" />
      </div>
      <motion.div className="xray" ref={ref} onPointerMove={move} onPointerDown={move} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .3 }}>
<img src={A('/img/hero-xray.jpg')} alt="" className="layer" />
<img src={A('/img/hero-color.jpg')} alt="Fakhir Masood in a white site helmet on a bridge construction site" className="layer reveal" />
        <i className="ring" /><span className="tag">X-RAY · TOUCH OR MOVE</span>
      </motion.div>
      <TrussBridge />
    </section>
  )
}

const Marquee = () => (
  <div className="marquee"><div>{[...software, ...software, ...software].map((s, i) => <span key={i}>{s.n}<em>◆</em></span>)}</div></div>
)

/* ---------- Exploded view ---------- */
function Exploded() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setActive(Math.min(layers.length - 1, Math.max(0, Math.floor(((v - .12) / .76) * layers.length)))))
  const spread = useTransform(p, [.05, .8], [0, 1])
  const rot = useTransform(p, [0, 1], [-30, -52])
  return (
    <section id="skills" ref={ref} className="exploded">
      {[0, 1, 2, 3, 4].map(i => <i key={i} className="snap" style={{ top: `${(.196 + i * .152) * 300}svh` }} />)}
      <div className="sticky grid-bg">
        <div className="ex-copy">
          <Eyebrow n="02">EXPLODED VIEW</Eyebrow>
          <h2>The structure,<br />taken apart.</h2>
          <p className="lede">Scroll to pull a project into its layers. Every layer is a discipline — and the software I use to deliver it.</p>
          <ul className="ex-list">{layers.map((l, i) => (
            <li key={l.k} className={i === active ? 'on' : ''}><span>{String(i + 1).padStart(2, '0')}</span><div><h4>{l.k} <small>{l.s}</small></h4><p>{l.d}</p></div></li>))}</ul>
        </div>
        <div className="stage"><motion.div className="iso" style={{ rotateX: 62, rotateZ: rot }}>
          {layers.map((l, i) => <Slab key={l.k} i={i} spread={spread} on={i === active} label={l.k} />)}
        </motion.div></div>
      </div>
    </section>
  )
}
function Slab({ i, spread, on, label }) {
  const z = useTransform(spread, (s) => i * (10 + s * 78))
  return (
    <motion.div className={'slab s' + i + (on ? ' on' : '')} style={{ z }}>
      <b>{label}</b>
      {i === 0 && <i className="hatch" />}
      {(i === 1 || i === 2) && <div className="cols">{Array.from({ length: 9 }, (_, k) => <u key={k} />)}</div>}
      {i === 3 && <i className="lanes" />}
      {i === 4 && <div className="gantt">{[70, 55, 80, 40, 62].map((w, k) => <u key={k} style={{ width: w + '%', marginLeft: k * 7 + '%' }} />)}</div>}
    </motion.div>
  )
}

/* ---------- Software ---------- */
function Software() {
  return (
    <section className="soft">
      <Reveal><Eyebrow n="03">SOFTWARE EXPERTISE</Eyebrow><h2>Tools of the trade</h2></Reveal>
      <div className="soft-grid">{software.map((s, i) => (
        <Reveal key={s.n} delay={i * .05} className={'chip' + (['PLAXIS', 'Primavera'].includes(s.n) ? ' hot' : '')}><h3>{s.n}</h3><p>{s.t}</p></Reveal>))}</div>
    </section>
  )
}

/* ---------- Experience ---------- */
function Experience({ openCert }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (
    <section id="experience" className="exp" ref={ref}>
      <Reveal><Eyebrow n="04">WORK EXPERIENCE</Eyebrow><h2>Site to screen,<br />step by step.</h2></Reveal>
      <div className="tl"><motion.i className="spine" style={{ scaleY: scrollYProgress }} />
        {experience.map((e, i) => (
          <motion.article key={e.org} className={i % 2 ? 'r' : ''} initial={{ opacity: 0, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }}>
            <i className="node" />
            <time>{e.when}</time><h3>{e.role}</h3><h4>{e.org}</h4><p>{e.body}</p>
            <div className="row"><span className="pill">{e.tag}</span>{e.cert && <button className="link" onClick={() => openCert(certs.find(c => c.id === 'internship') || { img: A('/certs/internship.jpg'), title: 'Internship Certificate', by: e.org })}>View certificate →</button>}</div>
          </motion.article>))}
      </div>
      <div className="edu">
        <Reveal><h3>Education</h3></Reveal>
        {[['In progress', 'BS Civil Engineering', 'University of Engineering & Technology, Taxila'], ['2023', 'Intermediate (HSSC)', 'Cadet College Fateh Jang'], ['2021', 'Matriculation (SSC)', 'Cadet College Fateh Jang']].map(([y, a, b], i) => (
          <Reveal key={y} delay={i * .1} className="edu-row"><span>{y}</span><strong>{a}</strong><em>{b}</em></Reveal>))}
      </div>
      <div className="proj">{projects.map((p, i) => (
        <Reveal key={p.n} delay={i * .12} className="card"><span>{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></Reveal>))}</div>
    </section>
  )
}

/* ---------- Certificates carousel ---------- */
function Certs({ openCert }) {
  const tr = useRef(null)
  const go = (d) => tr.current.scrollBy({ left: d * tr.current.clientWidth * .6, behavior: 'smooth' })
  return (
    <section id="certs" className="certs">
      <Reveal><Eyebrow n="05">CERTIFICATIONS</Eyebrow><div className="head"><h2>Credentials, on record.</h2>
        <div className="arrows"><button onClick={() => go(-1)} aria-label="Previous">←</button><button onClick={() => go(1)} aria-label="Next">→</button></div></div></Reveal>
      <div className="track" ref={tr}>{certs.map((c, i) => (
        <motion.button key={c.id} className="cert" onClick={() => openCert(c)} initial={{ opacity: 0, y: 60, rotateY: -18 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * .08, duration: .7 }} whileHover={{ y: -10, rotate: -1 }}>
          <img src={c.img} alt={c.title + ' certificate'} loading="lazy" /><div><small>{c.note}</small><h3>{c.title}</h3><p>{c.by}</p></div></motion.button>))}</div>
    </section>
  )
}

/* ---------- Letters ---------- */
function Letters({ openCert }) {
  const items = [
    { img: A('/certs/internship.jpg'), k: 'Internship Certificate', t: 'Hazrat Shoaib Govt. Contractor', d: 'Certified for 42 days of dedication, hard work, discipline and a strong willingness to learn.', cta: () => openCert({ img: A('/certs/internship.jpg'), title: 'Internship Certificate', by: 'Hazrat Shoaib Govt. Contractor, Dir Lower' }), l: 'View full size' },
    { img: A('/certs/letter-1.jpg'), k: 'Motivation Letter', t: 'Letter of leadership', d: 'An application showing communication, organisation and a record of volunteering and leading college events.', href: LETTER_PDF, l: 'Open PDF' },
  ]
  return (
    <section id="letters" className="letters grid-bg">
      <Reveal><Eyebrow n="06">LETTERS & RECOGNITION</Eyebrow><h2>In their words, and mine.</h2></Reveal>
      {items.map((it, i) => (
        <motion.div key={it.k} className={'letter' + (i ? ' flip' : '')} initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .9 }}>
          <motion.img src={it.img} alt={it.k} whileHover={{ scale: 1.03, rotate: i ? 1 : -1 }} />
          <div><small>{it.k}</small><h3>{it.t}</h3><p>{it.d}</p>{it.href ? <a className="btn" href={it.href} target="_blank" rel="noreferrer">{it.l} ↗</a> : <button className="btn" onClick={it.cta}>{it.l}</button>}</div>
        </motion.div>))}
    </section>
  )
}

/* ---------- Gallery parallax + Contact ---------- */
function Band() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [-60, 60]), y2 = useTransform(scrollYProgress, [0, 1], [60, -60])
  return (
    <section className="band" ref={ref}>
<motion.img style={{ y: y1 }} src={A('/img/survey.jpg')} alt="Surveyors with a level on a bridge site" />
<motion.img style={{ y: y2 }} src={A('/img/blueprint.jpg')} alt="Engineers reviewing floor plans on site" />
<motion.img style={{ y: y1 }} src={A('/img/office.jpg')} alt="Fakhir at his desk in a hi-vis vest" />
      <Crane />
    </section>
  )
}
function Contact() {
  return (
    <section id="contact" className="contact grid-bg">
      <Reveal><Eyebrow n="07">CONTACT</Eyebrow><h2>Let’s build<br />something that stands.</h2>
        <p className="lede">Open to internships, graduate roles and design work. Grab my CV or reach out directly.</p>
        <div className="cta"><a className="btn" href={CV} download>Download CV ↓</a><a className="btn ghost" href={'mailto:' + EMAIL}>{EMAIL}</a><a className="btn ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
        <p className="mono">{PHONE} · Hyderabad, Sindh</p></Reveal>
      <footer>© {new Date().getFullYear()} Fakhir Masood Durrani</footer>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return (
    <>
      <Nav /><Hero /><Marquee /><Exploded /><Software /><Experience openCert={setOpen} /><Certs openCert={setOpen} /><Letters openCert={setOpen} /><Band /><Contact />
      <AnimatePresence>{open && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
          <motion.img src={open.img} alt={open.title} initial={{ scale: .85 }} animate={{ scale: 1 }} exit={{ scale: .9 }} /><p>{open.title} — {open.by} · Esc to close</p>
        </motion.div>)}</AnimatePresence>
    </>
  )
}
