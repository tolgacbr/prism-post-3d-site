import './style.css'
import * as THREE from 'three'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('App root not found')
}

app.innerHTML = `
  <canvas id="stage" aria-label="Cinematic 3D particle stage"></canvas>

  <header class="site-header" aria-label="Primary navigation">
    <a class="brand" href="#top" aria-label="Prism Post home">
      <span class="brand-mark">P</span>
      <span>PRISM POST</span>
    </a>
    <nav>
      <a href="#work">Work</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Color, finishing, VFX and motion</p>
        <h1 id="hero-title">Post production for films that need a pulse.</h1>
        <p class="hero-lede">
          We shape campaign films, launch visuals and music videos with cinematic grade,
          fluid motion systems and WebGL-ready art direction.
        </p>
        <div class="hero-actions" aria-label="Primary actions">
          <a class="button primary" href="#work">View reel</a>
          <a class="button secondary" href="mailto:studio@prismpost.example">Start a brief</a>
        </div>
      </div>
      <aside class="hero-meta" aria-label="Studio highlights">
        <div>
          <span>01</span>
          <strong>Realtime look-dev</strong>
        </div>
        <div>
          <span>02</span>
          <strong>HDR color pipeline</strong>
        </div>
        <div>
          <span>03</span>
          <strong>3D motion worlds</strong>
        </div>
      </aside>
    </section>

    <section class="ticker" aria-label="Studio capabilities">
      <span>Online Edit</span>
      <span>Color Grade</span>
      <span>VFX Cleanup</span>
      <span>CGI Product Films</span>
      <span>Motion Design</span>
      <span>Sound Polish</span>
    </section>

    <section id="work" class="work-section" aria-labelledby="work-title">
      <div class="section-heading">
        <p class="eyebrow">Selected projects</p>
        <h2 id="work-title">Launch films, kinetic identities and spectral brand worlds.</h2>
      </div>
      <div class="project-grid">
        <article class="project-card">
          <span>Automotive</span>
          <h3>Aster EV Reveal</h3>
          <p>Metallic product film with procedural light trails, interior composites and final grade.</p>
        </article>
        <article class="project-card">
          <span>Music</span>
          <h3>Low Sun Session</h3>
          <p>Performance edit with volumetric haze, analog film damage and expressive title motion.</p>
        </article>
        <article class="project-card">
          <span>Technology</span>
          <h3>Helio OS Keynote</h3>
          <p>Interface choreography, 3D device plates and polished social cutdowns for launch week.</p>
        </article>
      </div>
    </section>

    <section id="services" class="services-section" aria-labelledby="services-title">
      <div class="section-heading compact">
        <p class="eyebrow">Pipeline</p>
        <h2 id="services-title">Built for the last ten percent.</h2>
      </div>
      <div class="service-list">
        <div>
          <span>01</span>
          <h3>Creative conform</h3>
          <p>Editorial precision, version control and delivery checks across every campaign format.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Look and grade</h3>
          <p>Color systems for beauty, tech and documentary work with calibrated HDR review.</p>
        </div>
        <div>
          <span>03</span>
          <h3>VFX and motion</h3>
          <p>Cleanup, compositing, 3D packshots and motion graphics that sit inside the footage.</p>
        </div>
      </div>
    </section>

    <section id="contact" class="contact-section" aria-labelledby="contact-title">
      <p class="eyebrow">New work</p>
      <h2 id="contact-title">Send the rough cut. We will find the glow.</h2>
      <a class="button primary" href="mailto:studio@prismpost.example">studio@prismpost.example</a>
    </section>
  </main>
`

const canvas = document.querySelector<HTMLCanvasElement>('#stage')

if (!canvas) {
  throw new Error('Stage canvas not found')
}

const scene = new THREE.Scene()
scene.fog = new THREE.FogExp2(0x050608, 0.045)

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 120)
camera.position.set(0, 0.7, 9)

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
})

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.outputColorSpace = THREE.SRGBColorSpace

const pointer = new THREE.Vector2()
const targetPointer = new THREE.Vector2()
const startTime = performance.now()

const nebula = createNebula()
scene.add(nebula)

const filmFrames = createFilmFrames()
scene.add(filmFrames)

const beamGroup = createLightBeams()
scene.add(beamGroup)

const keyLight = new THREE.PointLight(0x74f7ff, 9, 22)
keyLight.position.set(-4, 2.5, 4)
scene.add(keyLight)

const warmLight = new THREE.PointLight(0xff6b4a, 4, 18)
warmLight.position.set(3, -1, 5)
scene.add(warmLight)

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function createNebula() {
  const count = 18000
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const color = new THREE.Color()

  for (let i = 0; i < count; i += 1) {
    const stride = i * 3
    const radius = 1.2 + Math.random() * 6.8
    const angle = i * 0.037 + Math.random() * 0.8
    const arm = Math.sin(i * 0.013) * 0.9
    const depth = (Math.random() - 0.5) * 4.8

    positions[stride] = Math.cos(angle + arm) * radius * 0.88
    positions[stride + 1] = (Math.random() - 0.5) * 2.2 + Math.sin(angle * 2.0) * 0.22
    positions[stride + 2] = Math.sin(angle + arm) * radius * 0.46 + depth

    const mix = Math.random()
    color.setHSL(mix < 0.5 ? 0.52 : 0.02, 0.78, 0.52 + Math.random() * 0.25)
    colors[stride] = color.r
    colors[stride + 1] = color.g
    colors[stride + 2] = color.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 0.026,
    vertexColors: true,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  const points = new THREE.Points(geometry, material)
  points.rotation.set(-0.2, 0.05, -0.08)
  return points
}

function createFilmFrames() {
  const group = new THREE.Group()
  const geometries = [
    new THREE.BoxGeometry(1.2, 0.72, 0.035),
    new THREE.BoxGeometry(0.9, 1.2, 0.035),
    new THREE.BoxGeometry(1.55, 0.88, 0.035),
  ]

  const materials = [
    new THREE.MeshStandardMaterial({ color: 0x11151b, emissive: 0x184e55, metalness: 0.7, roughness: 0.24 }),
    new THREE.MeshStandardMaterial({ color: 0x15100f, emissive: 0x5a1f18, metalness: 0.6, roughness: 0.32 }),
    new THREE.MeshStandardMaterial({ color: 0x17181b, emissive: 0x3f3456, metalness: 0.52, roughness: 0.28 }),
  ]

  const placements = [
    [-3.2, 1.05, -0.9],
    [2.9, -0.65, -1.5],
    [1.7, 1.5, -3.0],
    [-1.8, -1.35, -2.2],
  ]

  placements.forEach((placement, index) => {
    const mesh = new THREE.Mesh(geometries[index % geometries.length], materials[index % materials.length])
    mesh.position.set(placement[0], placement[1], placement[2])
    mesh.rotation.set(index * 0.34, -0.62 + index * 0.22, 0.24 - index * 0.12)
    group.add(mesh)

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(mesh.geometry),
      new THREE.LineBasicMaterial({ color: index % 2 ? 0xff765f : 0x8af6ff, transparent: true, opacity: 0.56 }),
    )
    mesh.add(edges)
  })

  return group
}

function createLightBeams() {
  const group = new THREE.Group()
  const material = new THREE.MeshBasicMaterial({
    color: 0x9ee7f0,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  for (let i = 0; i < 6; i += 1) {
    const geometry = new THREE.CylinderGeometry(0.01, 0.16 + i * 0.02, 7.5, 24, 1, true)
    const beam = new THREE.Mesh(geometry, material)
    beam.position.set(-2.7 + i * 1.1, -0.4 + Math.sin(i) * 0.28, -2.8 - i * 0.42)
    beam.rotation.set(Math.PI / 2.2, 0.25 + i * 0.1, -0.55 + i * 0.2)
    group.add(beam)
  }

  return group
}

function onPointerMove(event: PointerEvent) {
  targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1
  targetPointer.y = -(event.clientY / window.innerHeight) * 2 + 1
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function animate() {
  const elapsed = (performance.now() - startTime) / 1000
  pointer.lerp(targetPointer, 0.055)

  const motionScale = reducedMotion ? 0.18 : 1
  nebula.rotation.y = elapsed * 0.026 * motionScale + pointer.x * 0.12
  nebula.rotation.x = -0.2 + pointer.y * 0.045
  filmFrames.rotation.y = Math.sin(elapsed * 0.24) * 0.08 + pointer.x * 0.18
  filmFrames.rotation.x = Math.cos(elapsed * 0.18) * 0.04 - pointer.y * 0.08
  beamGroup.rotation.z = Math.sin(elapsed * 0.18) * 0.06

  camera.position.x = pointer.x * 0.35
  camera.position.y = 0.7 + pointer.y * 0.2
  camera.lookAt(0, 0, 0)

  renderer.render(scene, camera)
  window.requestAnimationFrame(animate)
}

window.addEventListener('pointermove', onPointerMove)
window.addEventListener('resize', onResize)

animate()
