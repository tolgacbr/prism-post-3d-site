import './style.css'
import * as THREE from 'three'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('App root not found')
}

app.innerHTML = `
  <canvas id="stage" aria-label="Abstract grading suite rendered in 3D"></canvas>

  <header class="site-header" aria-label="Primary navigation">
    <a class="brand" href="#top" aria-label="Prism Post home">
      <span>PRISM</span>
      <span>POST</span>
    </a>
    <nav>
      <a href="#reel">Reel</a>
      <a href="#index">Index</a>
      <a href="#contact">Brief</a>
    </nav>
  </header>

  <main id="top" class="page-shell">
    <section class="mark hero-mark" aria-labelledby="hero-title">
      <div class="frame-label">
        <span>THE SUITE</span>
        <span>WEBGL FILM STILL 01</span>
      </div>
      <div class="hero-copy">
        <p class="eyebrow">Color / finishing / invisible effects</p>
        <h1 id="hero-title">A post house built around light.</h1>
      </div>
      <p class="side-note">
        One continuous grading-suite scene. Scroll moves the camera through work,
        texture, signal and silence.
      </p>
    </section>

    <section id="reel" class="mark reel-mark" aria-labelledby="reel-title">
      <div class="chapter">
        <span>02</span>
        <h2 id="reel-title">Projected footage, glass, calibrated darkness.</h2>
      </div>
      <p>
        Campaign films, launch pieces and music videos are finished as one image
        system: edit, grade, clean-up, motion and delivery behaving like a single shot.
      </p>
    </section>

    <section id="index" class="mark index-mark" aria-labelledby="index-title">
      <div class="chapter">
        <span>03</span>
        <h2 id="index-title">Selected work index</h2>
      </div>
      <div class="work-index">
        <a href="mailto:studio@prismpost.example">
          <span>ASTER EV REVEAL</span>
          <span>CGI / grade / launch film</span>
          <span>2026</span>
        </a>
        <a href="mailto:studio@prismpost.example">
          <span>LOW SUN SESSION</span>
          <span>online / beauty pass / title system</span>
          <span>2025</span>
        </a>
        <a href="mailto:studio@prismpost.example">
          <span>HELIO OS KEYNOTE</span>
          <span>interface motion / device compositing</span>
          <span>2025</span>
        </a>
        <a href="mailto:studio@prismpost.example">
          <span>NIGHT SIGNALS</span>
          <span>cleanup / grade / social cutdowns</span>
          <span>2024</span>
        </a>
      </div>
    </section>

    <section class="mark services-mark" aria-labelledby="services-title">
      <div class="chapter">
        <span>04</span>
        <h2 id="services-title">Finishing as a controlled room.</h2>
      </div>
      <dl class="services-list">
        <div>
          <dt>Conform</dt>
          <dd>Timeline discipline, version control and delivery maps.</dd>
        </div>
        <div>
          <dt>Color</dt>
          <dd>Look development, SDR/HDR review and grade continuity.</dd>
        </div>
        <div>
          <dt>Composite</dt>
          <dd>Cleanup, beauty, screens, matte work and motion inserts.</dd>
        </div>
      </dl>
    </section>

    <section id="contact" class="mark contact-mark" aria-labelledby="contact-title">
      <p class="eyebrow">New brief</p>
      <h2 id="contact-title">Bring the rough cut. Leave with the final image.</h2>
      <a class="brief-link" href="mailto:studio@prismpost.example">studio@prismpost.example</a>
    </section>
  </main>
`

const canvas = document.querySelector<HTMLCanvasElement>('#stage')

if (!canvas) {
  throw new Error('Stage canvas not found')
}

const scene = new THREE.Scene()
scene.background = new THREE.Color(0x050506)
scene.fog = new THREE.FogExp2(0x050506, 0.045)

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 80)
camera.position.set(-2.9, 1.45, 8.6)

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
})

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.VSMShadowMap
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 0.86

const pointer = new THREE.Vector2()
const targetPointer = new THREE.Vector2()
let targetScroll = 0
let smoothScroll = 0
const startTime = performance.now()

const suite = new THREE.Group()
scene.add(suite)

const sculpture = createPrismReel()
suite.add(sculpture)

const projectionRig = createProjectionRig()
suite.add(projectionRig)

const dust = createDustField()
scene.add(dust)

const floor = createFloor()
scene.add(floor)

const lightCone = createLightCone()
scene.add(lightCone)

const keyLight = new THREE.SpotLight(0xffd2a1, 45, 28, Math.PI * 0.18, 0.72, 0.7)
keyLight.position.set(-4.2, 5.8, 4.8)
keyLight.target.position.set(0.2, 0.25, -0.4)
keyLight.castShadow = true
keyLight.shadow.mapSize.set(1024, 1024)
scene.add(keyLight, keyLight.target)

const rimLight = new THREE.PointLight(0x6f8fa8, 1.2, 14)
rimLight.position.set(3.4, 1.2, -4.5)
scene.add(rimLight)

const cameraPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.9, 1.45, 8.6),
  new THREE.Vector3(1.15, 1.2, 6.2),
  new THREE.Vector3(3.3, 1.65, 2.6),
  new THREE.Vector3(-0.35, 1.15, -2.4),
])

const targetPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-0.3, 0.5, -0.4),
  new THREE.Vector3(0.15, 0.35, -0.65),
  new THREE.Vector3(-0.8, 0.1, -1.35),
  new THREE.Vector3(0.1, 0.2, -2.9),
])

function createPrismReel() {
  const group = new THREE.Group()
  const palette = [
    new THREE.Color(0xf0a36d),
    new THREE.Color(0x9fb8c7),
    new THREE.Color(0xf4d2a6),
    new THREE.Color(0x7c91a7),
    new THREE.Color(0xc07654),
    new THREE.Color(0xf7ead8),
  ]

  for (let i = 0; i < 7; i += 1) {
    const geometry = new THREE.PlaneGeometry(1.15 + i * 0.045, 3.2 - i * 0.12, 18, 36)
    const position = geometry.attributes.position
    const phase = i * 0.72

    for (let vertex = 0; vertex < position.count; vertex += 1) {
      const y = position.getY(vertex)
      const x = position.getX(vertex)
      const bend = Math.sin(y * 1.65 + phase) * 0.22 + Math.cos(y * 0.8 + phase) * 0.08
      position.setX(vertex, x + bend)
      position.setZ(vertex, Math.sin(y * 1.15 + phase) * 0.16)
    }

    geometry.computeVertexNormals()

    const material = new THREE.MeshPhysicalMaterial({
      color: palette[i % palette.length],
      metalness: 0,
      roughness: 0.08 + i * 0.025,
      transmission: 0.86,
      thickness: 0.65,
      ior: 1.52,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      clearcoat: 1,
      clearcoatRoughness: 0.16,
      attenuationColor: palette[(i + 2) % palette.length],
      attenuationDistance: 1.4 + i * 0.12,
    })

    const slab = new THREE.Mesh(geometry, material)
    const angle = (i / 7) * Math.PI * 2
    slab.position.set(Math.cos(angle) * 0.58, 0.08 + Math.sin(i * 0.7) * 0.16, Math.sin(angle) * 0.58)
    slab.rotation.set(0.08 * Math.sin(i), angle + Math.PI * 0.45, -0.12 + i * 0.045)
    slab.castShadow = false
    slab.receiveShadow = false
    group.add(slab)
  }

  group.rotation.set(0.04, -0.56, -0.04)
  return group
}

function createProjectionRig() {
  const group = new THREE.Group()
  const colors = [0xff9f68, 0xded6c2, 0x88a8b8]

  colors.forEach((color, index) => {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: index === 1 ? 0.38 : 0.28,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.6 - index * 0.24, 0.9 - index * 0.08), material)
    plane.position.set(-0.8 + index * 0.95, 0.45 - index * 0.18, 0.45 - index * 0.72)
    plane.rotation.set(-0.05 + index * 0.12, -0.38 + index * 0.25, 0.04 - index * 0.12)
    group.add(plane)
  })

  return group
}

function createDustField() {
  const count = 1200
  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i += 1) {
    const stride = i * 3
    positions[stride] = (Math.random() - 0.5) * 12
    positions[stride + 1] = Math.random() * 4.2 - 0.5
    positions[stride + 2] = (Math.random() - 0.5) * 10
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const material = new THREE.PointsMaterial({
    color: 0xe8d3bd,
    size: 0.012,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  return new THREE.Points(geometry, material)
}

function createFloor() {
  const group = new THREE.Group()
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x070708,
    roughness: 0.52,
    metalness: 0.08,
  })
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), floorMaterial)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -1.62
  plane.receiveShadow = true
  group.add(plane)

  const sheen = new THREE.Mesh(
    new THREE.CircleGeometry(5.8, 80),
    new THREE.MeshBasicMaterial({
      color: 0x9b6b4a,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  sheen.rotation.x = -Math.PI / 2
  sheen.position.set(-0.55, -1.6, 0.2)
  sheen.scale.set(1.45, 0.38, 1)
  group.add(sheen)

  return group
}

function createLightCone() {
  const geometry = new THREE.CylinderGeometry(0.16, 2.8, 8.5, 48, 1, true)
  const material = new THREE.MeshBasicMaterial({
    color: 0xffc18f,
    transparent: true,
    opacity: 0.055,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const cone = new THREE.Mesh(geometry, material)
  cone.position.set(-1.7, 1.65, 1.45)
  cone.rotation.set(Math.PI * 0.48, 0.05, -0.42)
  return cone
}

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  targetScroll = scrollable > 0 ? window.scrollY / scrollable : 0
}

function onPointerMove(event: PointerEvent) {
  targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1
  targetPointer.y = -(event.clientY / window.innerHeight) * 2 + 1
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  updateScrollProgress()
}

function animate() {
  const elapsed = (performance.now() - startTime) / 1000
  smoothScroll += (targetScroll - smoothScroll) * 0.065
  pointer.lerp(targetPointer, 0.06)

  const pathT = THREE.MathUtils.clamp(smoothScroll, 0, 1)
  const cameraPoint = cameraPath.getPoint(pathT)
  const targetPoint = targetPath.getPoint(pathT)

  camera.position.copy(cameraPoint)
  camera.position.x += pointer.x * 0.24
  camera.position.y += pointer.y * 0.14
  camera.lookAt(targetPoint)

  sculpture.rotation.y = -0.56 + elapsed * 0.075 + pointer.x * 0.09 + smoothScroll * Math.PI * 0.72
  sculpture.rotation.x = 0.04 + pointer.y * 0.05
  projectionRig.rotation.y = Math.sin(elapsed * 0.32) * 0.04 + smoothScroll * 0.4
  dust.rotation.y = elapsed * 0.018
  lightCone.material.opacity = 0.045 + Math.sin(elapsed * 0.45) * 0.012

  renderer.render(scene, camera)
  window.requestAnimationFrame(animate)
}

window.addEventListener('pointermove', onPointerMove)
window.addEventListener('resize', onResize)
window.addEventListener('scroll', updateScrollProgress, { passive: true })

updateScrollProgress()
animate()
