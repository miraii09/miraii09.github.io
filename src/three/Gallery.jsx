import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { nameOf } from '../data/projects.js'

const OAT = '#F2E0D2'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// A curved panel. The vertex shader bends it like the template's images:
// a fixed curve, plus an extra bend while the gallery moves fast.
const vertex = /* glsl */ `
uniform float uBend;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.z += -p.x * p.x * 0.07 + sin(uv.y * 3.14159) * uBend - (p.x * p.x) * uBend * 0.12;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`
const fragment = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uScale, uSize;
uniform float uOpacity, uDim;
varying vec2 vUv;
void main() {
  vec2 uv = (vUv - 0.5) * uScale + 0.5;           // "object-fit: cover"
  vec4 c = texture2D(uTex, uv);
  vec2 q = abs(vUv - 0.5) * uSize - (uSize * 0.5 - 0.12); // rounded corners
  float d = length(max(q, 0.0)) - 0.12;
  float a = 1.0 - smoothstep(-0.01, 0.01, d);
  gl_FragColor = vec4(mix(c.rgb, vec3(0.949, 0.878, 0.824), uDim), a * uOpacity);
  #include <colorspace_fragment>
}`

const W = 3.2, H = 2.0

// Where an item sits when it is "d" steps away from the active one: a spiral that
// comes towards the camera. Active (d = 0) sits left of the centre text on wide
// screens, above it on narrow ones.
function place(d, narrow, out) {
  const a = (narrow ? Math.PI / 2 : Math.PI) + d * 1.05
  // the radius grows with the distance, so far panels keep a ring around the centre: a vortex
  const r = (narrow ? 2.0 : 3.6) + (d > 0 ? d * (narrow ? 1.5 : 2.1) : -d * 0.6)
  out.position.set(Math.cos(a) * r * (narrow ? 0.95 : 1.15), Math.sin(a) * r * (narrow ? 0.85 : 0.62) + (narrow ? 0.5 : 0), -d * 4.6)
  out.rotation.set(Math.sin(a) * 0.12, -Math.cos(a) * 0.32, Math.sin(a + 0.6) * 0.14)
  out.opacity = THREE.MathUtils.clamp(1 - Math.max(-d - 0.3, 0) * 2.6, 0, 1) * THREE.MathUtils.clamp(1 - (d - 5.5) * 0.5, 0, 1)
}

// Text card for projects that have no photo or video.
function nameCard(p, lang) {
  const c = document.createElement('canvas')
  c.width = 1024; c.height = 640
  const g = c.getContext('2d')
  g.fillStyle = '#9E182B'; g.fillRect(0, 0, 1024, 640)
  g.fillStyle = '#F9CBD6'
  g.font = '400 80px Skylens, "Manrope Variable", sans-serif'
  g.fillText(nameOf(p, lang).toLowerCase(), 70, 300, 880)
  g.font = '600 34px "Manrope Variable", sans-serif'; g.fillStyle = '#F2E0D2'
  g.fillText(p.tools.join(' · '), 72, 380, 880)
  g.fillText(p.date, 72, 560)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function Panel({ p, i, nav, narrow, lang, onPick, active }) {
  const mesh = useRef()
  const hover = useRef(false)
  const state = useMemo(() => ({ position: new THREE.Vector3(), rotation: new THREE.Euler(), opacity: 1 }), [])
  const geo = useMemo(() => new THREE.PlaneGeometry(W, H, 32, 16), [])
  const mat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, transparent: true, side: THREE.DoubleSide, depthWrite: false,
    uniforms: { uTex: { value: null }, uScale: { value: new THREE.Vector2(1, 1) }, uSize: { value: new THREE.Vector2(W, H) }, uOpacity: { value: 0 }, uBend: { value: 0 }, uDim: { value: 0 } },
  }), [])
  const video = useRef(null)

  const cover = (w, h) => {
    const pa = W / H, ta = w / h
    mat.uniforms.uScale.value.set(ta > pa ? pa / ta : 1, ta > pa ? 1 : ta / pa)
  }

  // Poster image (or the name card) first.
  useEffect(() => {
    if (!p.poster && !p.image) {
      document.fonts.load('80px Skylens').catch(() => {}).then(() => { mat.uniforms.uTex.value = nameCard(p, lang); cover(1024, 640) })
      return
    }
    new THREE.TextureLoader().load('./media/' + (p.poster || p.image) + '.jpg', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace
      if (!mat.uniforms.uTex.value?.isVideoTexture) { mat.uniforms.uTex.value = tex; cover(tex.image.width, tex.image.height) }
    })
  }, [p, lang, mat])

  // The demo plays on the panel only while it is the active project. The files have no sound.
  useEffect(() => {
    if (!p.video || calm) return
    if (i === active) {
      if (!video.current) {
        const v = document.createElement('video')
        Object.assign(v, { src: './media/' + p.video + '.mp4', muted: true, loop: true, playsInline: true, preload: 'auto' })
        v.setAttribute('muted', '')
        v.addEventListener('loadeddata', () => {
          const tex = new THREE.VideoTexture(v)
          tex.colorSpace = THREE.SRGBColorSpace
          mat.uniforms.uTex.value = tex; cover(v.videoWidth, v.videoHeight)
        }, { once: true })
        video.current = v
      }
      video.current.play().catch(() => {})
    } else video.current?.pause()
  }, [active, i, p, mat])

  useFrame((_, dt) => {
    const d = i - nav.current.s
    place(d, narrow, state)
    const m = mesh.current
    m.position.copy(state.position)
    m.rotation.copy(state.rotation)
    const k = 1 - Math.exp(-dt * 8)
    const sc = THREE.MathUtils.lerp(m.scale.x, (hover.current ? 1.05 : 1) * (narrow ? 0.82 : 1), k)
    m.scale.setScalar(sc)
    mat.uniforms.uOpacity.value = state.opacity
    mat.uniforms.uBend.value = THREE.MathUtils.clamp(nav.current.v * 0.9, -0.6, 0.6)
    mat.uniforms.uDim.value = THREE.MathUtils.lerp(mat.uniforms.uDim.value, nav.current.s > -0.5 && Math.abs(d) > 0.5 ? 0.18 : 0, k)
    m.visible = state.opacity > 0.01
  })

  return (
    <mesh ref={mesh} geometry={geo} material={mat}
      onClick={(e) => { if (e.delta > 6 || mat.uniforms.uOpacity.value < 0.2) return; e.stopPropagation(); onPick(i) }}
      onPointerOver={(e) => { e.stopPropagation(); hover.current = true; document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { hover.current = false; document.body.style.cursor = '' }} />
  )
}

function Rig({ nav, onFrame }) {
  const { camera, pointer } = useThree()
  useFrame((_, dt) => {
    const n = nav.current
    const k = calm ? 1 : 1 - Math.exp(-dt * 5)
    const before = n.s
    n.s += (n.target - n.s) * k
    n.v = THREE.MathUtils.lerp(n.v, (n.s - before) / Math.max(dt, 0.001) * 0.12, 0.2)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, calm ? 0 : pointer.x * 0.5, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, calm ? 0 : pointer.y * 0.3, 0.05)
    camera.lookAt(0, 0, -4)
    onFrame(n.s)
  })
  return null
}

export default function Gallery({ items, nav, lang, active, onPick, onFrame }) {
  const [narrow, setNarrow] = useState(() => innerWidth < innerHeight * 1.05)
  useEffect(() => {
    const f = () => setNarrow(innerWidth < innerHeight * 1.05)
    addEventListener('resize', f); return () => removeEventListener('resize', f)
  }, [])
  return (
    <Canvas flat dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={[OAT]} />
      <Rig nav={nav} onFrame={onFrame} />
      {items.map((p, i) => <Panel key={p.id} p={p} i={i} nav={nav} narrow={narrow} lang={lang} onPick={onPick} active={active} />)}
    </Canvas>
  )
}
