'use client'
import React, { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import * as THREE from 'three'

const WebGLBackground: React.FC = () => {
  const pathname = usePathname()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    // Hide global background on homepage (it renders its own statue WebGL scene) and OTT pages
    if (pathname === '/' || pathname?.startsWith('/ott')) return

    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer | null = null
    let scene: THREE.Scene | null = null
    let camera: THREE.PerspectiveCamera | null = null
    let animationFrameId = 0
    const clock = new THREE.Clock()

    const sizes = {
      width: window.innerWidth,
      height: window.innerHeight
    }

    const shaderUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(sizes.width, sizes.height) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 }
    }

    // Initialize Three.js
    scene = new THREE.Scene()
    scene.background = new THREE.Color('#000000')

    camera = new THREE.PerspectiveCamera(50, sizes.width / sizes.height, 0.1, 100)
    camera.position.set(0, 0, 3)
    scene.add(camera)

    // Background Plane Shader Setup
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
          // drift over time
          warpedUv.x += sin(uv.y * 2.5 + time * 0.2) * 0.35;
          warpedUv.y += cos(uv.x * 2.5 - time * 0.15) * 0.35;
          
          warpedUv.x += sin(uv.y * 1.2 - time * 0.1) * 0.25;
          warpedUv.y += cos(uv.x * 1.2 + time * 0.18) * 0.25;
          
          vec2 mouseShift = vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);
          warpedUv += mouseShift;
          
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
          
          // Static background color palette matching top/rest state
          vec3 c0_shadow = vec3(0.0010, 0.0006, 0.0004);
          vec3 c0_wave1  = vec3(0.085, 0.040, 0.015);
          vec3 c0_wave2  = vec3(0.050, 0.022, 0.008);
          vec3 c0_crest  = vec3(0.45, 0.30, 0.18);
          
          vec3 color = c0_shadow;
          color = mix(color, c0_wave2, smoothstep(-0.6, 0.2, waveField));
          color = mix(color, c0_wave1, smoothstep(0.0, 0.8, waveField));
          
          color += c0_crest * crest * 1.4;
          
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
    bgMesh.position.set(0, 0, -5)
    scene.add(bgMesh)

    // Renderer
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    })
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Handle Resize
    const handleResize = () => {
      sizes.width = window.innerWidth
      sizes.height = window.innerHeight
      if (camera) {
        camera.aspect = sizes.width / sizes.height
        camera.updateProjectionMatrix()
      }
      if (renderer) {
        renderer.setSize(sizes.width, sizes.height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      }
      shaderUniforms.uResolution.value.set(sizes.width, sizes.height)
    }

    // Handle Mouse
    let mouseX = 0, mouseY = 0
    const handleMouseMove = (event: MouseEvent) => {
      const targetMouseX = (event.clientX / window.innerWidth) * 2 - 1
      const targetMouseY = (event.clientY / window.innerHeight) * 2 - 1
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05
      shaderUniforms.uMouse.value.set(mouseX, -mouseY)
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)

    // Anim loop
    const tick = () => {
      if (!renderer || !scene || !camera) return
      shaderUniforms.uTime.value = clock.getElapsedTime()
      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(tick)
    }

    tick()

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (renderer) renderer.dispose()
    }
  }, [mounted, pathname])

  if (pathname === '/' || pathname?.startsWith('/ott')) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -10,
        pointerEvents: 'none',
        backgroundColor: '#000000'
      }}
    />
  )
}

export default WebGLBackground
