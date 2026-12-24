import { useState } from 'react'
import { profile } from '../data/profile.js'

export function CopyEmail({ t, className = 'btn ghost' }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setDone(true); setTimeout(() => setDone(false), 2000) } catch { setDone(false) }
  }
  return <button type="button" className={className} onClick={copy} aria-live="polite">{done ? t.copied : t.copy}</button>
}
