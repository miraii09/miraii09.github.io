import { ext } from '../ext.js'
import { useState } from 'react'
import { profile } from '../data/profile.js'
import { CopyEmail } from '../components/Contact.jsx'

// The letter from the template's contact page. There is no server, so the
// button opens the visitor's own email app with the letter already written.
export default function Contact({ lang, t }) {
  const [f, setF] = useState({ name: '', company: '', reason: 'subject', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const reasons = { subject: t.rSubject, interview: t.rInterview, other: t.rOther }
  const today = new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  const send = (e) => {
    e.preventDefault()
    const subject = `${reasons[f.reason]} – ${f.company || f.name || 'Portfolio'}`
    const body = `${f.message}\n\n${f.name}${f.company ? ' – ' + f.company : ''}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="contact-page">
      <h1 className="page-title stage-title">{t.contactTitle}</h1>
      <div className="desk">
        <form className="paper" onSubmit={send} aria-label={t.contactTitle}>
          <div className="paper-head">
            <span className="mono-logo" aria-hidden="true">AN</span>
            <div>
              <b>Almia Nour</b>
              <span>{profile.headline[lang]}</span>
              <span>{profile.email}</span>
            </div>
          </div>
          <p className="date">{today}</p>
          <p className="paper-greet">{lang === 'fr' ? 'Chère Almia,' : 'Dear Almia,'}</p>
          <fieldset>
            <legend>{t.reason}</legend>
            {Object.entries(reasons).map(([k, label]) => (
              <label key={k} className="check"><input type="radio" name="reason" value={k} checked={f.reason === k} onChange={set('reason')} /> {label}</label>
            ))}
          </fieldset>
          <label className="line"><span>{t.yourName}</span><input id="c-name" value={f.name} onChange={set('name')} autoComplete="name" required /></label>
          <label className="line"><span>{t.company}</span><input id="c-company" value={f.company} onChange={set('company')} autoComplete="organization" /></label>
          <label className="area"><span>{t.message}</span><textarea id="c-message" rows={5} value={f.message} onChange={set('message')} required /></label>
          <div className="row">
            <button className="btn" type="submit">{t.sendMail}</button>
            <CopyEmail t={t} />
          </div>
          <p className="small">{t.mailNote} {profile.email}</p>
        </form>
        <aside className="ticket" aria-label={t.ticket}>
          <p className="t-head">{t.ticket}</p>
          <dl>
            <div><dt>{lang === 'fr' ? 'Candidate' : 'Candidate'}</dt><dd>Almia Nour</dd></div>
            <div><dt>{lang === 'fr' ? 'Stage' : 'Internship'}</dt><dd>PFE · {lang === 'fr' ? '4 à 6 mois' : '4 to 6 months'}</dd></div>
            <div><dt>{lang === 'fr' ? 'Début' : 'Start'}</dt><dd>{lang === 'fr' ? 'février 2027' : 'February 2027'}</dd></div>
            <div><dt>{lang === 'fr' ? 'Université' : 'Uni'}</dt><dd>ISG Tunis</dd></div>
          </dl>
          <img src="./media/qr.png" alt={lang === 'fr' ? 'QR code vers ce portfolio' : 'QR code to this portfolio'} />
          <div className="links">
            <a href={profile.github} {...ext}>GitHub</a>
            <a href={profile.linkedin} {...ext}>LinkedIn</a>
          </div>
        </aside>
      </div>
    </div>
  )
}
