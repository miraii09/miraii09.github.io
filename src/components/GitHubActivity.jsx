import { ext } from '../ext.js'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

// Real data only, read live when someone opens the page:
//  - contributions: github-contributions-api.jogruber.de (free, public, reads your public GitHub calendar)
//  - repositories: the official GitHub API (60 requests per hour per visitor, no key needed)
// If either one cannot be reached, nothing is invented: we show a capture of the profile instead.
const CAL = `https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`
const REPOS = `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=6`

export default function GitHubActivity({ lang, t }) {
  const [cal, setCal] = useState(null)
  const [repos, setRepos] = useState(null)
  const [state, setState] = useState('loading')

  useEffect(() => {
    let alive = true
    Promise.all([fetch(CAL).then((r) => r.ok ? r.json() : Promise.reject()), fetch(REPOS).then((r) => r.ok ? r.json() : Promise.reject())])
      .then(([c, r]) => { if (alive) { setCal(c); setRepos(r); setState('ok') } })
      .catch(() => alive && setState('offline'))
    return () => { alive = false }
  }, [])

  const date = (s) => new Date(s).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  // Group the days into weeks (columns), as on GitHub.
  const weeks = []
  if (cal) {
    const days = cal.contributions
    const pad = new Date(days[0].date + 'T12:00:00').getDay()
    const all = [...Array(pad).fill(null), ...days]
    for (let i = 0; i < all.length; i += 7) weeks.push(all.slice(i, i + 7))
  }

  return (
    <section className="gh" aria-labelledby="gh-title">
      <div className="gh-head">
        <h2 id="gh-title">{t.ghTitle}</h2>
        <a href={profile.github} {...ext}>github.com/{profile.githubUser}</a>
      </div>
      {state === 'loading' && <p className="dim">{t.ghLoading}</p>}
      {state === 'offline' && (
        <>
          <p className="gh-note">{t.ghOffline}</p>
          <a href={profile.github} {...ext}><img className="gh-shot" src="./media/github-profile.jpg" alt={lang === 'fr' ? 'Capture du profil GitHub de miraii09' : 'Capture of the miraii09 GitHub profile'} /></a>
        </>
      )}
      {state === 'ok' && (
        <>
          <p className="gh-total"><b>{cal.total.lastYear}</b> {t.ghTotal}</p>
          <div className="cal" role="img" aria-label={`${cal.total.lastYear} ${t.ghTotal}`}>
            {weeks.map((w, i) => (
              <div key={i}>{w.map((d, k) => <i key={k} className={d ? 'l' + d.level : 'empty'} title={d ? `${d.count} · ${d.date}` : ''} />)}</div>
            ))}
          </div>
          <p className="legend">{t.ghLess} <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> {t.ghMore}</p>
          <h3>{t.ghRepos}</h3>
          <ul className="repos">
            {repos.map((r) => (
              <li key={r.id}>
                <a href={r.html_url} {...ext}>{r.name}</a>
                <span>{[r.language, t.ghUpdated + ' ' + date(r.pushed_at)].filter(Boolean).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
