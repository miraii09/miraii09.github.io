import { ext } from '../ext.js'
import { useEffect, useRef, useState } from 'react'
import { profile, experience, education, training, languages, club } from '../data/profile.js'
import GitHubActivity from '../components/GitHubActivity.jsx'
import { CopyEmail } from '../components/Contact.jsx'
import { GitHubIcon, LinkedInIcon } from '../components/Icons.jsx'

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// The scene: cards placed at different depths. The whole scene turns with the
// mouse; a clicked card comes to the front and the others step back.
export default function About({ lang, t }) {
  const scene = useRef()
  const [focus, setFocus] = useState(null)

  useEffect(() => {
    if (calm) return
    const el = scene.current
    const move = (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
      el.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg')
      el.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg')
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setFocus(null)
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [])

  // Props for each card: clicking it focuses it; clicking a focused card does nothing,
  // so its links and buttons stay usable.
  const card = (id) => ({
    className: 'c3d c3d-' + id + (focus === id ? ' front' : focus ? ' back' : ''),
    onClick: (e) => { if (focus !== id && !e.target.closest('a, button')) setFocus(id) },
    onKeyDown: (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); setFocus(focus === id ? null : id) } },
    tabIndex: 0,
  })

  return (
    <div className="about">
      <section className="about-stage" aria-labelledby="about-title" onClick={(e) => { if (e.target === e.currentTarget) setFocus(null) }}>
        <h1 id="about-title" className="page-title stage-title">{t.aboutTitle}</h1>
        <div className="scene" ref={scene}>
          <article {...card('id')} aria-label={profile.name}>
            <div className="stamp">
              <svg className="clip" viewBox="0 0 30 80" aria-hidden="true"><path d="M10 70V14a8 8 0 0 1 16 0v52a12 12 0 0 1-24 0V22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              <img src="./media/about.jpg" alt={lang === 'fr' ? 'Photo d’Almia Nour' : 'Photo of Almia Nour'} />
              <span className="stamp-name">ALMIA NOUR · BIZERTE</span>
            </div>
            <div className="id-body">
              <h2>{profile.name}</h2>
              <p className="role">{profile.headline[lang]}</p>
              <p className="pfe"><i aria-hidden="true" />{profile.pfe.long[lang]}</p>
              <dl>
                {profile.facts.map((f) => <div key={f.k.en}><dt>{f.k[lang]}</dt><dd>{f.v[lang]}</dd></div>)}
                <div><dt>E-mail</dt><dd>{profile.email}</dd></div>
              </dl>
              <div className="row">
                <a className="btn" href={profile.github} {...ext}><GitHubIcon />{t.github}</a>
                <a className="btn" href={profile.linkedin} {...ext}><LinkedInIcon />{t.linkedin}</a>
                <CopyEmail t={t} />
              </div>
            </div>
          </article>

          <article {...card('gh')}><GitHubActivity lang={lang} t={t} /></article>

          <article {...card('free')}>
            <img src="./media/blender.jpg" alt={lang === 'fr' ? 'Une tasse modélisée dans Blender' : 'A mug modelled in Blender'} />
            <h2>{t.free}</h2>
            <p>{t.freeText}</p>
          </article>

          <article {...card('langs')}>
            <h2>{t.langs}</h2>
            <dl>{languages.map((l) => <div key={l.name.en}><dt>{l.name[lang]}</dt><dd>{l.level[lang]}</dd></div>)}</dl>
            <p className="perf" aria-hidden="true">AR · EN · FR</p>
          </article>
        </div>
        <p className="stage-hint">{focus ? <button className="btn ghost small" onClick={() => setFocus(null)}>{t.back3d}</button> : t.cardHint}</p>
      </section>

      <div className="wrap about-more">
        <section className="block">
          <h2>{t.profile}</h2>
          <p className="summary">{profile.summary[lang]}</p>
        </section>
        <div className="two">
          <section className="block">
            <h2>{t.experience}</h2>
            {experience.map((x) => (
              <article key={x.date} className="item">
                <p className="when">{x.date}</p>
                <h3>{x.title[lang]}</h3>
                <p className="where">{x.place}</p>
                <ul>{x.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </section>
          <section className="block">
            <h2>{t.education}</h2>
            {education.map((x) => (
              <article key={x.date} className="item">
                <p className="when">{x.date}</p>
                <h3>{x.title[lang]}</h3>
                <p className="where">{x.place[lang]}</p>
              </article>
            ))}
            <h2 className="next">{t.training}</h2>
            <article className="item">
              <p className="when">{training.date}</p>
              <h3>{training.title}</h3>
              <p className="where">{training.text[lang]}</p>
            </article>
            <h2 className="next">{t.club}</h2>
            <p className="club">{club[lang]}</p>
          </section>
        </div>
      </div>
    </div>
  )
}
