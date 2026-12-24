import { useMemo } from 'react'

// The torn-paper sheet that sweeps across the screen between pages, as in the template.
// Its torn edges are random points along the top and bottom of a tall sheet.
function edge(seed, y, down) {
  let s = seed
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  const pts = []
  for (let x = 0; x <= 100; x += 2.5) pts.push(`${x}% ${y + (down ? 1 : -1) * rnd() * 3.2}%`)
  return pts
}

export default function Tear({ phase }) {
  const clip = useMemo(() => {
    const top = edge(7, 4, false)
    const bottom = edge(19, 96, true).reverse()
    return `polygon(${[...top, ...bottom].join(',')})`
  }, [])
  if (!phase) return null
  return (
    <div className={'tear ' + phase} aria-hidden="true">
      <div className="sheet-a" style={{ clipPath: clip }} />
      <div className="sheet-b" style={{ clipPath: clip }} />
    </div>
  )
}
