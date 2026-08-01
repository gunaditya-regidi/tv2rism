'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import * as THREE from 'three'
import { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'

// Import standard homepage sections to render below the WebGL intro
import AILabs from '@/components/Home/AILabs'
import ServicesBento from '@/components/Home/ServicesBento'
import Founder from '@/components/Home/Founder'
import OttFlagship from '@/components/Home/OttFlagship'
import BrandArchitecture from '@/components/Home/BrandArchitecture'
import Industries from '@/components/Home/Industries'
import Perks from '@/components/Home/perks'
import Work from '@/components/Home/work'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const startWebGL = () => {
      const ASSET_BASE_URL = "https://api.getlayers.ai/storage/v1/object/public/public/assets/laocoon-59f84455c6"
      const canvas = document.querySelector('#webgl') as HTMLCanvasElement
      if (!canvas) return

      let gltfModel: THREE.Group | undefined
      let modelPivot: THREE.Group | undefined
      let mixer: THREE.AnimationMixer | null = null
      const clock = new THREE.Clock()
      let currentScroll = 0
      let mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0
      let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2
      let outerCursorX = window.innerWidth / 2, outerCursorY = window.innerHeight / 2

      const shaderUniforms = {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 }
      }

      const sparkCount = 450
      const sparkData: Array<{
        speedX: number
        speedY: number
        speedZ: number
        swaySpeed: number
        swayRadius: number
        phase: number
      }> = []

      const sizes = { width: window.innerWidth, height: window.innerHeight }

      // Setup Scene, Camera, Renderer
      const scene = new THREE.Scene()
      scene.background = new THREE.Color('#000000')
      scene.fog = new THREE.FogExp2('#000000', 0.01)

      const camera = new THREE.PerspectiveCamera(50, sizes.width / sizes.height, 0.1, 100)
      camera.position.set(0, 0.2, 3.0)
      scene.add(camera)

      // Create Background Wave Shader
      const createBackgroundShader = (cam: THREE.PerspectiveCamera) => {
        const vertexShader = `
          varying vec2 vUv;
          void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `

        const fragmentShader = `
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uResolution;
          uniform vec2 uMouse;
          uniform float uScroll;

          float hash(float n) { return fract(sin(n) * 43758.5453123); }
          float noise(in vec3 x) {
              vec3 p = floor(x);
              vec3 f = fract(x);
              f = f*f*(3.0-2.0*f);
              float n = p.x + p.y*57.0 + 113.0*p.z;
              return mix(mix(mix(hash(n+  0.0), hash(n+  1.0), f.x),
                             mix(hash(n+ 57.0), hash(n+ 58.0), f.x), f.y),
                         mix(mix(hash(n+113.0), hash(n+114.0), f.x),
                             mix(hash(n+170.0), hash(n+171.0), f.x), f.y), f.z);
          }

          void main() {
              vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
              float aspect = uResolution.x / uResolution.y;
              float time = uTime * 0.08;
              float scroll = uScroll;
              
              float angle1 = 0.6;
              float angle2 = -0.7;
              float angle3 = 1.2;
              
              float freq1 = 2.4;
              float freq2 = 3.2;
              float freq3 = 4.0;
              
              vec2 warpedUv = uv;
              float scrollDeform = scroll * 5.0;
              
              warpedUv.x += sin(uv.y * 2.5 + time * 0.2 + scrollDeform) * 0.35;
              warpedUv.y += cos(uv.x * 2.5 - time * 0.15 - scrollDeform * 0.8) * 0.35;
              
              warpedUv.x += sin(uv.y * 1.2 - time * 0.1 - scrollDeform * 1.5) * 0.25;
              warpedUv.y += cos(uv.x * 1.2 + time * 0.18 + scrollDeform * 1.2) * 0.25;
              
              vec2 scrollDrift = vec2(scroll * 0.04, -scroll * 0.02);
              vec2 mouseShift = vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);
              warpedUv += scrollDrift + mouseShift;
              
              vec2 dir1 = vec2(cos(angle1), sin(angle1));
              vec2 dir2 = vec2(cos(angle2), sin(angle2));
              vec2 dir3 = vec2(cos(angle3), sin(angle3));
              
              float w1 = sin(dot(warpedUv, dir1) * freq1 + time * 1.0);
              float w2 = cos(dot(warpedUv, dir2) * freq2 - time * 1.4 + w1 * 0.4);
              float w3 = sin(dot(warpedUv, dir3) * freq3 + time * 1.8 + w2 * 0.5);
              
              float waveField = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;
              
              float wideSheen = pow(max(0.0, 1.0 - abs(waveField - 0.1)), 2.5);
              float crispSpecular = pow(max(0.0, 1.0 - abs(waveField - 0.15)), 8.0);
              float crest = wideSheen * 0.5 + crispSpecular * 0.9;
              
              vec3 c0_shadow = vec3(0.0010, 0.0006, 0.0004);
              vec3 c0_wave1  = vec3(0.085, 0.040, 0.015);
              vec3 c0_wave2  = vec3(0.050, 0.022, 0.008);
              vec3 c0_crest  = vec3(0.45, 0.30, 0.18);
              
              vec3 c1_shadow = vec3(0.0004, 0.0006, 0.0012);
              vec3 c1_wave1  = vec3(0.015, 0.035, 0.065);
              vec3 c1_wave2  = vec3(0.008, 0.020, 0.045);
              vec3 c1_crest  = vec3(0.18, 0.35, 0.55);
              
              float t = smoothstep(0.0, 1.0, scroll);
              vec3 colShadow = mix(c0_shadow, c1_shadow, t);
              vec3 colWave1  = mix(c0_wave1, c1_wave1, t);
              vec3 colWave2  = mix(c0_wave2, c1_wave2, t);
              vec3 colCrest  = mix(c0_crest, c1_crest, t);
              
              vec3 color = colShadow;
              color = mix(color, colWave2, smoothstep(-0.6, 0.2, waveField));
              color = mix(color, colWave1, smoothstep(0.0, 0.8, waveField));
              
              color += colCrest * crest * 1.4;
              
              float vignette = 1.0 - dot(uv, uv) * 0.12;
              color *= vignette;
              
              gl_FragColor = vec4(color, 1.0);
          }
        `

        const material = new THREE.ShaderMaterial({
          vertexShader: vertexShader,
          fragmentShader: fragmentShader,
          uniforms: shaderUniforms,
          depthWrite: false,
          depthTest: false
        })

        const bgGeometry = new THREE.PlaneGeometry(30, 30)
        const bgMesh = new THREE.Mesh(bgGeometry, material)
        bgMesh.position.set(0.0, 0.0, -8.0)
        bgMesh.renderOrder = -10
        cam.add(bgMesh)
        return material
      }

      createBackgroundShader(camera)

      // Setup Renderer
      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      })
      renderer.setSize(sizes.width, sizes.height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 2.2

      // Lighting Setup
      const ambientLight = new THREE.AmbientLight('#ffffff', 0.1)
      scene.add(ambientLight)

      const keyLight = new THREE.SpotLight('#ffffff', 18.0)
      keyLight.position.set(4, 6, 3)
      keyLight.angle = Math.PI / 4
      keyLight.penumbra = 0.9
      keyLight.castShadow = true
      keyLight.shadow.mapSize.width = 2048
      keyLight.shadow.mapSize.height = 2048
      keyLight.shadow.camera.near = 1.0
      keyLight.shadow.camera.far = 15
      keyLight.shadow.bias = -0.001
      scene.add(keyLight)

      const rimLight = new THREE.DirectionalLight('#e3f2ff', 10.0)
      rimLight.position.set(-5, 3, -4)
      scene.add(rimLight)

      const fillLight = new THREE.DirectionalLight('#fff3e6', 0.8)
      fillLight.position.set(-2, -4, 2)
      scene.add(fillLight)

      // Spark Particles
      const createSparkTexture = () => {
        const c = document.createElement('canvas')
        c.width = 16; c.height = 16
        const ctx = c.getContext('2d')!
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8)
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
        gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.85)')
        gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.3)')
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, 16, 16)
        return new THREE.CanvasTexture(c)
      }

      const createSparks = (s: THREE.Scene) => {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(sparkCount * 3)
        const colors = new Float32Array(sparkCount * 3)

        for (let i = 0; i < sparkCount; i++) {
          const x = (Math.random() - 0.5) * 6.5
          const y = (Math.random() - 0.5) * 5.0 - 0.5
          const z = (Math.random() - 0.5) * 6.5
          positions[i * 3] = x
          positions[i * 3 + 1] = y
          positions[i * 3 + 2] = z

          if (Math.random() < 0.6) {
            colors[i * 3] = 1.0
            colors[i * 3 + 1] = 0.4 + Math.random() * 0.15
            colors[i * 3 + 2] = 0.05 + Math.random() * 0.1
          } else {
            colors[i * 3] = 0.55 + Math.random() * 0.15
            colors[i * 3 + 1] = 0.82 + Math.random() * 0.12
            colors[i * 3 + 2] = 1.0
          }

          sparkData.push({
            speedX: (Math.random() - 0.5) * 0.4,
            speedY: 0.15 + Math.random() * 0.3,
            speedZ: (Math.random() - 0.5) * 0.4,
            swaySpeed: 0.5 + Math.random() * 1.5,
            swayRadius: 0.05 + Math.random() * 0.15,
            phase: Math.random() * Math.PI * 2
          })
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        const material = new THREE.PointsMaterial({
          size: 0.025,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          map: createSparkTexture()
        })

        const points = new THREE.Points(geometry, material)
        s.add(points)
        return points
      }

      const sparkParticles = createSparks(scene)

      // Load Model
      const loadModel = () => {
        const loader = new GLTFLoader()
        loader.load(
          ASSET_BASE_URL + '/bronze_horse.glb',
          (gltf: GLTF) => {
            gltfModel = gltf.scene

            modelPivot = new THREE.Group()
            scene.add(modelPivot)
            modelPivot.add(gltfModel)

            gltfModel.traverse((child) => {
              if (child instanceof THREE.Mesh) {
                child.castShadow = true
                child.receiveShadow = true
                if (child.material) {
                  const mat = child.material as THREE.MeshStandardMaterial
                  mat.roughness = 0.42
                  mat.metalness = 0.92
                  mat.flatShading = false
                  if (mat.map) {
                    mat.map.anisotropy = 16
                  }
                }
              }
            })

            if (gltf.animations && gltf.animations.length > 0) {
              mixer = new THREE.AnimationMixer(gltfModel)
              gltf.animations.forEach((clip: THREE.AnimationClip) => {
                mixer!.clipAction(clip).play()
              })
            }

            const boxInitial = new THREE.Box3().setFromObject(gltfModel)
            const sizeInitial = boxInitial.getSize(new THREE.Vector3())
            const maxDim = Math.max(sizeInitial.x, sizeInitial.y, sizeInitial.z)
            const targetScale = 3.5 / (maxDim > 0.0001 ? maxDim : 1)
            gltfModel.scale.setScalar(targetScale)

            gltfModel.updateMatrixWorld(true)

            const boxScaled = new THREE.Box3().setFromObject(gltfModel)
            const centerScaled = boxScaled.getCenter(new THREE.Vector3())

            gltfModel.position.sub(centerScaled)
            modelPivot.position.y = -0.4
          },
          undefined,
          (error: unknown) => {
            console.error('Error loading bronze horse model:', error)
          }
        )
      }

      loadModel()

      // Event Handlers
      const onWindowResize = () => {
        sizes.width = window.innerWidth
        sizes.height = window.innerHeight
        camera.aspect = sizes.width / sizes.height
        camera.updateProjectionMatrix()
        renderer.setSize(sizes.width, sizes.height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        if (shaderUniforms) shaderUniforms.uResolution.value.set(sizes.width, sizes.height)
      }

      const onMouseMove = (event: MouseEvent) => {
        cursorX = event.clientX
        cursorY = event.clientY

        const cursorInner = document.querySelector('.cursor-inner') as HTMLDivElement
        if (cursorInner) {
          cursorInner.style.left = `${cursorX}px`
          cursorInner.style.top = `${cursorY}px`
        }

        targetMouseX = (event.clientX / window.innerWidth) * 2 - 1
        targetMouseY = (event.clientY / window.innerHeight) * 2 - 1
      }

      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('resize', onWindowResize)

      // Navigation handler helper
      const updateGridDots = (scroll: number) => {
        const dots = document.querySelectorAll('.grid-dot') as NodeListOf<HTMLDivElement>
        dots.forEach((dot, i) => {
          const startY = (i * 17) % 80 + 10
          let speed = 90 + (i * 55) % 180
          if (i % 2 === 0) speed = -speed
          let y = startY + scroll * speed
          y = ((y % 100) + 100) % 100
          dot.style.top = `${y}%`
        })
      }

      const updateSlides = (scroll: number) => {
        const slide1 = document.getElementById('slide-1')
        const slide2 = document.getElementById('slide-2')
        const slide3 = document.getElementById('slide-3')
        const slide4 = document.getElementById('slide-4')

        for (let i = 1; i <= 4; i++) {
          const fill = document.getElementById(`dash-fill-${i}`) as HTMLDivElement
          if (fill) {
            const start = (i - 1) * 0.25
            const end = i * 0.25
            let progress = (scroll - start) / (end - start)
            progress = Math.max(0, Math.min(1, progress))
            fill.style.height = `${progress * 100}%`
          }
        }

        const isActive = (val: number, start: number, end: number) => val >= start && val <= end

        if (slide1) slide1.classList.toggle('active', isActive(scroll, -0.10, 0.12))
        if (slide2) {
          const active2 = isActive(scroll, 0.28, 0.40)
          slide2.classList.toggle('active', active2)
          const slide2Img = document.getElementById('slide-2-img')
          if (slide2Img) slide2Img.classList.toggle('active', active2)
        }
        if (slide3) slide3.classList.toggle('active', isActive(scroll, 0.56, 0.68))
        if (slide4) slide4.classList.toggle('active', isActive(scroll, 0.84, 1.05))
      }

      // Animation Loop
      const animate = () => {
        requestAnimationFrame(animate)
        const deltaTime = clock.getDelta()
        if (mixer) mixer.update(deltaTime)

        // Calculate scroll progress STRICTLY within the WebGL intro section container
        const webglIntro = document.querySelector('.webgl-intro-section')
        let targetScroll = 0
        if (webglIntro) {
          const rect = webglIntro.getBoundingClientRect()
          const scrollDistance = -rect.top
          const maxScrollInside = rect.height - window.innerHeight
          targetScroll = maxScrollInside > 0 ? Math.max(0, Math.min(1, scrollDistance / maxScrollInside)) : 0
        }

        // Smooth Lerp scroll
        currentScroll += (targetScroll - currentScroll) * 0.025

        // Smooth Mouse Tilt
        mouseX += (targetMouseX - mouseX) * 0.05
        mouseY += (targetMouseY - mouseY) * 0.05

        // Outer Cursor Lerp
        outerCursorX += (cursorX - outerCursorX) * 0.2
        outerCursorY += (cursorY - outerCursorY) * 0.2
        const cursorOuter = document.querySelector('.cursor-outer') as HTMLDivElement
        if (cursorOuter) {
          cursorOuter.style.left = `${outerCursorX}px`
          cursorOuter.style.top = `${outerCursorY}px`
        }

        // Tilt model
        if (modelPivot) {
          modelPivot.rotation.y = mouseX * 0.25
          modelPivot.rotation.x = mouseY * 0.15
        }

        // Sparks physics
        if (sparkParticles) {
          const positions = sparkParticles.geometry.attributes.position.array as Float32Array
          const time = clock.getElapsedTime()
          const scrollVelocity = Math.abs(targetScroll - currentScroll)
          const speedMultiplier = 1.0 + scrollVelocity * 9.0
          const turbulence = scrollVelocity * 0.8

          for (let i = 0; i < sparkCount; i++) {
            const idx = i * 3
            const data = sparkData[i]
            positions[idx]     += data.speedX * deltaTime * speedMultiplier
            positions[idx + 1] += data.speedY * deltaTime * speedMultiplier
            positions[idx + 2] += data.speedZ * deltaTime * speedMultiplier

            const currentSway = data.swayRadius * (1.0 + turbulence * 4.0)
            positions[idx]     += Math.sin(time * data.swaySpeed + data.phase) * currentSway * deltaTime
            positions[idx + 2] += Math.cos(time * data.swaySpeed + data.phase) * currentSway * deltaTime

            if (positions[idx + 1] > 3.0 || Math.abs(positions[idx]) > 3.5 || Math.abs(positions[idx + 2]) > 3.5) {
              positions[idx + 1] = -2.5
              positions[idx]     = (Math.random() - 0.5) * 3.0
              positions[idx + 2] = (Math.random() - 0.5) * 3.0
            }
          }
          sparkParticles.geometry.attributes.position.needsUpdate = true
        }

        // Camera Orbit 360
        const phi = currentScroll * Math.PI * 2.0
        const y = 0.35 + Math.sin(currentScroll * Math.PI) * 0.8
        const radius = 4.2 - Math.sin(currentScroll * Math.PI) * 0.6
        const x = radius * Math.sin(phi)
        const z = radius * Math.cos(phi)

        // Shift framing on first screen to clear text
        const transitionProgress = Math.min(1.0, currentScroll / 0.28)
        const easeFactor = (Math.cos(transitionProgress * Math.PI) + 1.0) * 0.5
        const lookAtXOffset = -0.9 * easeFactor
        const targetLookAt = new THREE.Vector3(lookAtXOffset, -0.15, 0)
        const targetPos = new THREE.Vector3(x, y, z)
        camera.position.lerp(targetPos, 0.025)
        camera.lookAt(targetLookAt)

        // Uniforms update
        if (shaderUniforms) {
          shaderUniforms.uTime.value = clock.getElapsedTime()
          shaderUniforms.uMouse.value.set(mouseX, -mouseY)
          shaderUniforms.uScroll.value = currentScroll
        }

        updateSlides(currentScroll)
        updateGridDots(currentScroll)
        renderer.render(scene, camera)
      }

      onWindowResize()
      animate()

      // Cleanup
      return () => {
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('resize', onWindowResize)
      }
    }

    startWebGL()
  }, [mounted])

  useEffect(() => {
    if (!mounted) return

    // Split title text for per-letter animations
    const splitTitlesIntoChars = () => {
      const titles = document.querySelectorAll('.slide-title')
      titles.forEach(title => {
        const text = title.innerHTML
        let newHTML = ''
        let delayCounter = 0
        const parts = text.split(/(<br\s*\/?>)/i)
        parts.forEach(part => {
          if (part.toLowerCase().startsWith('<br')) {
            newHTML += part
          } else {
            for (let i = 0; i < part.length; i++) {
              if (part[i] === ' ') {
                newHTML += ' '
              } else {
                newHTML += `<span class="char" style="transition-delay: ${delayCounter * 0.035}s">${part[i]}</span>`
                delayCounter++
              }
            }
          }
        })
        title.innerHTML = newHTML
      })
    }

    splitTitlesIntoChars()

    // Smooth navigation clicks
    const setupNavigation = () => {
      const navLinks = document.querySelectorAll('.nav-link')
      const targetScrolls = [0.0, 0.34, 0.62, 0.94]
      navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
          e.preventDefault()
          const webglIntro = document.querySelector('.webgl-intro-section')
          if (webglIntro) {
            const rect = webglIntro.getBoundingClientRect()
            const scrollTop = window.scrollY
            const maxScrollInside = rect.height - window.innerHeight
            const targetY = scrollTop + rect.top + (maxScrollInside * targetScrolls[index])
            window.scrollTo({ top: targetY, behavior: 'smooth' })
          }
        })
      })
    }

    setupNavigation()
  }, [mounted])

  return (
    <div ref={containerRef} className="homepage-wrapper">
      <style jsx global>{`
        /* Import custom display fonts */
        @import url('https://fonts.googleapis.com/css2?family=Italiana&family=Outfit:wght@300;400;600&family=Playfair+Display:ital,wght@1,500&display=swap');
      `}</style>

      {/* Self-contained styling scoped to the homepage components */}
      <style jsx>{`
        .homepage-wrapper {
          width: 100%;
          background-color: #000000;
        }

        /* WebGL Intro Section: 500vh relative container */
        .webgl-intro-section {
          position: relative;
          width: 100%;
          height: 500vh;
          background-color: #000000;
          overflow: visible;
        }

        /* Sticky Wrapper: Sticks to top for first 400vh scrollable area */
        .webgl-sticky-wrapper {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        /* Scoped cursor styling inside the WebGL intro only */
        .webgl-intro-section {
          cursor: none !important;
        }
        .webgl-intro-section * {
          cursor: none !important;
        }

        /* Custom Concentric Cursor */
        .cursor-inner {
          position: fixed; top: 0; left: 0;
          width: 6px; height: 6px;
          border: 2px solid rgba(255, 255, 255, 1);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9999;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .cursor-outer {
          position: fixed; top: 0; left: 0;
          width: 40px; height: 40px;
          border: 1.5px solid rgba(255, 255, 255, 0.7);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9998;
          opacity: 0;
          transition: width 0.3s, height 0.3s, background 0.3s, opacity 0.3s ease;
        }

        /* Show custom cursor only when hovering the WebGL section */
        .webgl-intro-section:hover .cursor-inner,
        .webgl-intro-section:hover .cursor-outer {
          opacity: 1;
        }

        /* Fixed Overlay UI Layer inside sticky box */
        .cinematic-container {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          z-index: 10;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0 60px 40px 60px;
          box-sizing: border-box;
        }

        /* Header block styling */
        .main-header {
          display: flex; justify-content: space-between; align-items: center;
          width: 100%; z-index: 20;
          pointer-events: auto;
          padding: 20px 0;
        }
        .brand-link {
          text-decoration: none;
          color: #ffffff;
        }
        .brand { 
          font-size: 14px; 
          font-weight: 600; 
          letter-spacing: 5px; 
          text-transform: uppercase; 
        }
        .header-nav { display: flex; align-items: center; gap: 24px; }
        .nav-link {
          color: #ffffff; text-decoration: none;
          font-size: 10px; text-transform: uppercase; letter-spacing: 2px;
          font-weight: 500; transition: color 0.3s;
        }
        .nav-link:hover { color: #ffffff; opacity: 0.8; }
        .nav-dot { width: 3px; height: 3px; background: rgba(255, 255, 255, 0.2); border-radius: 50%; }
        .contact-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 10px 24px;
          background: #ffffff; color: #000000;
          text-decoration: none;
          font-size: 10px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;
          border-radius: 20px;
          transition: transform 0.3s, background 0.3s;
        }
        .btn-circle {
          display: inline-block; width: 6px; height: 6px;
          border: 1px solid #000000; border-radius: 50%; background: transparent;
        }
        .contact-btn:hover { transform: scale(1.05); background: #f0f0f0; }

        /* Slide layout styles */
        .slide { 
          position: absolute; 
          bottom: 12%; 
          pointer-events: none; 
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .slide.active { 
          opacity: 1;
          pointer-events: auto; 
        }

        #slide-1 { left: 0; width: 100%; }
        #slide-1 .slide-title { margin-left: 60px; }
        #slide-1 .desc-row { position: relative; display: flex; width: 100%; }
        #slide-1 .col-1 {
          margin-left: 60px;
          width: calc(25vw - 60px);
          max-width: calc(25vw - 60px);
        }
        #slide-1 .col-2 {
          position: absolute;
          left: calc(25vw + 40px);
          width: calc(25vw - 60px);
          max-width: calc(25vw - 60px);
        }

        #slide-2 { left: 0; width: 100%; }
        #slide-2-img {
          position: fixed;
          top: 90px;
          left: 60px;
          width: calc(25vw - 60px);
          aspect-ratio: 1 / 1;
          overflow: hidden;
          z-index: 2;
          pointer-events: none;
          clip-path: inset(0 0 100% 0);
          transition: clip-path 1.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease;
          opacity: 0;
        }
        #slide-2-img img {
          width: 100%; height: 100%;
          object-fit: cover;
          transform: scale(1.15);
          transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #slide-2-img.active { clip-path: inset(0 0 0 0); opacity: 1; }
        #slide-2-img.active img { transform: scale(1); }

        #slide-2 .slide-title { margin-left: calc(25vw + 40px); }
        #slide-2 .slide-desc {
          margin-left: calc(50vw + 20px);
          width: calc(25vw - 60px);
          max-width: calc(25vw - 60px);
        }

        #slide-3 {
          left: calc(50vw + 20px);
          width: calc(25vw - 60px);
          max-width: calc(25vw - 60px);
        }
        #slide-3 .slide-title { white-space: nowrap; }

        #slide-4 { left: calc(25% + 40px); max-width: 600px; }

        .slide-title {
          font-family: 'Italiana', serif;
          font-size: 116px;
          line-height: 1.0;
          font-weight: 400;
          letter-spacing: 2px;
          margin-bottom: 20px;
          color: #fff6ed;
        }
        .slide-desc {
          font-size: 16px; line-height: 1.7; font-weight: 300;
          color: #d1d5db; letter-spacing: 0.5px;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1),
                      transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
          transition-delay: 0.4s;
        }
        .slide.active .slide-desc { opacity: 1; transform: translateY(0); }

        .slide-title :global(.char) {
          display: inline-block;
          opacity: 0;
          transform: translateY(50px);
          filter: blur(12px);
          transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1),
                      transform 0.8s cubic-bezier(0.25, 1, 0.5, 1),
                      filter 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .slide.active .slide-title :global(.char) { opacity: 1; transform: translateY(0); filter: blur(0); }

        /* Grid lines & story indicators */
        .story-dashes {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          display: flex; flex-direction: column; gap: 12px;
          pointer-events: auto;
        }
        .story-dash { width: 2px; height: 40px; background: rgba(255, 255, 255, 0.15); border-radius: 2px; }
        .story-dash-fill { width: 100%; height: 0%; background: #ffffff; border-radius: 2px; transition: height 0.1s ease-out; }

        .grid-horizontal-line {
          position: absolute; top: 70px; left: 0; right: 0;
          width: 100%; height: 1px;
          background: rgba(255, 255, 255, 0.12);
          z-index: 5; pointer-events: none;
        }
        .grid-lines {
          position: absolute; top: 0; left: 40px; right: 40px;
          width: calc(100% - 80px); height: 100%;
          display: flex; justify-content: space-between;
          z-index: 5; pointer-events: none;
        }
        .grid-line {
          position: relative; width: 1px; height: 100%;
          background: rgba(255, 255, 255, 0.12);
        }
        .grid-line:nth-child(3) { margin-top: 70px; height: calc(100% - 70px); }
        .grid-dot {
          position: absolute; left: 50%;
          transform: translate(-50%, -50%);
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255, 255, 255, 0.35);
          box-shadow: 0 0 4px rgba(255, 255, 255, 0.15);
          transition: top 0.1s ease-out;
        }

        #webgl {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          z-index: 1;
          outline: none;
        }

        /* Scoped container for standard homepage sections underneath the WebGL intro */
        .homepage-content-sections {
          position: relative;
          z-index: 20;
          background-color: #F5F5F5;
          color: #1C1C1E;
          min-height: 100vh;
        }
      `}</style>

      {/* 1. WebGL Scroll-driven Intro Section */}
      <section className="webgl-intro-section">
        <div className="webgl-sticky-wrapper">
          {/* Custom concentric ring cursor */}
          <div className="cursor-inner"></div>
          <div className="cursor-outer"></div>

          {/* Cinematic Content Container Overlay */}
          <div className="cinematic-container">
            
            {/* Custom Header */}
            <div className="main-header">
              <Link href="/" className="brand-link">
                <div className="brand">TV2RISM</div>
              </Link>
              <nav className="header-nav">
                <a href="#slide-1" className="nav-link">Software</a>
                <span className="nav-dot"></span>
                <a href="#slide-2" className="nav-link">Film</a>
                <span className="nav-dot"></span>
                <a href="#slide-3" className="nav-link">Marketing</a>
                <span className="nav-dot"></span>
                <a href="#slide-4" className="nav-link">OTT</a>
              </nav>
              <div className="header-actions">
                <Link href="/contact" className="contact-btn">
                  Contact <span className="btn-circle"></span>
                </Link>
              </div>
            </div>

            {/* Editorial Text Slides */}
            {/* Slide 1: Software & SaaS */}
            <div className="slide active" id="slide-1">
              <h2 className="slide-title">Software <br/>& SaaS</h2>
              <div className="desc-row">
                <p className="slide-desc col-1">
                  Building custom generative AI pipelines and agentic workflows. We bridge the gap between complex research and production-grade enterprise software.
                </p>
                <p className="slide-desc col-2">
                  From RAG architectures that synthesize unstructured corporate knowledge into actionable intelligence, to scalable backend SaaS platforms.
                </p>
              </div>
            </div>

            {/* Slide 2: Cinematic Film Production */}
            <div className="slide" id="slide-2">
              <h2 className="slide-title">Film & <br/>Media</h2>
              <p className="slide-desc">
                Complete high-impact film production suite — scripting, cinematic direction, 4K/8K cinematography, Dolby Atmos audio, and VFX post-production.
              </p>
            </div>

            {/* Slide 3: Performance Marketing */}
            <div className="slide" id="slide-3">
              <h2 className="slide-title">Growth Engine</h2>
              <p className="slide-desc">
                ROI-driven digital marketing campaigns, Search Engine Optimization (SEO), high-conversion web layouts, and automated audience acquisition.
              </p>
            </div>

            {/* Slide 4: TV2RISM OTT Network */}
            <div className="slide" id="slide-4">
              <h2 className="slide-title">OTT <br/>Platform</h2>
              <p className="slide-desc">
                Reimaging entertainment and cultural content distribution. We build, host, and license custom OTT network solutions with adaptive HLS pipelines.
              </p>
            </div>

          </div>

          {/* Editorial Concepts mask for Slide 2 */}
          <div className="slide-image-mask" id="slide-2-img">
            <img 
              src="https://api.getlayers.ai/storage/v1/object/public/public/assets/laocoon-59f84455c6/1.png" 
              alt="Editorial Concept" 
              width="500"
              height="500"
            />
          </div>

          {/* Vertical Grid Overlay & Progress Dashes */}
          <div className="grid-horizontal-line"></div>
          <div className="grid-lines">
            <div className="grid-line"><div className="grid-dot"></div></div>
            <div className="grid-line"><div className="grid-dot"></div></div>
            <div className="grid-line"><div className="grid-dot"></div></div>
            <div className="grid-line"><div className="grid-dot"></div></div>
            <div className="grid-line story-progress-container">
              <div className="grid-dot"></div>
              <div className="story-dashes">
                <div className="story-dash"><div className="story-dash-fill" id="dash-fill-1"></div></div>
                <div className="story-dash"><div className="story-dash-fill" id="dash-fill-2"></div></div>
                <div className="story-dash"><div className="story-dash-fill" id="dash-fill-3"></div></div>
                <div className="story-dash"><div className="story-dash-fill" id="dash-fill-4"></div></div>
              </div>
            </div>
          </div>

          {/* WebGL Canvas */}
          <canvas id="webgl"></canvas>
        </div>
      </section>

      {/* 2. Standard Homepage Content Sections underneath the WebGL intro */}
      <main className="homepage-content-sections">
        <AILabs />
        <ServicesBento />
        <Founder />
        <OttFlagship />
        <BrandArchitecture />
        <Industries />
        <Perks />
        <Work />
      </main>
    </div>
  )
}
