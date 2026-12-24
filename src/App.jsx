import { useCallback, useEffect, useRef, useState } from 'react'
import { ui } from './data/ui.js'
import { profile } from './data/profile.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Lab from './pages/Lab.jsx'
import Studio from './pages/Studio.jsx'
import Contact from './pages/Contact.jsx'
import Loader from './components/Loader.jsx'
import Tear from './components/Tear.jsx'
import Dust from './components/Dust.jsx'
import Palette from './components/Palette.jsx'

const pages = { home: Home, about: About, lab: Lab, studio: Studio, contact: Contact }
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// The page comes from the address: #about, #lab, #studio, #contact. Nothing means home.
const pageFromHash = () => location.hash.slice(1) || 'home'

function firstLang() {
  try { const s = localStorage.getItem('lang'); if (s === 'fr' || s === 'en') return s } catch { /* storage blocked */ }
  return navigator.language?.startsWith('fr') ? 'fr' : 'en'
}
function seenLoader() { try { return sessionStorage.getItem('loaded') === '1' } catch { return false } }

function Clock({ t }) {
  const read = () => new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Tunis' }).format(new Date())
  const [time, setTime] = useState(read)
  useEffect(() => { const id = setInterval(() => setTime(read()), 20000); return () => clearInterval(id) }, [])
  return <span>Bizerte {time} <span className="dim">{t.local}</span></span>
}

export default function App() {
  const [lang, setLang] = useState(firstLang)
  const [page, setPage] = useState(pageFromHash)
  const [loading, setLoading] = useState(() => !calm && !seenLoader())
  const [tear, setTear] = useState(null)
  const [palette, setPalette] = useState(false)
  const timers = useRef([])
  const t = ui[lang]

  // Page change: the torn sheet covers the screen, the page changes underneath, then the sheet leaves.
  useEffect(() => {
    const change = () => {
      const next = pageFromHash()
      if (calm) { setPage(next); scrollTo(0, 0); return }
      timers.current.forEach(clearTimeout)
      setTear('cover')
      timers.current = [
        setTimeout(() => { setPage(next); scrollTo(0, 0); setTear('reveal') }, 520),
        setTimeout(() => setTear(null), 1150),
      ]
    }
    addEventListener('hashchange', change)
    return () => removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'fr' ? 'Portfolio Almia Nour' : 'Almia Nour, portfolio'
    try { localStorage.setItem('lang', lang) } catch { /* storage blocked */ }
  }, [lang])

  useEffect(() => {
    const key = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((o) => !o) } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  // force: re-open the same page (used by the search to open a project or a technology)
  const go = useCallback((id, force) => {
    if (location.hash.slice(1) === id || (id === 'home' && !location.hash)) { if (force) dispatchEvent(new Event('portfolio:refresh')) }
    else location.hash = id
  }, [])

  const doneLoading = useCallback(() => {
    try { sessionStorage.setItem('loaded', '1') } catch { /* storage blocked */ }
    setLoading(false); setTear('reveal'); setTimeout(() => setTear(null), 700)
  }, [])

  const Page = pages[page]

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>{t.skip}</a>
      <div className="status">
        <Clock t={t} />
        <span className="pfe-line">{profile.pfe.short[lang]}</span>
      </div>
      <header className="top">
        <a className="logo" href="#home" aria-label="Almia Nour">AN</a>
        <nav className="pill" aria-label="Menu">
          {Object.keys(pages).map((p) => (
            <a key={p} href={'#' + p} aria-current={page === p ? 'page' : undefined}>{t.nav[p]}</a>
          ))}
        </nav>
        <div className="tools">
          <button className="kbd" onClick={() => setPalette(true)} aria-label={t.search}><span aria-hidden="true">⌘K</span></button>
          <button className="lang" lang={lang === 'fr' ? 'en' : 'fr'} aria-label={t.switchLabel} onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
            <span className={lang === 'fr' ? 'on' : ''}>FR</span><span className={lang === 'en' ? 'on' : ''}>EN</span>
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={'page-' + page}>
        {Page ? <Page lang={lang} t={t} go={go} /> : (
          <section className="notfound"><h1>{t.notFound}</h1><a className="btn" href="#home">{t.backHome}</a></section>
        )}
      </main>
      <a className="available" href="#contact">
        <i aria-hidden="true" />
        <span><b>{t.available}</b>{t.availableWhen}</span>
      </a>
      <Dust />
      <Palette open={palette} onClose={() => setPalette(false)} lang={lang} t={t} go={go} />
      <Tear phase={tear} />
      {loading && <Loader onDone={doneLoading} />}
    </>
  )
}
