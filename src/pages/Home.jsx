import { ext } from '../ext.js'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { projects, nameOf, otherProjects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import ProjectModal from '../components/ProjectModal.jsx'
import { GitHubIcon, LinkedInIcon, Arrow } from '../components/Icons.jsx'

const Gallery = lazy(() => import('../three/Gallery.jsx'))
const media = (name) => './media/' + name
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const START = -1.6 // the gallery opens on the hero, before the first project
const hasGL = (() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } })()

export default function Home({ lang, t }) {
  const [view, setView] = useState(calm || !hasGL ? 'list' : '3d')
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(null)
  const nav = useRef({ s: START, target: START, v: 0 })
  const stage = useRef()
  const idle = useRef()
  const n = projects.length

  const goTo = useCallback((x) => { nav.current.target = Math.max(START, Math.min(n - 1, x)) }, [n])
  const show = useCallback((id, from = null) => setOpen({ id, from }), [])

  // A project chosen in the Ctrl+K search opens here.
  useEffect(() => {
    const check = () => {
      const id = sessionStorage.getItem('open-project')
      if (!id) return
      sessionStorage.removeItem('open-project')
      const i = projects.findIndex((p) => p.id === id)
      goTo(i); nav.current.s = i; show(id)
    }
    check()
    addEventListener('portfolio:refresh', check)
    return () => removeEventListener('portfolio:refresh', check)
  }, [goTo, show])

  // Wheel, drag and keys move through the gallery; it settles on the nearest project.
  useEffect(() => {
    if (view !== '3d') return
    const el = stage.current
    const settle = () => { clearTimeout(idle.current); idle.current = setTimeout(() => { if (nav.current.target > -0.6) goTo(Math.round(nav.current.target)) }, 160) }
    const wheel = (e) => { if (open) return; e.preventDefault(); goTo(nav.current.target + (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * 0.0028); settle() }
    let drag = null
    const down = (e) => { if (e.target.closest('button, a')) return; drag = { x: e.clientX, y: e.clientY, s: nav.current.target } }
    const move = (e) => { if (!drag) return; const d = (drag.x - e.clientX) + (drag.y - e.clientY); goTo(drag.s + d * 0.006) }
    const up = () => { if (drag) settle(); drag = null }
    const key = (e) => {
      if (open || e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goTo(Math.round(nav.current.target) + 1) }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goTo(Math.round(nav.current.target) - 1) }
      if (e.key === 'Enter' && active >= 0 && document.activeElement === document.body) show(projects[active].id)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('keydown', key)
    return () => { el.removeEventListener('wheel', wheel); el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('keydown', key) }
  }, [view, open, goTo, active, show])

  // Called on every 3D frame: fades the hero and updates the active project.
  const onFrame = useCallback((s) => {
    const h = Math.min(1, Math.max(0, (-s - 0.35) / 0.9))
    if (stage.current) { stage.current.style.setProperty('--hero', h.toFixed(3)); stage.current.dataset.hero = h > 0.04 ? 'on' : 'off' }
    const a = s > -0.5 ? Math.round(Math.max(0, Math.min(n - 1, s))) : -1
    setActive((old) => (old === a ? old : a))
  }, [n])

  const pick = useCallback((i) => { if (i === active) show(projects[i].id); else goTo(i) }, [active, goTo, show])
  const move = useCallback((k) => setOpen((o) => {
    const i = projects.findIndex((p) => p.id === o.id)
    const j = (i + k + n) % n
    goTo(j)
    return { id: projects[j].id, from: null }
  }), [goTo, n])
  const close = useCallback(() => setOpen(null), [])
  const p = active >= 0 ? projects[active] : null

  const hero = (
    <div className="hero-copy">
      <p className="badge"><i aria-hidden="true" />{profile.pfe.short[lang]}</p>
      <h1 id="hero-title"><span>Portfolio</span> Almia Nour</h1>
      <img className="hero-photo" src={media('portrait-cutout.webp')} alt={lang === 'fr' ? 'Photo d’Almia Nour' : 'Photo of Almia Nour'} />
      <div className="row center">
        <a className="btn ghost" href={profile.github} {...ext}><GitHubIcon />{t.github}</a>
        <a className="btn ghost" href={profile.linkedin} {...ext}><LinkedInIcon />{t.linkedin}</a>
        <a className="btn" href="#contact">{t.contactMe}</a>
      </div>
    </div>
  )

  return (
    <>
      {view === '3d' ? (
        <section className="stage" ref={stage} aria-labelledby="hero-title" style={{ '--hero': 1 }} data-hero="on">
          <div className="gl"><Suspense fallback={null}><Gallery items={projects} nav={nav} lang={lang} active={active} onPick={pick} onFrame={onFrame} /></Suspense></div>
          <div className="hero-layer">{hero}<p className="scroll-hint">{t.scrollHint}</p></div>
          {p && (
            <div className="focus" key={p.id} aria-live="polite">
              <p className="num">{t.number} {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
              <h2>{nameOf(p, lang)}</h2>
              <p className="sub">{p.date} · {p.team[lang]}</p>
              <button className="btn" onClick={() => show(p.id)}>{t.open}</button>
            </div>
          )}
          {p && (
            <ul className="tiles" key={'t' + p.id} aria-label={t.tools}>
              {p.tools.slice(0, 4).map((x, k) => <li key={x} style={{ '--k': k }}>{x}</li>)}
            </ul>
          )}
          <div className="dock">
            <button className="btn ghost icon" aria-label={t.prev} onClick={() => goTo(Math.round(nav.current.target) - 1)}><Arrow dir={-1} /></button>
            <ol className="ticks" aria-label={t.projects}>
              {projects.map((x, i) => (
                <li key={x.id}><button className={i === active ? 'on' : ''} aria-label={nameOf(x, lang)} aria-current={i === active || undefined} onClick={() => goTo(i)} /></li>
              ))}
            </ol>
            <button className="btn ghost icon" aria-label={t.next} onClick={() => goTo(Math.round(nav.current.target) + 1)}><Arrow /></button>
            <button className="btn ghost small" onClick={() => setView('list')}>{t.viewList}</button>
          </div>
        </section>
      ) : (
        <>
          <section className="hero-static" aria-labelledby="hero-title">{hero}</section>
          <section className="projects" aria-labelledby="projects-title">
            <div className="wrap">
              <div className="list-head">
                <h2 id="projects-title">{t.projects}</h2>
                {hasGL && <button className="btn ghost small" onClick={() => setView('3d')}>{t.view3d}</button>}
              </div>
              <p className="lead">{t.projectsLead}</p>
              <ul className="grid">
                {projects.map((x, i) => (
                  <li key={x.id}>
                    <button className="card" onClick={(e) => show(x.id, e.currentTarget.getBoundingClientRect())}>
                      <span className="thumb">
                        {x.poster || x.image ? <img src={media((x.poster || x.image) + '.jpg')} alt="" loading="lazy" /> : <span className="type">{nameOf(x, lang)}</span>}
                        {x.video && <span className="play">{t.demo}</span>}
                      </span>
                      <span className="meta">{String(i + 1).padStart(2, '0')} · {x.date} · {x.team[lang]}</span>
                      <span className="name">{nameOf(x, lang)}</span>
                      <span className="desc">{x.title[lang]}</span>
                      <span className="tools">{x.tools.slice(0, 4).join(' · ')}{x.tools.length > 4 ? ' …' : ''}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="others">{otherProjects[lang]}</p>
            </div>
          </section>
        </>
      )}
      {open && <ProjectModal {...open} lang={lang} t={t} onClose={close} onMove={move} />}
    </>
  )
}
