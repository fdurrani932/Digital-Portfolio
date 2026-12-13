import { motion } from 'framer-motion'

export default function Letters() {
  return (
    <section className="section letters" id="letters">
      <div className="head"><p className="mono">On the record</p><h2>Proof from site, and in my own words.</h2></div>
      <div className="letter-grid">
        <motion.figure initial={{ opacity: 0, rotate: -3, y: 50 }} whileInView={{ opacity: 1, rotate: -1.5, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <img src="/img/cert-internship.jpg" alt="Internship certificate from Hazrat Shoaib Govt. Contractor" loading="lazy" />
          <figcaption><b>Internship Certificate</b>Hazrat Shoaib Govt. Contractor, Dir Lower. 42 days, 17 Aug – 29 Sep 2026. Praised for dedication, hard work, discipline and willingness to learn.</figcaption>
        </motion.figure>
        <motion.figure initial={{ opacity: 0, rotate: 3, y: 50 }} whileInView={{ opacity: 1, rotate: 1.5, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }}>
          <img src="/img/letter-motivation.jpg" alt="Motivation letter" loading="lazy" />
          <figcaption><b>Motivation Letter</b>Written for a society presidency: leadership in college events, drama and sports, and a habit of showing up to help. <a href="/docs/Motivation-Letter.pdf" download>Download the letter</a></figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
