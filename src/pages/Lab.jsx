import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { techList } from '../data/tech.js'
import { projects, nameOf } from '../data/projects.js'
import { notes } from '../lab/Notes.jsx'

// The technology wheel, like the template's Lab: words on a leaning cylinder.
// Only the words near the front are drawn; each one is turned by its distance
// to the front, so the list can be long and still loop forever.
const STEP = 16      // degrees between two words
const SHOW = 6       // words drawn above and below the front one
const wrap = (x, n) => ((x % n) + n) % n

function readTech() { try { const x = sessionStorage.getItem('lab-tech'); sessionStorage.removeItem('lab-tech'); return x } catch { return null } }

export default function Lab({ lang, t }) {
  const list = useMemo(() => techList(lang), [lang])
  const items = useMemo(() => [{ name: t.all, all: true }, ...list], [list, t.all])
  const n = items.length
  const find = useCallback((name) => Math.max(0, items.findIndex((x) => !x.all && x.name.toLowerCase() === name?.toLowerCase())), [items])
  const [rot, setRot] = useState(() => { const x = readTech(); return x ? find(x) : 0 })
  const wheel = useRef()

  // A technology chosen in a project window or in the Ctrl+K search arrives here.
  useEffect(() => {
    const f = () => { const x = readTech(); if (x) setRot(find(x)) }
    addEventListener('portfolio:refresh', f); return () => removeEventListener('portfolio:refresh', f)
  }, [find])

  // Mouse wheel, drag and ↑ ↓ turn the wheel; it settles on the nearest word.
  useEffect(() => {
    const el = wheel.current
    let timer, drag = null
    const settle = () => { clearTimeout(timer); timer = setTimeout(() => setRot((r) => Math.round(r)), 140) }
    const onWheel = (e) => { e.preventDefault(); setRot((r) => r + e.deltaY * 0.004); settle() }
    const down = (e) => { if (e.button === 0) drag = { y: e.clientY, r: null, moved: 0 } }
    const move = (e) => {
      if (!drag) return
      const dy = drag.y - e.clientY
      drag.moved = Math.abs(dy)
      if (drag.moved > 4) setRot((r) => { if (drag.r === null) drag.r = r; return drag.r + dy / 42 })
    }
    const up = () => { if (drag?.moved > 4) settle(); drag = null }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move); addEventListener('pointerup', up)
    return () => { el.removeEventListener('wheel', onWheel); el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); clearTimeout(timer) }
  }, [])

  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setRot((r) => Math.round(r) + 1) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setRot((r) => Math.round(r) - 1) }
  }

  const active = wrap(Math.round(rot), n)
  const pick = items[active]
  const shown = pick.all ? notes : notes.filter((x) => x.tools.some((y) => y.toLowerCase() === pick.name.toLowerCase()))
  const usedIn = pick.all ? [] : pick.projects.map((id) => nameOf(projects.find((p) => p.id === id), lang))

  const words = []
  for (let i = 0; i < n; i++) {
    const off = wrap(i - rot + n / 2, n) - n / 2 // distance to the front, in words
    if (Math.abs(off) > SHOW) continue
    const x = items[i], front = Math.abs(off) < 0.5
    words.push(
      <li key={i} className={'w' + (front ? ' on' : '')} style={{ '--a': off * STEP + 'deg', opacity: Math.max(0, 1 - Math.abs(off) / (SHOW + 0.5)) }} aria-hidden={Math.abs(off) > 3 || undefined}>
        <button id={'tech-' + i} role="option" aria-selected={front} tabIndex={-1} onClick={() => setRot((r) => r + off)}>{x.name}</button>
        {front && (
          <span className="tags">
            {x.all ? <i>{notes.length} notes</i> : <>
              <i>{x.group}</i>
              {x.projects.length > 0 ? <i>{x.projects.length} {x.projects.length > 1 ? t.projectsGroup.toLowerCase() : (lang === 'fr' ? 'projet' : 'project')}</i> : <i>{t.fromCv}</i>}
            </>}
          </span>
        )}
      </li>
    )
  }

  return (
    <div className="lab">
      <section className="tech-wheel" aria-labelledby="techs-title">
        <h2 id="techs-title" className="sr">{t.techs}</h2>
        <p className="count-tag">{t.techs} · {list.length}</p>
        <div className="wheel" ref={wheel} tabIndex={0} onKeyDown={key} role="listbox" aria-label={t.wheelHint} aria-activedescendant={'tech-' + active}>
          <ul className="drum">{words}</ul>
        </div>
        <p className="wheel-hint">{t.wheelHint}</p>
      </section>

      <div className="lab-main">
        <h1 className="page-title">{t.labTitle}</h1>
        <p className="lead">{t.labLead}</p>
        <p className="filter" aria-live="polite">
          <b>{pick.name}</b>
          {!pick.all && <> · {[...pick.from].map((f) => (f === 'cv' ? t.fromCv : t.fromProjects)).join(' + ')}</>}
          {usedIn.length > 0 && <> · {t.usedIn} {usedIn.join(', ')}</>}
        </p>
        {shown.length === 0 && <p className="empty">{t.noNotes}</p>}
        <div className="note-stack">
          {shown.map((x) => (
            <article key={x.id} className="note">
              <p className="from">{nameOf(projects.find((p) => p.id === x.id), lang)}</p>
              <h2>{x.title[lang]}</h2>
              <p>{x.text[lang]}</p>
              <x.Demo lang={lang} />
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
