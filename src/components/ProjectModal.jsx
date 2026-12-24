import { ext } from '../ext.js'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { projects, nameOf } from '../data/projects.js'
import { Arrow, GitHubIcon } from './Icons.jsx'

const media = (name) => './media/' + name

// The window that opens when a project is clicked. It grows out of the card
// that was clicked: we measure the card, start the panel at the card's place
// and size, then let CSS animate it to the centre ("FLIP" animation).
export default function ProjectModal({ id, from, lang, t, onClose, onMove }) {
  const panel = useRef()
  const closeBtn = useRef()
  const i = projects.findIndex((p) => p.id === id)
  const p = projects[i]

  useLayoutEffect(() => {
    const el = panel.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!from || calm) return
    const end = el.getBoundingClientRect()
    const dx = from.left + from.width / 2 - (end.left + end.width / 2)
    const dy = from.top + from.height / 2 - (end.top + end.height / 2)
    el.style.transition = 'none'
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${from.width / end.width}, ${from.height / end.height}) rotate(-4deg)`
    el.getBoundingClientRect() // the browser applies the start position here
    el.style.transition = ''
    el.style.transform = ''
  }, [from])

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true })
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
      if (e.key === 'Tab') { // keep the keyboard inside the window
        const items = panel.current.querySelectorAll('button, a, video')
        const first = items[0], last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose, onMove])

  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <article ref={panel} className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" key={id}>
        <div className="sheet-media">
          {p.video ? (
            <video src={media(p.video + ".mp4")} poster={media(p.poster + ".jpg")} controls autoPlay muted loop playsInline disableRemotePlayback />
          ) : p.image ? (
            <img src={media(p.image + '.jpg')} alt={p.title[lang]} />
          ) : (
            <div className="no-media"><span>{nameOf(p, lang)}</span><small>{t.noMedia}</small></div>
          )}
        </div>
        <div className="sheet-body">
          <p className="count">{String(i + 1).padStart(2, '0')} {t.of} {String(projects.length).padStart(2, '0')} · {p.date}</p>
          <h2 id="sheet-title">{nameOf(p, lang)}</h2>
          <p className="subtitle">{p.title[lang]}</p>
          <p className="team">{p.team[lang]}</p>
          <ul className="points">{p.points[lang].map((x, k) => <li key={k} style={{ '--d': k }}>{x}</li>)}</ul>
          <h3>{t.tools}</h3>
          <ul className="chips">{p.tools.map((x, k) => <li key={x} style={{ '--d': k }}><a href={'#lab'} onClick={() => sessionStorage.setItem('lab-tech', x)}>{x}</a></li>)}</ul>
          <div className="row">
            {p.repo && <a className="btn" href={p.repo} {...ext}><GitHubIcon />{t.repo}</a>}
            <button className="btn ghost icon" aria-label={t.prev} onClick={() => onMove(-1)}><Arrow dir={-1} /></button>
            <button className="btn ghost icon" aria-label={t.next} onClick={() => onMove(1)}><Arrow /></button>
            <button ref={closeBtn} className="btn ghost" onClick={onClose}>{t.close}</button>
          </div>
        </div>
      </article>
    </div>
  )
}
