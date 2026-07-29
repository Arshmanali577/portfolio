import { useEffect, useRef, useState } from 'react'

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

/**
 * Generative, scroll-reactive backdrop for the whole page.
 *
 * A domain-warped noise field resolved into soft aurora ribbons. There is no
 * central subject on purpose — an object anchors the eye to one spot, whereas
 * a field reads as ambient motion behind every section.
 *
 * Scroll position drifts the field vertically so the page feels like one
 * continuous surface, and scroll *velocity* compresses the vertical axis,
 * stretching the ribbons into streaks while you move and relaxing them when
 * you stop. Intensity is capped low so body copy keeps its contrast anywhere
 * on the page.
 */
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uVelocity;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / max(uRes.y, 1.0);

  vec2 p = uv + uMouse * 0.06;
  // Fast scrolling squashes the vertical axis, which stretches the ribbons
  // into streaks. At rest this divisor is 1.0 and nothing is distorted.
  p.y /= 1.0 + uVelocity * 2.5;
  p.y += uScroll * 2.4;
  p *= 1.6;

  float t = uTime * 0.06;

  // Domain warp: offset the field by another sample of itself.
  vec2 w = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t)));
  float f = fbm(p + w * 1.1 + vec2(t * 0.5, -t * 0.8));

  // Resolve the smooth field into discrete ribbons.
  float bands = 0.5 + 0.5 * sin(f * 9.4 + uTime * 0.35 + uScroll * 3.0);
  bands = pow(clamp(bands, 0.0, 1.0), 3.0);

  vec3 violet = vec3(0.49, 0.36, 1.0);
  vec3 cyan = vec3(0.0, 0.83, 1.0);
  vec3 pink = vec3(1.0, 0.36, 0.62);

  vec3 tint = mix(violet, cyan, smoothstep(0.25, 0.75, f));
  tint = mix(tint, pink, smoothstep(0.55, 0.95, f) * 0.55);

  vec3 base = mix(vec3(0.012, 0.012, 0.025), vec3(0.045, 0.028, 0.100),
                  smoothstep(-0.70, 0.80, uv.y));

  vec3 col = base + tint * bands * 0.42;

  // Soft standing pools of light so the field isn't uniformly busy.
  col += violet * 0.06 * exp(-length(uv - vec2(0.35, 0.25)) * 2.4);
  col += cyan * 0.04 * exp(-length(uv + vec2(0.50, 0.15)) * 2.6);

  col *= 1.0 - 0.30 * dot(uv, uv);
  col *= 1.0 - uScroll * 0.22;

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('[backdrop] compile failed:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

const RENDER_SCALE = 0.75
const LOW_SCALE = 0.5
const MAX_WIDTH = 1600

export function GenerativeBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })
    if (!gl) return // No WebGL — the CSS gradient fallback stays visible.

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('[backdrop] link failed:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, 'uRes')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uMouse = gl.getUniformLocation(program, 'uMouse')
    const uScroll = gl.getUniformLocation(program, 'uScroll')
    const uVelocity = gl.getUniformLocation(program, 'uVelocity')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let scale = RENDER_SCALE

    const resize = () => {
      const w = Math.min(window.innerWidth * scale, MAX_WIDTH)
      const h = window.innerHeight * (w / window.innerWidth)
      canvas.width = Math.max(1, Math.round(w))
      canvas.height = Math.max(1, Math.round(h))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    // Scroll position and velocity are sampled in a passive listener, so we
    // never read layout inside the render loop.
    let targetScroll = 0
    let scroll = 0
    let targetVel = 0
    let velocity = 0
    let lastY = window.scrollY
    let lastT = performance.now()

    const readScroll = () => {
      const now = performance.now()
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      targetScroll = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0

      const dt = Math.max(now - lastT, 1)
      // ~2.5 px/ms is a hard flick; normalise against that and clamp.
      targetVel = Math.min(Math.abs(y - lastY) / dt / 2.5, 1)
      lastY = y
      lastT = now
    }
    readScroll()
    window.addEventListener('scroll', readScroll, { passive: true })

    let targetMx = 0
    let targetMy = 0
    let mx = 0
    let my = 0
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e: MouseEvent) => {
      targetMx = (e.clientX / window.innerWidth) * 2 - 1
      targetMy = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (finePointer) window.addEventListener('mousemove', onMove, { passive: true })

    let raf = 0
    let start = 0
    let frames = 0
    let slowFrames = 0
    let downscaled = false
    let last = 0

    const render = (ts: number) => {
      raf = requestAnimationFrame(render)
      if (!start) start = ts
      if (document.hidden) return

      if (last && !downscaled) {
        frames++
        if (ts - last > 26) slowFrames++
        if (frames > 90) {
          if (slowFrames > 30) {
            scale = LOW_SCALE
            downscaled = true
            resize()
          }
          frames = 0
          slowFrames = 0
        }
      }
      last = ts

      mx += (targetMx - mx) * 0.05
      my += (targetMy - my) * 0.05
      scroll += (targetScroll - scroll) * 0.07

      // Scroll events stop firing the moment scrolling stops, so decay the
      // target every frame — otherwise the streak would freeze mid-warp.
      targetVel *= 0.9
      velocity += (targetVel - velocity) * 0.12

      gl.uniform1f(uTime, reduce ? 12.0 : (ts - start) * 0.001)
      gl.uniform2f(uMouse, mx, my)
      gl.uniform1f(uScroll, scroll)
      gl.uniform1f(uVelocity, reduce ? 0 : velocity)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    raf = requestAnimationFrame(render)
    setReady(true)

    const onLost = (e: Event) => {
      e.preventDefault()
      if (raf) cancelAnimationFrame(raf)
      setReady(false)
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="backdrop-fallback absolute inset-0" />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 size-full transition-opacity duration-1000 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="hero-grain absolute inset-0 opacity-[0.05]" />
    </div>
  )
}
