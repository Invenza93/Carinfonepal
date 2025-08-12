'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

type Props = {
  glbUrl?: string
  fallbackImg?: string
  height?: number
}

export default function Car3DViewer({ glbUrl, fallbackImg = '/fallbacks/placeholder.jpg', height = 360 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!glbUrl || !ref.current) return
    const container = ref.current
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#FFFFFF')

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / height, 0.1, 1000)
    camera.position.set(2.2, 1.5, 3.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, height)
    container.appendChild(renderer.domElement)

    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0)
    hemi.position.set(0, 20, 0)
    scene.add(hemi)

    const dir = new THREE.DirectionalLight(0xffffff, 0.6)
    dir.position.set(5, 10, 7.5)
    dir.castShadow = true
    scene.add(dir)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const loader = new GLTFLoader()
    let model: THREE.Object3D | null = null
    loader.load(glbUrl, (gltf) => {
      model = gltf.scene
      const box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      model.position.sub(center)
      scene.add(model)
    }, undefined, () => {
      container.innerHTML = `<img src="${fallbackImg}" alt="Car image" style="width:100%;height:${height}px;object-fit:cover;border:1px solid #E6E8EB;border-radius:12px;" />`
    })

    const onResize = () => {
      camera.aspect = container.clientWidth / height
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, height)
    }
    window.addEventListener('resize', onResize)

    let raf = 0
    const tick = () => {
      controls.update()
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      container.innerHTML = ''
    }
  }, [glbUrl, height, fallbackImg])

  if (!glbUrl) {
    return (
      <img
        src={fallbackImg}
        alt="Car image"
        className="w-full"
        style={{ height, objectFit: 'cover', border: '1px solid #E6E8EB', borderRadius: 12 }}
      />
    )
  }

  return <div ref={ref} style={{ width: '100%', height }} aria-label="3D model viewer" />
}
