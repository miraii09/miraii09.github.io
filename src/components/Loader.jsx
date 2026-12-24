import { useEffect, useState } from 'react'

// The template opens with a big counter going from 0 to 100.
// Here the number is real: it counts the images that have finished loading.
const files = ['portrait-cutout.webp', 'about.jpg', 'tunichain.jpg', 'graphql.jpg', 'summit.jpg', 'ventes.jpg', 'tunimarket.jpg', 'multiagent.jpg', 'blender.jpg']

export default function Loader({ onDone }) {
  const [loaded, setLoaded] = useState(0)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    files.forEach((f) => {
      const img = new Image()
      img.onload = img.onerror = () => setLoaded((n) => n + 1)
      img.src = './media/' + f
    })
  }, [])

  // The number on screen climbs smoothly towards the real progress.
  useEffect(() => {
    const goal = Math.round((loaded / files.length) * 100)
    if (shown >= 100) { const id = setTimeout(onDone, 250); return () => clearTimeout(id) }
    const id = setTimeout(() => setShown((n) => Math.min(goal, n + Math.max(1, Math.round((goal - n) / 6)))), 24)
    return () => clearTimeout(id)
  }, [loaded, shown, onDone])

  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-name">Almia Nour</span>
      <span className="loader-count">{shown}</span>
    </div>
  )
}
