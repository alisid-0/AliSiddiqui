import * as THREE from 'three'

// Three floors joined by moving parcels: servers, warehouse, car lot.
// The page behind is white, so the canvas is transparent.

const INK = 0x1b1d22
const BLUE = 0x2450e0
const YELLOW = 0xffc400
const RED = 0xe0301e
const WHITE = 0xffffff
const SIZE = 10

const cache = new Map()
const mat = (color) => {
  if (!cache.has(color)) cache.set(color, new THREE.MeshLambertMaterial({ color }))
  return cache.get(color)
}

function box(parent, w, h, d, color, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'number' ? mat(color) : color)
  m.position.set(x, y + h / 2, z)
  m.castShadow = true
  m.receiveShadow = true
  parent.add(m)
  return m
}

function wheel(parent, r, x, y, z) {
  for (const [radius, width, color] of [[r, 0.22, INK], [r * 0.5, 0.25, 0xc9ced4]]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20).rotateX(Math.PI / 2), mat(color))
    m.position.set(x, y, z)
    m.castShadow = true
    parent.add(m)
  }
}

function stripe(parent, w, d, x, z) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(WHITE))
  m.rotation.x = -Math.PI / 2
  m.position.set(x, 0.02, z)
  m.receiveShadow = true
  parent.add(m)
}

function carton(parent, s, x, y, z) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  box(g, s, s * 0.78, s, 0xcb8f55)
  box(g, s * 0.2, 0.02, s * 1.01, 0xe9bd8a, 0, s * 0.775)
  box(g, s * 0.32, s * 0.24, 0.02, WHITE, s * 0.2, s * 0.3, s * 0.505)
  parent.add(g)
  return g
}

function pallet(parent, x, z, layers) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  box(g, 1.5, 0.14, 1.5, 0xb77d45)
  for (let l = 0; l < layers; l++) for (const i of [-0.36, 0.36]) for (const j of [-0.36, 0.36]) carton(g, 0.7, i, 0.15 + l * 0.545, j)
  parent.add(g)
}

function forklift(parent, x, z, angle) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = angle
  box(g, 1.7, 0.55, 1.15, WHITE, -0.15, 0.35)
  box(g, 0.5, 0.75, 1.2, 0xe4e5e8, -0.98, 0.4)
  box(g, 0.55, 0.14, 0.62, INK, -0.35, 0.9)
  box(g, 0.14, 0.6, 0.62, INK, -0.65, 0.9)
  for (const i of [-0.8, 0.5]) for (const j of [-0.5, 0.5]) box(g, 0.09, 1.35, 0.09, INK, i, 0.88, j)
  box(g, 1.5, 0.1, 1.15, WHITE, -0.15, 2.2)
  for (const j of [-0.38, 0.38]) {
    box(g, 0.13, 2.3, 0.13, INK, 0.86, 0.15, j)
    box(g, 1.15, 0.07, 0.17, INK, 1.45, 0.1, j)
  }
  for (const i of [-0.75, 0.5]) for (const j of [-0.56, 0.56]) wheel(g, 0.3, i, 0.3, j)
  parent.add(g)
}

function car(parent, x, z, color, tall) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  const body = new THREE.Shape()
  body.moveTo(-2.15, 0.35)
  body.lineTo(-2.2, 0.95)
  body.quadraticCurveTo(-2.15, 1.12, -1.9, 1.14)
  body.lineTo(1.05, 1.12)
  body.quadraticCurveTo(1.95, 1.02, 2.15, 0.82)
  body.lineTo(2.2, 0.35)
  body.closePath()
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(body, { depth: 1.7, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }), mat(color))
  shell.position.z = -0.85
  const h = tall ? 1.95 : 1.72
  const cab = new THREE.Shape()
  cab.moveTo(tall ? -2 : -1.6, 1.1)
  cab.lineTo(tall ? -1.85 : -1.05, h)
  cab.lineTo(0.2, h)
  cab.lineTo(1, 1.1)
  cab.closePath()
  const glass = new THREE.Mesh(new THREE.ExtrudeGeometry(cab, { depth: 1.5, bevelEnabled: false }), mat(0x2c3a48))
  glass.position.z = -0.75
  for (const m of [shell, glass]) {
    m.castShadow = true
    m.receiveShadow = true
    g.add(m)
  }
  box(g, tall ? 2.1 : 1.32, 0.07, 1.46, color, tall ? -0.82 : -0.42, h)
  for (const i of [-1.32, 1.3]) for (const j of [-0.86, 0.86]) wheel(g, 0.4, i, 0.4, j)
  for (const j of [-0.62, 0.62]) box(g, 0.06, 0.14, 0.3, 0xfff6d8, 2.22, 0.72, j)
  parent.add(g)
  return g
}

// Server faces are drawn once per light pattern, then swapped to blink.
function rackFace() {
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 384
  const g = c.getContext('2d')
  g.fillStyle = '#1c2029'
  g.fillRect(0, 0, 128, 384)
  for (let i = 0; i < 9; i++) {
    const y = 14 + i * 40
    g.fillStyle = '#343b49'
    g.fillRect(8, y, 112, 30)
    for (let k = 0; k < 4; k++) {
      if (Math.random() < 0.28) continue
      g.fillStyle = ['#ffc400', '#4fe0a0', '#4fe0a0', '#ffffff'][Math.floor(Math.random() * 4)]
      g.fillRect(16 + k * 15, y + 10, 9, 9)
    }
    g.fillStyle = '#6b7587'
    g.fillRect(80, y + 12, 34, 5)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return new THREE.MeshLambertMaterial({ map: t })
}

export function createFloors(canvas, { still = false, onPick = () => {}, onHover = () => {} } = {}) {
  cache.clear()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 220)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 1.9))
  const sun = new THREE.DirectionalLight(0xffffff, 2.2)
  sun.position.set(-14, 34, 18)
  sun.castShadow = true
  sun.shadow.mapSize.set(4096, 4096)
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 90 })
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  scene.add(sun)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.16 }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.62
  ground.receiveShadow = true
  scene.add(ground)

  const floors = [BLUE, YELLOW, RED].map((color, i) => {
    const g = new THREE.Group()
    g.userData = { index: i, lift: 0 }
    box(g, SIZE, 0.6, SIZE, color, 0, -0.6, 0)
    scene.add(g)
    return g
  })
  const [systems, warehouse, vehicles] = floors

  // Systems
  const faces = Array.from({ length: 6 }, rackFace)
  const racks = []
  for (const z of [-3, 0.6]) {
    for (let i = 0; i < 5; i++) {
      const x = -3.6 + i * 1.75
      box(systems, 1.5, 4.2, 1.7, 0x1c2029, x, 0, z)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 4.05), faces[(i + (z > 0 ? 3 : 0)) % 6])
      face.position.set(x, 2.1, z + 0.86)
      systems.add(face)
      racks.push(face)
    }
  }
  box(systems, 2.6, 0.1, 1.2, WHITE, 2.6, 1.1, 3.6)
  for (const i of [-1.1, 1.1]) box(systems, 0.12, 1.1, 1, WHITE, 2.6 + i, 0, 3.6)
  box(systems, 1.3, 0.85, 0.08, INK, 2.6, 1.35, 3.4)
  box(systems, 1.18, 0.7, 0.02, 0x9fd8ff, 2.6, 1.43, 3.45)

  // Warehouse
  const items = []
  for (const [n, z] of [[0, -3.4], [1, -0.9]]) {
    box(warehouse, SIZE, 0.16, 1.15, 0x2a2d34, 0, 0.46, z)
    for (const s of [-0.65, 0.65]) box(warehouse, SIZE, 0.24, 0.12, WHITE, 0, 0.5, z + s)
    for (let x = -4.6; x < 5; x += 2.3) box(warehouse, 0.16, 0.5, 1.1, WHITE, x, 0, z)
    const gate = 0.2 + n * 0.4
    for (const s of [-0.86, 0.86]) box(warehouse, 0.7, 2.1, 0.16, RED, gate, 0, z + s)
    box(warehouse, 0.7, 0.36, 1.88, RED, gate, 1.95, z)
    for (let k = 0; k < 6; k++) {
      const g = new THREE.Group()
      const parts = new THREE.Group()
      box(parts, 0.4, 0.12, 0.62, INK, -0.12)
      box(parts, 0.22, 0.2, 0.34, WHITE, 0.24)
      g.add(parts)
      const full = carton(g, 0.8, 0, 0, 0)
      g.position.set(-4.6 + k * (9.2 / 6) + n * 0.5, 0.62, z)
      warehouse.add(g)
      items.push({ g, parts, full, gate, speed: 0.8 + n * 0.2 })
    }
  }
  forklift(warehouse, -1.4, 2.8, 0.15)
  pallet(warehouse, 1.3, 2.4, 2)
  pallet(warehouse, 3.8, 3.4, 3)

  // Vehicles
  for (const z of [-4.5, -1.5, 1.5, 4.5]) stripe(vehicles, 7, 0.14, 0.2, z)
  const cars = [car(vehicles, 0.3, -3, WHITE, false), car(vehicles, 0.3, 0, INK, true), car(vehicles, 0.3, 3, YELLOW, false)]

  // Parcels that hop from floor to floor.
  const parcels = Array.from({ length: 8 }, (_, i) => {
    const m = box(scene, 0.55, 0.3, 0.55, i % 4 ? 0xff8a1f : INK, 0, 0, 0)
    m.userData.at = i / 4
    return m
  })

  let wide = true
  let hovered = null
  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    wide = w > 700
    // A row across the page on desktop, a stack on phones.
    const spots = wide ? [[-11.5, 11.5], [0, 0], [11.5, -11.5]] : [[-9.6, -9.6], [0.4, 0.4], [10.4, 10.4]]
    floors.forEach((f, i) => f.position.set(spots[i][0], f.position.y, spots[i][1]))
    const across = wide ? 47.5 : 15.4
    const tall = Math.max((across * h) / w, wide ? 14.5 : 36)
    camera.top = tall / 2
    camera.bottom = -tall / 2
    camera.left = (-tall / 2) * (w / h)
    camera.right = (tall / 2) * (w / h)
    const look = wide ? new THREE.Vector3(0, 1.4, 0) : new THREE.Vector3(0.4, 1.6, 0.4)
    camera.position.copy(look).add(new THREE.Vector3(45, 37.5, 45))
    camera.lookAt(look)
    camera.updateProjectionMatrix()
    layParcels()
    draw()
  }

  function layParcels() {
    const s = Math.SQRT1_2
    for (const p of parcels) {
      const t = p.userData.at % 2
      const gap = t < 1 ? 0 : 1
      const a = floors[gap].position
      const b = floors[gap + 1].position
      const dir = new THREE.Vector3(b.x - a.x, 0, b.z - a.z)
      const len = dir.length()
      dir.normalize()
      const start = SIZE * s - 0.7
      const d = start + (len - 2 * start) * (t % 1)
      p.position.set(a.x + dir.x * d, -0.45, a.z + dir.z * d)
      p.visible = d > SIZE * s + 0.1 && d < len - SIZE * s - 0.1
    }
  }

  const draw = () => renderer.render(scene, camera)

  const ray = new THREE.Raycaster()
  function under(e) {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera)
    let o = ray.intersectObjects(floors, true)[0]?.object
    while (o && !floors.includes(o)) o = o.parent
    return o || null
  }
  function hover(f) {
    if (f === hovered) return
    hovered = f
    canvas.style.cursor = f ? 'pointer' : ''
    onHover(f ? f.userData.index : null)
    wake()
  }
  const move = (e) => e.pointerType === 'mouse' && hover(under(e))
  const leave = () => hover(null)
  const click = (e) => {
    const f = under(e)
    if (f) onPick(f.userData.index)
  }

  let raf = 0
  let last = 0
  let blink = 0
  let clock = 0
  let visible = true
  function frame(now) {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    clock += dt
    let moving = false
    for (const f of floors) {
      const goal = f === hovered ? 0.9 : 0
      f.position.y += (goal - f.position.y) * (still ? 1 : Math.min(1, dt * 9))
      if (Math.abs(goal - f.position.y) > 0.004) moving = true
    }
    if (!still) {
      for (const it of items) {
        it.g.position.x += it.speed * dt
        if (it.g.position.x > 4.65) it.g.position.x -= 9.2
        const done = it.g.position.x > it.gate
        it.parts.visible = !done
        it.full.visible = done
        it.g.scale.setScalar(Math.min(1, (4.65 - Math.abs(it.g.position.x)) * 4 + 0.01))
      }
      for (const p of parcels) p.userData.at += dt * 0.22
      layParcels()
      blink += dt
      if (blink > 0.35) {
        blink = 0
        const r = racks[Math.floor(Math.random() * racks.length)]
        r.material = faces[Math.floor(Math.random() * faces.length)]
      }
      // The front car pulls out, waits, and backs in again.
      const t = clock % 14
      const ease = (k) => k * k * (3 - 2 * k)
      cars[2].position.x = 0.3 + 1.9 * (t < 2 ? ease(t / 2) : t < 5 ? 1 : t < 7.5 ? 1 - ease((t - 5) / 2.5) : 0)
    }
    draw()
    if (visible && (!still || moving)) raf = requestAnimationFrame(frame)
  }
  function wake() {
    if (raf || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  items.forEach((it) => {
    const done = it.g.position.x > it.gate
    it.parts.visible = !done
    it.full.visible = done
  })

  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas)
  const sight = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) wake()
  })
  sight.observe(canvas)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerleave', leave)
  canvas.addEventListener('click', click)
  resize()
  wake()

  return {
    lift(i) { hover(i == null ? null : floors[i]) },
    stop() {
      visible = false
      cancelAnimationFrame(raf)
      sizes.disconnect()
      sight.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('click', click)
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      faces.forEach((f) => { f.map.dispose(); f.dispose() })
      renderer.dispose()
    },
  }
}
