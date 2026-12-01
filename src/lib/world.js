// The 3D world: a glass ring that you fly through into a glowing tunnel, driven by scroll
import * as THREE from 'three'
import { clamp, smoothstep, scrollProgress, pointer, reducedMotion, pad2 } from './store'

const RING_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vN; varying vec3 vV; varying vec3 vP;
  void main() {
    vec3 p = position;
    float w = sin(p.x*2.0+uTime*0.8)*0.08 + sin(p.y*3.0-uTime*0.6)*0.06 + sin(p.z*4.0+uTime)*0.04;
    p += normal*w;
    vec4 mv = modelViewMatrix*vec4(p,1.0);
    vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vP = p;
    gl_Position = projectionMatrix*mv;
  }
`

const RING_FRAG = /* glsl */ `
  uniform float uTime; uniform float uAlpha;
  varying vec3 vN; varying vec3 vV; varying vec3 vP;
  void main() {
    float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
    float a = atan(vP.y, vP.x);
    float bands = 0.5+0.5*sin(a*6.0 + vP.z*5.0 - uTime*1.2);
    vec3 teal = vec3(0.12,0.72,0.80); vec3 blue = vec3(0.10,0.38,0.88); vec3 vio = vec3(0.56,0.50,1.0); vec3 ice = vec3(0.85,0.98,1.0);
    vec3 c = mix(teal, blue, bands);
    c = mix(c, vio, smoothstep(0.5,1.0,f)*0.75);
    c += ice*pow(f,4.0)*1.2;
    float alpha = (0.10 + f*0.9)*uAlpha;
    gl_FragColor = vec4(c*(0.35+f), alpha);
  }
`

const TUNNEL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`

const TUNNEL_FRAG = /* glsl */ `
  varying vec2 vUv; uniform float uTime; uniform float uAlpha;
  float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  void main() {
    vec2 g = vec2(vUv.x*36.0, vUv.y*100.0);
    vec2 id = floor(g); vec2 f = fract(g);
    float r = hash(id);
    float edge = step(0.07,f.x)*step(0.07,f.y);
    float lit = smoothstep(0.6,1.0, sin(uTime*0.9 + r*30.0 + id.y*0.3)*0.5+0.5);
    vec3 base = mix(vec3(0.02,0.09,0.16), vec3(0.05,0.32,0.46), r);
    vec3 glowC = mix(vec3(0.20,0.80,0.95), vec3(0.52,0.46,1.0), r)*lit;
    vec3 c = (base*0.7 + glowC*0.95)*edge;
    float fade = smoothstep(0.0,0.12,vUv.y)*smoothstep(1.0,0.88,vUv.y);
    gl_FragColor = vec4(c*fade*uAlpha, 1.0);
  }
`

const PART_VERT = /* glsl */ `
  attribute float aSeed; attribute float aMode;
  uniform float uTime; uniform float uPx;
  varying float vTw; varying float vS;
  void main() {
    vec3 p = position;
    if (aMode > 0.5) { p.z = -95.0 + mod(p.z + 95.0 + uTime*(1.0+aSeed*2.2), 107.0); }
    else { p.y = mod(p.y + 14.0 + uTime*(0.15+aSeed*0.4), 28.0) - 14.0; }
    p.x += sin(uTime*0.3 + aSeed*20.0)*0.2;
    vec4 mv = modelViewMatrix*vec4(p,1.0);
    gl_PointSize = clamp((1.4 + aSeed*3.2)*uPx*(16.0/max(0.5,-mv.z)), 0.0, 14.0);
    vTw = 0.5+0.5*sin(uTime*2.0 + aSeed*40.0); vS = aSeed;
    gl_Position = projectionMatrix*mv;
  }
`

const PART_FRAG = /* glsl */ `
  varying float vTw; varying float vS;
  void main() {
    float d = length(gl_PointCoord-0.5);
    float a = smoothstep(0.5,0.0,d);
    vec3 c = mix(vec3(0.35,0.90,1.0), vec3(0.75,0.7,1.0), step(0.85,vS));
    gl_FragColor = vec4(c, a*(0.35+0.65*vTw));
  }
`

export function createWorld(canvas, hudEl) {
  const RM = reducedMotion()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.setClearColor(0x02060d, 1)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 220)
  camera.position.set(0, 0, 7)

  // glass ring
  const ringU = { uTime: { value: 0 }, uAlpha: { value: 1 } }
  const ringMat = new THREE.ShaderMaterial({
    uniforms: ringU,
    vertexShader: RING_VERT,
    fragmentShader: RING_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  })
  const ringGroup = new THREE.Group()
  scene.add(ringGroup)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.55, 120, 240), ringMat)
  ringGroup.add(ring)
  const wire = new THREE.Mesh(
    new THREE.TorusGeometry(1.7, 0.56, 36, 120),
    new THREE.MeshBasicMaterial({ color: 0x4fd8e8, wireframe: true, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false }),
  )
  ringGroup.add(wire)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.55, 0.018, 16, 220),
    new THREE.MeshBasicMaterial({ color: 0x8f84ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }),
  )
  ring2.rotation.x = 1.15
  ringGroup.add(ring2)
  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(3.1, 0.012, 16, 220),
    new THREE.MeshBasicMaterial({ color: 0x4fd8e8, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }),
  )
  ring3.rotation.set(0.5, 0.6, 0)
  ringGroup.add(ring3)
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 5), ringMat)
  ringGroup.add(core)

  // tunnel
  const tunU = { uTime: { value: 0 }, uAlpha: { value: 0.15 } }
  const tunMat = new THREE.ShaderMaterial({ uniforms: tunU, vertexShader: TUNNEL_VERT, fragmentShader: TUNNEL_FRAG, side: THREE.BackSide })
  const tunnelGroup = new THREE.Group()
  tunnelGroup.position.z = -50
  const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 90, 72, 1, true), tunMat)
  tunnel.rotation.x = Math.PI / 2
  tunnelGroup.add(tunnel)
  scene.add(tunnelGroup)

  // particles
  const N = 3800
  const pos = new Float32Array(N * 3)
  const seed = new Float32Array(N)
  const mode = new Float32Array(N)
  for (let i = 0; i < N; i++) {
    const inDisc = Math.random() < 0.6
    const ang = Math.random() * Math.PI * 2
    const rad = Math.sqrt(Math.random()) * (inDisc ? 4.5 : 14)
    pos[i * 3] = Math.cos(ang) * rad
    pos[i * 3 + 1] = Math.sin(ang) * rad
    pos[i * 3 + 2] = -95 + Math.random() * 107
    seed[i] = Math.random()
    mode[i] = inDisc ? 1 : Math.random() < 0.35 ? 1 : 0
  }
  const pg = new THREE.BufferGeometry()
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  pg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  pg.setAttribute('aMode', new THREE.BufferAttribute(mode, 1))
  const partU = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } }
  const partMat = new THREE.ShaderMaterial({
    uniforms: partU,
    vertexShader: PART_VERT,
    fragmentShader: PART_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  scene.add(new THREE.Points(pg, partMat))

  let ringX = 2.3
  let ringY = 0.1
  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    const asp = w / h
    renderer.setSize(w, h, false)
    camera.aspect = asp
    camera.updateProjectionMatrix()
    const wide = asp > 1.1
    ringX = wide ? 2.4 : 0
    ringY = wide ? 0.1 : 1.8
    ringGroup.position.set(ringX, ringY, 0)
    ringGroup.scale.setScalar(wide ? 1 : 0.78)
  }
  resize()

  let sp = 0
  let sx = 0
  let sy = 0
  let frames = 0
  const t0 = performance.now()

  function frame(now) {
    const t = ((now - t0) / 1000) * (RM ? 0.25 : 1)
    const pr = scrollProgress()
    sp += (pr - sp) * (RM ? 1 : 0.075)
    sx += (pointer.x - sx) * 0.05
    sy += (pointer.y - sy) * 0.05

    const bump = smoothstep(0, 0.07, sp) * (1 - smoothstep(0.1, 0.22, sp))
    camera.position.x = ringX * bump + sx * 0.35
    camera.position.y = ringY * bump - sy * 0.2
    camera.position.z = 7 - sp * 80
    camera.rotation.y = -sx * 0.07
    camera.rotation.x = -sy * 0.045
    camera.rotation.z = Math.sin(sp * 14) * 0.035

    ringU.uTime.value = t
    tunU.uTime.value = t
    partU.uTime.value = t
    tunU.uAlpha.value = 0.14 + 0.46 * smoothstep(0.06, 0.3, sp)
    ringGroup.visible = sp < 0.3
    ringGroup.rotation.y = t * 0.2 + sx * 0.5
    ringGroup.rotation.x = 0.45 + sy * 0.3 + Math.sin(t * 0.3) * 0.1
    ring.rotation.z = t * 0.12
    ring2.rotation.z = -t * 0.25
    ring3.rotation.y = t * 0.18
    core.scale.setScalar(Math.max(0.001, 1 - smoothstep(0, 0.08, sp)))
    tunnelGroup.rotation.z = t * 0.05
    renderer.render(scene, camera)

    if (hudEl && ++frames % 5 === 0) {
      const depth = Math.max(0, 7 - camera.position.z)
      hudEl.textContent = `Depth ${depth.toFixed(1).padStart(5, '0')} m  ·  ${pad2(Math.round(clamp(pr, 0, 1) * 100))}%`
    }
  }

  function dispose() {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) obj.material.dispose()
    })
    renderer.dispose()
  }

  return { frame, resize, dispose }
}
