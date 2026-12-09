import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { KEF_PALETTE } from '../constants/kef'

const LOOP_SECONDS = 12
const TAU = Math.PI * 2

/**
 * Creates the iconic 5-arm tapered starburst shape seen behind the Malayalam
 * headline in the reference visual, built for 3D extrusion.
 */
function createStarburstShape(outerRadius: number, innerRadius: number): THREE.Shape {
  const arms = 5
  const shape = new THREE.Shape()
  const halfArmAngle = 0.24
  const halfInnerAngle = 0.14

  for (let i = 0; i < arms; i++) {
    const centerAngle = (i / arms) * TAU - Math.PI / 2 + 0.22
    const a1 = centerAngle - halfInnerAngle
    const a2 = centerAngle - halfArmAngle
    const a3 = centerAngle + halfArmAngle
    const a4 = centerAngle + halfInnerAngle

    const x1 = Math.cos(a1) * innerRadius
    const y1 = Math.sin(a1) * innerRadius
    const x2 = Math.cos(a2) * outerRadius
    const y2 = Math.sin(a2) * outerRadius
    const x3 = Math.cos(a3) * outerRadius
    const y3 = Math.sin(a3) * outerRadius
    const x4 = Math.cos(a4) * innerRadius
    const y4 = Math.sin(a4) * innerRadius

    if (i === 0) shape.moveTo(x1, y1)
    else shape.lineTo(x1, y1)

    shape.lineTo(x2, y2)
    shape.lineTo(x3, y3)
    shape.lineTo(x4, y4)
  }
  shape.closePath()
  return shape
}

function createLeafShape(size: number): THREE.Shape {
  const half = size / 2
  const r = size * 0.48
  const shape = new THREE.Shape()
  shape.moveTo(-half, -half)
  shape.lineTo(half - r, -half)
  shape.quadraticCurveTo(half, -half, half, -half + r)
  shape.lineTo(half, half - r)
  shape.quadraticCurveTo(half, half, half - r, half)
  shape.lineTo(-half + r, half)
  shape.quadraticCurveTo(-half, half, -half, half - r)
  shape.lineTo(-half, -half)
  return shape
}

function createUShape(size: number): THREE.Shape {
  const half = size / 2
  const shape = new THREE.Shape()
  shape.moveTo(-half, half)
  shape.lineTo(half, half)
  shape.lineTo(half, 0)
  shape.absarc(0, 0, half, 0, -Math.PI, true)
  shape.lineTo(-half, half)
  return shape
}

function createOpenBookGroup(pageMat: THREE.Material, spineMat: THREE.Material): THREE.Group {
  const group = new THREE.Group()
  const pageGeo = new THREE.BoxGeometry(0.62, 0.84, 0.04)

  const leftPage = new THREE.Mesh(pageGeo, pageMat)
  leftPage.position.set(-0.29, 0, 0.07)
  leftPage.rotation.y = 0.34
  leftPage.castShadow = true

  const rightPage = new THREE.Mesh(pageGeo, pageMat)
  rightPage.position.set(0.29, 0, 0.07)
  rightPage.rotation.y = -0.34
  rightPage.castShadow = true

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, 0.08), spineMat)
  spine.position.set(0, 0, -0.02)
  spine.castShadow = true

  group.add(leftPage, rightPage, spine)
  return group
}

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      queueMicrotask(() => setWebglFailed(true))
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'

    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      60
    )
    const baseCameraPos = new THREE.Vector3(0, 0.15, 10.5)
    camera.position.copy(baseCameraPos)
    camera.lookAt(0, 0, 0)

    // Studio lighting tuned for Paddy Green backdrop & Turmeric Yellow focal sculpture
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', KEF_PALETTE.paddyGreenShade, 1.35)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.8)
    keyLight.position.set(5, 7, 7)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight('#FFFFFF', 0.65)
    fillLight.position.set(-6, 2, 4)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(KEF_PALETTE.turmericYellow, 0.75)
    rimLight.position.set(3, 5, -5)
    scene.add(rimLight)

    const makeSurfaceMat = (hex: string, roughness = 0.36, metalness = 0.05) =>
      new THREE.MeshStandardMaterial({ color: hex, roughness, metalness })

    const yellowFaceMat = makeSurfaceMat(KEF_PALETTE.turmericYellow, 0.34, 0.06)
    const yellowSideMat = makeSurfaceMat(KEF_PALETTE.turmericYellowShade, 0.42, 0.08)

    const greenFaceMat = makeSurfaceMat(KEF_PALETTE.paddyGreen, 0.42, 0.04)
    const greenSideMat = makeSurfaceMat(KEF_PALETTE.paddyGreenShade, 0.48, 0.06)

    const redFaceMat = makeSurfaceMat(KEF_PALETTE.lateriteRed)
    const redSideMat = makeSurfaceMat(KEF_PALETTE.lateriteRedShade, 0.42, 0.06)

    const blueFaceMat = makeSurfaceMat(KEF_PALETTE.backwaterBlue)
    const blueSideMat = makeSurfaceMat(KEF_PALETTE.backwaterBlueShade, 0.42, 0.06)

    const whiteMat = makeSurfaceMat(KEF_PALETTE.white, 0.32, 0.03)
    const inkMat = makeSurfaceMat(KEF_PALETTE.ink, 0.4, 0.08)

    const stageGroup = new THREE.Group()
    scene.add(stageGroup)

    // 1. HERO STARBURST SCULPTURE (Positioned behind upper-right of "പഠിച്ചി / ട്ടെന്തിനാ?")
    const starburstGeo = new THREE.ExtrudeGeometry(createStarburstShape(1.58, 0.32), {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3,
    })
    starburstGeo.translate(0, 0, -0.17)
    const starburstMesh = new THREE.Mesh(starburstGeo, [yellowFaceMat, yellowSideMat])
    const starburstBasePos = new THREE.Vector3(1.85, 1.15, -1.2)
    starburstMesh.position.copy(starburstBasePos)
    starburstMesh.castShadow = true
    stageGroup.add(starburstMesh)

    // 2. SURROUNDING KEF ARCHITECTURAL TILES & KNOWLEDGE PRISMS (Framed around periphery)
    const tileExtrude: THREE.ExtrudeGeometryOptions = {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 3,
      curveSegments: 28,
    }

    const leafGeo = new THREE.ExtrudeGeometry(createLeafShape(0.85), tileExtrude)
    leafGeo.translate(0, 0, -0.16)
    const leafTile = new THREE.Mesh(leafGeo, [greenFaceMat, greenSideMat])

    const redGeo = new THREE.BoxGeometry(0.76, 0.76, 0.34)
    const redTile = new THREE.Mesh(redGeo, [redSideMat, redFaceMat, redFaceMat, redSideMat, redFaceMat, redSideMat])

    const uGeo = new THREE.ExtrudeGeometry(createUShape(0.84), tileExtrude)
    uGeo.translate(0, 0, -0.16)
    const uTile = new THREE.Mesh(uGeo, [blueFaceMat, blueSideMat])

    const leftBook = createOpenBookGroup(whiteMat, inkMat)
    leftBook.scale.setScalar(0.88)

    const rightBook = createOpenBookGroup(whiteMat, blueFaceMat)
    rightBook.scale.setScalar(0.82)

    const floatingItems: Array<{
      obj: THREE.Object3D
      basePos: THREE.Vector3
      baseRot: THREE.Euler
      ampY: number
      phase: number
      desktopX: number
      mobileX: number
    }> = [
      {
        obj: leafTile,
        basePos: new THREE.Vector3(-4.1, 1.55, -2.1),
        baseRot: new THREE.Euler(0.18, 0.35, -0.12),
        ampY: 0.16,
        phase: 0.4,
        desktopX: -4.1,
        mobileX: -2.05,
      },
      {
        obj: leftBook,
        basePos: new THREE.Vector3(-4.35, -0.95, -1.6),
        baseRot: new THREE.Euler(0.22, 0.48, -0.16),
        ampY: 0.18,
        phase: 1.7,
        desktopX: -4.35,
        mobileX: -2.1,
      },
      {
        obj: redTile,
        basePos: new THREE.Vector3(4.2, -1.35, -1.8),
        baseRot: new THREE.Euler(-0.24, -0.45, 0.18),
        ampY: 0.15,
        phase: 2.9,
        desktopX: 4.2,
        mobileX: 2.05,
      },
      {
        obj: uTile,
        basePos: new THREE.Vector3(-3.3, -2.35, -2.4),
        baseRot: new THREE.Euler(0.14, 0.25, 0.08),
        ampY: 0.14,
        phase: 3.8,
        desktopX: -3.3,
        mobileX: -1.75,
      },
      {
        obj: rightBook,
        basePos: new THREE.Vector3(4.3, 0.35, -2.3),
        baseRot: new THREE.Euler(-0.18, -0.42, 0.12),
        ampY: 0.17,
        phase: 4.7,
        desktopX: 4.3,
        mobileX: 2.1,
      },
    ]

    floatingItems.forEach((item) => {
      item.obj.position.copy(item.basePos)
      item.obj.rotation.copy(item.baseRot)
      stageGroup.add(item.obj)
    })

    // 3. SUBTLE BACKWATER WAVE RIBBONS IN DEEP STAGE FLOOR
    const waveGroup = new THREE.Group()
    waveGroup.position.set(0, -2.55, -2.2)
    stageGroup.add(waveGroup)

    const waveSegments = 64
    const waveWidth = 10.5
    const waveRibbons: {
      geo: THREE.BufferGeometry
      basePositions: Float32Array
      phaseOffset: number
      amp: number
    }[] = []

    const waveColors = [greenSideMat, blueSideMat, greenSideMat]
    for (let w = 0; w < 3; w++) {
      const pts: THREE.Vector3[] = []
      const yBase = (1 - w) * 0.22
      for (let s = 0; s <= waveSegments; s++) {
        const x = (s / waveSegments - 0.5) * waveWidth
        pts.push(new THREE.Vector3(x, yBase, 0))
      }
      const curve = new THREE.CatmullRomCurve3(pts)
      const tubeGeo = new THREE.TubeGeometry(curve, waveSegments, 0.032, 8, false)
      const basePositions = Float32Array.from(
        (tubeGeo.attributes.position as THREE.BufferAttribute).array
      )
      const mesh = new THREE.Mesh(tubeGeo, waveColors[w])
      mesh.position.z = (w - 1) * 0.25
      waveGroup.add(mesh)
      waveRibbons.push({
        geo: tubeGeo,
        basePositions,
        phaseOffset: w * 0.65,
        amp: 0.09,
      })
    }

    // Smooth pointer parallax
    const pointerTarget = { x: 0, y: 0 }
    const pointerCurrent = { x: 0, y: 0 }

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return
      const rect = container.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1)
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1)
    }

    const handlePointerLeave = () => {
      pointerTarget.x = 0
      pointerTarget.y = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave)

    const updateSize = () => {
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      renderer.setSize(w, h, false)
      camera.aspect = w / h

      const isNarrow = w < 640
      baseCameraPos.z = isNarrow ? 11.4 : 10.2
      starburstBasePos.set(isNarrow ? 1.15 : 1.75, isNarrow ? 0.92 : 1.05, -1.2)
      starburstMesh.scale.setScalar(isNarrow ? 0.82 : 1.0)

      floatingItems.forEach((item) => {
        item.basePos.x = isNarrow ? item.mobileX : item.desktopX
      })

      camera.updateProjectionMatrix()
    }

    updateSize()
    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(container)

    let isVisible = true
    let isInView = true
    let rafId = 0
    const startTime = performance.now()

    const handleVisibility = () => {
      isVisible = document.visibilityState === 'visible'
    }
    document.addEventListener('visibilitychange', handleVisibility)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(container)

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame)
      if (!isVisible || !isInView) return

      const elapsed = prefersReducedMotion ? 0 : (now - startTime) / 1000
      const phase = ((elapsed % LOOP_SECONDS) / LOOP_SECONDS) * TAU

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045

      camera.position.x = baseCameraPos.x + Math.sin(phase) * 0.25 + pointerCurrent.x * 0.35
      camera.position.y = baseCameraPos.y + Math.sin(phase * 2) * 0.12 - pointerCurrent.y * 0.22
      camera.position.z = baseCameraPos.z + Math.cos(phase) * 0.25
      camera.lookAt(0, 0, 0)

      // Starburst continuous 3D rotation & sculptural breathing (1 full 72deg arm symmetry step = 1/5 turn, or full 360deg seamless turn per loop!)
      starburstMesh.position.x = starburstBasePos.x + Math.sin(phase) * 0.08
      starburstMesh.position.y = starburstBasePos.y + Math.cos(phase) * 0.12
      starburstMesh.rotation.z = -phase * 0.2 * 5 // exact 1 full rotation per 12s loop
      starburstMesh.rotation.y = Math.sin(phase) * 0.26 + pointerCurrent.x * 0.12
      starburstMesh.rotation.x = Math.cos(phase) * 0.16 - pointerCurrent.y * 0.1

      // Surrounding education & KEF tile sculptures
      floatingItems.forEach((item) => {
        item.obj.position.x = item.basePos.x
        item.obj.position.y = item.basePos.y + Math.sin(phase + item.phase) * item.ampY
        item.obj.rotation.x = item.baseRot.x + Math.sin(phase + item.phase) * 0.14
        item.obj.rotation.y = item.baseRot.y + Math.cos(phase + item.phase) * 0.18
      })

      // Subtle continuous backwater wave flow
      waveRibbons.forEach((ribbon, idx) => {
        const posAttr = ribbon.geo.attributes.position as THREE.BufferAttribute
        const base = ribbon.basePositions
        const count = posAttr.count
        for (let i = 0; i < count; i++) {
          const x = base[i * 3]
          const y = base[i * 3 + 1]
          const waveOffset = Math.sin(x * 1.4 - phase * 2 + ribbon.phaseOffset) * ribbon.amp
          posAttr.setY(i, y + waveOffset)
        }
        posAttr.needsUpdate = true
        waveGroup.children[idx].position.y = Math.sin(phase + idx * 0.5) * 0.03
      })

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (webglFailed) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 200 200"
          className="absolute right-[8%] top-[10%] h-56 w-56 sm:h-80 sm:w-80 text-[#FEB447] opacity-85"
          fill="currentColor"
        >
          <path d="M100 10L116 74L184 54L130 102L178 164L108 132L76 190L78 122L16 112L74 82L54 20Z" />
        </svg>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 select-none"
      aria-hidden="true"
    />
  )
}
