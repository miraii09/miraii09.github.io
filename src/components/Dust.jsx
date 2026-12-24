import { useEffect, useRef } from 'react'

// Dust spread over the whole page. Each grain has a resting place; the cursor
// pushes nearby grains away (and drags them a little in its direction), then
// they drift back home. One 2D canvas above the page, it never blocks clicks.
export default function Dust() {
  const ref = useRef()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, g = cv.getContext('2d')
    let pts = [], W = 0, H = 0, raf
    const mouse = { x: -999, y: -999, vx: 0, vy: 0 }
    const R = 130 // reach of the cursor, in pixels

    const size = () => {
      W = innerWidth; H = innerHeight
      cv.width = W * devicePixelRatio; cv.height = H * devicePixelRatio
      g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
      const n = Math.min(1600, Math.round((W * H) / 1100))
      pts = Array.from({ length: n }, () => {
        const x = Math.random() * W, y = Math.random() * H
        return { hx: x, hy: y, x, y, vx: 0, vy: 0, a: 0.18 + Math.random() * 0.4, s: Math.random() < 0.15 ? 2 : 1.3 }
      })
    }
    const move = (e) => {
      if (mouse.x > -999) { mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y }
      mouse.x = e.clientX; mouse.y = e.clientY
    }
    const leave = () => { mouse.x = mouse.y = -999 }
    size()
    addEventListener('resize', size)
    addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)

    const draw = () => {
      g.clearRect(0, 0, W, H)
      g.fillStyle = '#9E182B'
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / R)
          p.vx += (dx / d) * f * 1.6 + mouse.vx * f * 0.05
          p.vy += (dy / d) * f * 1.6 + mouse.vy * f * 0.05
        }
        p.vx += (p.hx - p.x) * 0.012; p.vy += (p.hy - p.y) * 0.012 // spring back home
        p.vx *= 0.9; p.vy *= 0.9
        p.x += p.vx; p.y += p.vy
        const moving = Math.min(1, Math.abs(p.vx) + Math.abs(p.vy))
        g.globalAlpha = p.a + moving * 0.35
        g.fillRect(p.x, p.y, p.s, p.s)
      }
      mouse.vx *= 0.8; mouse.vy *= 0.8
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [])
  return <canvas ref={ref} className="dust" aria-hidden="true" />
}
