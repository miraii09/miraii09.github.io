import { useEffect, useRef, useState } from 'react'

// Your CV: a paper card that leans in 3D like the About cards, and a viewer
// where the first page turns over like a real sheet to show the second one.
// The page images come from AlmiaNour_CV.pdf, without the phone number.
const page = (n) => './media/cv-' + n + '.jpg'

export function CvCard({ lang, t, onOpen }) {
  const card = useRef()
  // The card leans towards the mouse while it is over it.
  const lean = (e) => {
    const r = card.current.getBoundingClientRect()
    card.current.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 22).toFixed(1) + 'deg')
    card.current.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 16).toFixed(1) + 'deg')
  }
  const rest = () => { card.current.style.setProperty('--ry', '0deg'); card.current.style.setProperty('--rx', '0deg') }
  return (
    <div className="cv-wrap">
      <button ref={card} className="cv-card" onClick={onOpen} onPointerMove={lean} onPointerLeave={rest} aria-label={t.cvOpen}>
        <svg className="clip" viewBox="0 0 30 80" aria-hidden="true"><path d="M10 70V14a8 8 0 0 1 16 0v52a12 12 0 0 1-24 0V22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
        <span className="cv-under" aria-hidden="true"><img src={page(2)} alt="" /></span>
        <span className="cv-top"><img src={page(1)} alt="" /></span>
        <span className="cv-label"><b>{t.cvTitle}</b>{t.cvPages}</span>
      </button>
    </div>
  )
}

export function CvViewer({ lang, t, onClose }) {
  const [turned, setTurned] = useState(false)
  const closeBtn = useRef()
  const swipe = useRef(null)

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true })
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' || e.key === 'PageDown') setTurned(true)
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') setTurned(false)
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])

  const alt = (n) => (lang === 'fr' ? `CV d’Almia Nour, page ${n}` : `Almia Nour’s CV, page ${n}`)

  return (
    <div className="cv-view" role="dialog" aria-modal="true" aria-label={t.cvTitle} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'book' + (turned ? ' turned' : '')}
        onPointerDown={(e) => { swipe.current = e.clientX }}
        onPointerUp={(e) => { if (swipe.current === null) return; const d = e.clientX - swipe.current; swipe.current = null; if (d < -40) setTurned(true); else if (d > 40) setTurned(false) }}>
        <img className="page2" src={page(2)} alt={alt(2)} />
        {/* the sheet that turns: page 1 on the front, the back of the paper behind */}
        <div className="leaf" onClick={() => setTurned(!turned)}>
          <div className="face front"><img src={page(1)} alt={alt(1)} /></div>
          <div className="face back" aria-hidden="true"><span>AN</span></div>
        </div>
        <button className="corner" onClick={() => setTurned(!turned)} aria-label={turned ? t.cvPrev : t.cvNext} />
      </div>
      <div className="cv-bar">
        <button className="btn ghost small" onClick={() => setTurned(false)} disabled={!turned}>{t.cvPrev}</button>
        <span aria-live="polite">{turned ? 2 : 1} / 2</span>
        <button className="btn ghost small" onClick={() => setTurned(true)} disabled={turned}>{t.cvNext}</button>
        <a className="btn small" href="./media/CV-Almia-Nour.pdf" download>{t.cvDownload}</a>
        <button ref={closeBtn} className="btn ghost small" onClick={onClose}>{t.close}</button>
      </div>
      <p className="cv-hint">{t.cvHint}</p>
    </div>
  )
}
