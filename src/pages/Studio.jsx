import { ext } from '../ext.js'
import { Suspense, lazy, useMemo, useState } from 'react'
import { techList, aliases } from '../data/tech.js'
import { projects, nameOf } from '../data/projects.js'
import { profile } from '../data/profile.js'
import { CopyEmail } from '../components/Contact.jsx'
import { CvCard, CvViewer } from '../components/Cv.jsx'

const Badge = lazy(() => import('../three/Badge.jsx'))

// Example subjects a recruiter might have. They only fill the box: no score is invented.
const examples = [
  { fr: 'Agents IA', en: 'AI agents', tech: ['Python', 'LangGraph', 'MCP', 'Docker'] },
  { fr: 'Web Java', en: 'Java web', tech: ['Java EE', 'JSP', 'SQL Server', 'Git'] },
  { fr: 'Données & BI', en: 'Data & BI', tech: ['Power BI', 'DAX', 'SQL', 'pandas'] },
  { fr: 'Full-stack JS', en: 'Full-stack JS', tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'] },
]

const clean = (s) => s.trim().toLowerCase()

export default function Studio({ lang, t }) {
  const list = useMemo(() => techList(lang), [lang])
  const find = (word) => {
    const w = clean(word)
    const name = aliases[w] || w
    return list.find((x) => clean(x.name) === clean(name))
  }

  const [wanted, setWanted] = useState([])
  const [input, setInput] = useState('')
  const [text, setText] = useState('')
  const [cv, setCv] = useState(false)

  const add = (words) => setWanted((old) => {
    const next = [...old]
    for (const w of words) if (w.trim() && !next.some((x) => clean(x) === clean(w))) next.push(w.trim())
    return next
  })

  // Technologies of mine that appear in the pasted description.
  const fromText = useMemo(() => {
    const s = ' ' + text.toLowerCase().replace(/[^a-z0-9#+.]+/g, ' ') + ' '
    const hits = new Set()
    for (const x of list) if (s.includes(' ' + clean(x.name).replace(/[^a-z0-9#+.]+/g, ' ').trim() + ' ')) hits.add(x.name)
    for (const [a, name] of Object.entries(aliases)) if (s.includes(' ' + a + ' ')) hits.add(name)
    return [...hits]
  }, [text, list])

  const all = [...wanted, ...fromText.filter((x) => !wanted.some((w) => clean(w) === clean(x)))]
  const rows = all.map((w) => ({ word: w, tech: find(w) }))
  const have = rows.filter((r) => r.tech)
  const ranked = projects
    .map((p) => ({ p, hits: have.filter((r) => r.tech.projects.includes(p.id)).map((r) => r.tech.name) }))
    .filter((x) => x.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length)

  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(t.mailSubject + ' : ' + all.join(', '))}`

  return (
    <div className="studio wrap">
      <div className="studio-top">
        <div className="badge-stage">
          <Suspense fallback={null}><Badge lang={lang} t={t} /></Suspense>
          <p className="badge-hint">{t.badgeHint}</p>
          <CvCard lang={lang} t={t} onOpen={() => setCv(true)} />
        </div>
        <div>
          <h1 className="page-title">{t.studioTitle}</h1>
          <p className="lead">{t.studioLead}</p>
          <form className="adder" onSubmit={(e) => { e.preventDefault(); add(input.split(',')); setInput('') }}>
            <label htmlFor="tech-in">{t.typeTech}</label>
            <div className="row">
              <input id="tech-in" value={input} onChange={(e) => setInput(e.target.value)} list="tech-names" placeholder="Python, Django…" autoComplete="off" />
              <button className="btn" type="submit">{t.add}</button>
            </div>
            <datalist id="tech-names">{list.map((x) => <option key={x.name} value={x.name} />)}</datalist>
          </form>
          <p className="ex">{t.examples} : {examples.map((x) => <button key={x.en} className="chip-btn" onClick={() => add(x.tech)}>{x[lang]}</button>)}</p>
          <label htmlFor="subject-text" className="lbl">{t.paste}</label>
          <textarea id="subject-text" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder={t.pastePh} />
        </div>
      </div>

      <section className="result" aria-live="polite">
        {all.length === 0 ? <p className="empty">{t.empty}</p> : (
          <>
            <div className="result-head">
              <h2>{t.yourSubject} : <b>{have.length} / {all.length}</b> {t.matched}</h2>
              <button className="btn ghost small" onClick={() => { setWanted([]); setText('') }}>{t.clear}</button>
            </div>
            <ul className="match">
              {rows.map(({ word, tech }) => (
                <li key={word} className={tech ? 'yes' : 'no'}>
                  <b>{tech ? tech.name : word}</b>
                  <span>{tech
                    ? [tech.from.has('cv') && t.inCv, tech.projects.length > 0 && `${t.inProj} (${tech.projects.length})`].filter(Boolean).join(' · ')
                    : t.notYet}</span>
                  {wanted.includes(word) && <button className="x" aria-label={t.clear + ' ' + word} onClick={() => setWanted(wanted.filter((w) => w !== word))}>×</button>}
                </li>
              ))}
            </ul>
            {ranked.length > 0 && (
              <>
                <h3>{t.bestProjects}</h3>
                <ol className="ranked">
                  {ranked.slice(0, 4).map(({ p, hits }) => (
                    <li key={p.id}>
                      <span className="bar" style={{ '--w': (hits.length / Math.max(have.length, 1)) * 100 + '%' }} />
                      <b>{nameOf(p, lang)}</b>
                      <span>{hits.join(', ')}</span>
                      {p.repo && <a href={p.repo} {...ext}>GitHub</a>}
                    </li>
                  ))}
                </ol>
              </>
            )}
            <div className="row">
              <a className="btn" href={mail}>{t.sendSubject}</a>
              <CopyEmail t={t} />
            </div>
            <p className="small">{t.honest} {profile.email}</p>
          </>
        )}
      </section>
      {cv && <CvViewer lang={lang} t={t} onClose={() => setCv(false)} />}
    </div>
  )
}
