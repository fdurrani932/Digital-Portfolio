import { CV, EMAIL, PHONE, LINKEDIN } from '../data'
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <img src="/img/field-survey.jpg" alt="" className="bgimg" loading="lazy" />
      <div className="inner">
        <h2>Need a drawing set, or a hand on site?</h2>
        <p>Open to internships, site roles and design work. Everything on this page is in the CV.</p>
        <div className="cta">
          <a className="btn solid big" href={CV} download>Download CV (PDF)</a>
          <a className="btn" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="mono small">{PHONE} · Hyderabad, Sindh</p>
      </div>
    </section>
  )
}
