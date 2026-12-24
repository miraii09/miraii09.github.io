import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { profile } from '../data/profile.js'

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const CW = 2.1, CH = 3.0, STRAP = 2.2
const PIVOT = new THREE.Vector3(0, 3.25, 0)

function loadImage(src) {
  return new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src })
}

// Both faces of the badge are drawn on canvases, so they change with the language.
async function faces(lang, t) {
  // the canvas can only use a font once it is loaded
  await Promise.all(['70px Ananda', '60px "Super Funtime"'].map((f) => document.fonts.load(f).catch(() => {})))
  const [photo, qr] = await Promise.all([loadImage('./media/about.jpg'), loadImage('./media/qr.png')])
  const make = (draw) => {
    const c = document.createElement('canvas'); c.width = 700; c.height = 1000
    const g = c.getContext('2d'); draw(g)
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4
    return tex
  }
  const script = 'Ananda, "Playfair Display Variable", cursive', round = '"Super Funtime", "Manrope Variable", sans-serif', sans = '"Manrope Variable", sans-serif'
  const front = make((g) => {
    g.fillStyle = '#FBF4EE'; g.fillRect(0, 0, 700, 1000)
    g.fillStyle = '#9E182B'; g.fillRect(0, 0, 700, 150)
    g.fillStyle = '#F2E0D2'; g.beginPath(); g.roundRect(290, 50, 120, 34, 17); g.fill()
    if (photo) {
      g.save(); g.beginPath(); g.arc(350, 400, 175, 0, Math.PI * 2); g.clip()
      const s = Math.max(350 / photo.width, 350 / photo.height)
      g.drawImage(photo, 350 - photo.width * s / 2, 400 - photo.height * s * 0.38, photo.width * s, photo.height * s)
      g.restore()
    }
    g.strokeStyle = '#F9CBD6'; g.lineWidth = 14; g.beginPath(); g.arc(350, 400, 182, 0, Math.PI * 2); g.stroke()
    g.textAlign = 'center'; g.fillStyle = '#9E182B'; g.font = `400 96px ${script}`; g.fillText('Almia Nour', 350, 690)
    g.fillStyle = '#3B0B14'; g.font = `700 34px ${sans}`; g.fillText(t.badgeRole, 350, 740)
    g.font = `500 28px ${sans}`; g.fillText(t.badgeLine, 350, 790)
    g.fillText('ISG Tunis · Bizerte', 350, 830)
    g.fillStyle = '#F2AFBC'; g.fillRect(0, 900, 700, 100)
    g.fillStyle = '#3B0B14'; g.font = `700 30px ${sans}`; g.fillText(lang === 'fr' ? 'Disponible · février 2027' : 'Available · February 2027', 350, 962)
  })
  const back = make((g) => {
    g.fillStyle = '#9E182B'; g.fillRect(0, 0, 700, 1000)
    g.fillStyle = '#F9CBD6'; g.font = `400 66px ${round}`; g.textAlign = 'left'
    const lines = lang === 'fr' ? ['Recherche', 'un stage PFE'] : ['Seeking a', 'PFE internship']
    g.fillText(lines[0], 60, 190); g.fillText(lines[1], 60, 270)
    g.fillStyle = '#F2E0D2'; g.font = `700 36px ${sans}`
    g.fillText(lang === 'fr' ? '4 à 6 mois · dès février 2027' : '4 to 6 months · from Feb. 2027', 60, 350)
    if (qr) { g.fillStyle = '#F2E0D2'; g.fillRect(170, 420, 360, 360); g.drawImage(qr, 180, 430, 340, 340) }
    g.textAlign = 'center'; g.font = `600 28px ${sans}`; g.fillText('miraii09.github.io', 350, 830)
    g.fillText(profile.email, 350, 880)
  })
  return { front, back }
}

function strapTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = '#9E182B'; g.fillRect(0, 0, 64, 256)
  g.fillStyle = '#F2AFBC'; for (let y = -64; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 32); g.lineTo(64, y + 46); g.lineTo(0, y + 14); g.fill() }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 4)
  return tex
}

function BadgeRig({ lang, t }) {
  const swing = useRef(), card = useRef()
  const { camera, gl } = useThree()
  const [tex, setTex] = useState(null)
  const strap = useMemo(strapTexture, [])
  const s = useRef({ th: 0.25, thv: 0, ph: 0, phv: 0, spin: 0, spinv: 0, flip: 0, drag: null }).current
  useEffect(() => { let alive = true; faces(lang, t).then((f) => alive && setTex(f)); return () => { alive = false } }, [lang, t])

  // Pointer position on the plane of the badge (z = 0), in scene units.
  const onPlane = (cx, cy) => {
    const r = gl.domElement.getBoundingClientRect()
    const v = new THREE.Vector3(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0.5).unproject(camera)
    const dir = v.sub(camera.position).normalize()
    return camera.position.clone().add(dir.multiplyScalar(-camera.position.z / dir.z))
  }

  useEffect(() => {
    const move = (e) => {
      if (!s.drag) return
      const p = onPlane(e.clientX, e.clientY)
      s.drag.target = Math.max(-1.2, Math.min(1.2, Math.atan2(p.x - PIVOT.x, PIVOT.y - p.y)))
      s.spinv += (e.clientX - s.drag.lx) * 0.004
      s.drag.moved += Math.abs(e.clientX - s.drag.lx) + Math.abs(e.clientY - s.drag.ly)
      s.drag.lx = e.clientX; s.drag.ly = e.clientY
    }
    const up = () => {
      if (!s.drag) return
      if (s.drag.moved < 6) s.flip += Math.PI // a click flips the badge
      s.drag = null; document.body.style.cursor = ''
    }
    addEventListener('pointermove', move); addEventListener('pointerup', up)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up) }
  }, [])

  useFrame((state, dt) => {
    dt = Math.min(dt, 1 / 30)
    if (calm) { swing.current.rotation.set(0, 0, 0); card.current.rotation.y = s.flip; return }
    if (s.drag) { s.thv += (s.drag.target - s.th) * 60 * dt; s.thv *= 0.8 }
    else { s.thv += (-9 * Math.sin(s.th) + Math.sin(state.clock.elapsedTime * 0.7) * 0.15) * dt; s.thv *= 1 - 0.9 * dt }
    s.th += s.thv * dt
    s.phv += (-6 * s.ph - s.thv * 0.4) * dt; s.phv *= 1 - 1.5 * dt; s.ph += s.phv * dt
    // the spin falls back to the nearest face (front or back)
    s.spinv += (s.flip - s.spin) * 14 * dt; s.spinv *= 1 - 3.2 * dt; s.spin += s.spinv * dt * 4
    swing.current.rotation.set(s.ph, 0, s.th)
    card.current.rotation.y = s.spin
  })

  return (
    <group position={PIVOT.toArray()} ref={swing}>
      <mesh position={[0, -STRAP / 2, -0.02]}><planeGeometry args={[0.26, STRAP]} /><meshBasicMaterial map={strap} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -STRAP - 0.05, 0]}><boxGeometry args={[0.5, 0.2, 0.08]} /><meshBasicMaterial color="#3B0B14" /></mesh>
      <group ref={card} position={[0, -STRAP - 0.12 - CH / 2, 0]}
        onPointerDown={(e) => { e.stopPropagation(); s.drag = { target: s.th, moved: 0, lx: e.clientX, ly: e.clientY }; document.body.style.cursor = 'grabbing' }}
        onPointerOver={() => { if (!s.drag) document.body.style.cursor = 'grab' }} onPointerOut={() => { if (!s.drag) document.body.style.cursor = '' }}>
        <mesh><boxGeometry args={[CW + 0.06, CH + 0.06, 0.04]} /><meshBasicMaterial color="#9E182B" /></mesh>
        {tex && <mesh position={[0, 0, 0.022]}><planeGeometry args={[CW, CH]} /><meshBasicMaterial map={tex.front} /></mesh>}
        {tex && <mesh position={[0, 0, -0.022]} rotation={[0, Math.PI, 0]}><planeGeometry args={[CW, CH]} /><meshBasicMaterial map={tex.back} /></mesh>}
      </group>
    </group>
  )
}

export default function Badge({ lang, t }) {
  return (
    <Canvas flat dpr={[1, 2]} camera={{ position: [0, 0, 6.3], fov: 40 }} gl={{ alpha: true, antialias: true }} style={{ touchAction: 'none' }}>
      <BadgeRig lang={lang} t={t} />
    </Canvas>
  )
}
