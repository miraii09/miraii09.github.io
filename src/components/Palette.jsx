import { useEffect, useMemo, useRef, useState } from 'react'
import { projects, nameOf } from '../data/projects.js'
import { techList } from '../data/tech.js'

// Ctrl+K (or ⌘K) search, as in the template: pages, projects and technologies.
export default function Palette({ open, onClose, lang, t, go }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef()

  const items = useMemo(() => {
    const pages = Object.entries(t.nav).map(([id, label]) => ({ group: t.pagesGroup, label, run: () => go(id) }))
    const proj = projects.map((p) => ({ group: t.projectsGroup, label: nameOf(p, lang), hint: p.date, run: () => { sessionStorage.setItem('open-project', p.id); go('home', true) } }))
    const techs = techList(lang).map((x) => ({ group: t.techGroup, label: x.name, run: () => { sessionStorage.setItem('lab-tech', x.name); go('lab', true) } }))
    return [...pages, ...proj, ...techs]
  }, [lang, t, go])

  const shown = items.filter((x) => x.label.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 40)
  useEffect(() => { if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 10) } }, [open])
  useEffect(() => setI(0), [q])
  if (!open) return null

  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(shown.length - 1, n + 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(0, n - 1)) }
    if (e.key === 'Enter' && shown[i]) { shown[i].run(); onClose() }
    if (e.key === 'Escape') onClose()
  }
  let group = ''
  return (
    <div className="palette-back" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label={t.search}>
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder={t.searchPh} aria-label={t.search}
          role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={'pal-' + i} />
        <ul id="palette-list" role="listbox">
          {shown.length === 0 && <li className="none">{t.noResult}</li>}
          {shown.map((x, k) => {
            const head = x.group !== group ? (group = x.group) : null
            return (
              <li key={x.group + x.label} role="presentation">
                {head && <p className="group">{head}</p>}
                <button id={'pal-' + k} role="option" aria-selected={k === i} className={k === i ? 'on' : ''} onMouseEnter={() => setI(k)} onClick={() => { x.run(); onClose() }}>
                  {x.label}{x.hint && <span>{x.hint}</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="keys">{lang === 'fr' ? '↑ ↓ · Entrée · Échap' : '↑ ↓ · Enter · Esc'}</p>
      </div>
    </div>
  )
}
