'use client'

import { useEffect, useRef } from 'react'

// ── Character set ────────────────────────────────────────────────────
const CHARS = Array.from(
  'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ' +
  '0123456789' +
  '.:|+*=#!?'
)

const ATLAS_COLS = 16
const CELL_PX    = 44
const FONT_PX    = 28
const ATLAS_ROWS = Math.ceil(CHARS.length / ATLAS_COLS)

// ── Vertex shader ─────────────────────────────────────────────────────
const VS = `
precision highp float;
attribute vec3 a_pos;
attribute vec2 a_uv;
varying vec2  vUV;
varying float vLens;
void main() {
  vUV   = a_uv;
  vLens = 0.0;
  gl_Position = vec4(a_pos.xy, 0.0, 1.0);
}
`

// ── Fragment shader ───────────────────────────────────────────────────
const FS = `
precision highp float;
varying vec2  vUV;
varying float vLens;
uniform float uTime;
uniform float uFade;
uniform vec2  uMouse;
uniform sampler2D uAtlas;
uniform float uAtlasCols;
uniform float uAtlasRows;
uniform float uCharCount;
uniform vec2  uTitleCenter;
uniform vec4  uBoxes[5];

const float COLS = 68.0;
const float ROWS = 36.0;

float h1(float n) { return fract(sin(n) * 43758.5453); }
float h2(vec2  p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }

float trailBright(float uvy, float headY, float tLen) {
  float dy = uvy - headY;
  dy -= floor(dy + 0.5);
  float inTrail = step(-tLen, dy) * (1.0 - step(0.001, dy));
  float t = clamp(1.0 + dy / tLen, 0.0, 1.0);
  return pow(t, 1.2) * inTrail;
}

float boxIsl(vec2 p, vec4 box) {
  vec2 d = abs(p - box.xy) - box.zw;
  float sdf = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  return smoothstep(0.025, -0.005, sdf);
}

void main() {
  vec2 uv = vUV;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float col    = floor(uv.x * COLS);
  vec2  cellUV = vec2(fract(uv.x * COLS), fract(uv.y * ROWS));
  float seed   = h1(col * 7.31 + 1.17);
  float phase  = h1(col * 3.73);

  float tier = floor(h1(col * 13.7 + 5.3) * 3.0);
  float speed, brightMult, tLen, alphaMult;
  if (tier < 0.5) {
    speed = 0.38 + seed * 0.18; brightMult = 1.00;
    tLen  = 0.34 + seed * 0.10; alphaMult  = 1.00;
  } else if (tier < 1.5) {
    speed = 0.18 + seed * 0.12; brightMult = 0.78;
    tLen  = 0.50 + seed * 0.10; alphaMult  = 0.92;
  } else {
    speed = 0.07 + seed * 0.09; brightMult = 0.50;
    tLen  = 0.50 + seed * 0.12; alphaMult  = 0.78;
  }

  float mouseActive = step(0.0, uMouse.x) * step(0.0, uMouse.y);
  float snapStr     = smoothstep(6.0 / COLS, 0.0, abs(uv.x - uMouse.x)) * mouseActive;
  float baseY    = fract(phase + uTime * speed);
  float snappedY = mix(baseY, uMouse.y, snapStr);

  float bright = 0.0;
  if (tier < 0.5) {
    float h1y = snappedY;
    float h2y = fract(snappedY + 0.33);
    float h3y = fract(snappedY + 0.67);
    bright = max(max(trailBright(uv.y, h1y, tLen),
                     trailBright(uv.y, h2y, tLen)),
                     trailBright(uv.y, h3y, tLen));
  } else {
    float h1y = snappedY;
    float h2y = fract(snappedY + 0.5);
    bright = max(trailBright(uv.y, h1y, tLen), trailBright(uv.y, h2y, tLen));
  }
  bright *= brightMult;

  float charRate = (5.0 + seed * 6.0) * (tier < 0.5 ? 1.8 : 1.0);
  float rate     = charRate;
  float charT    = floor(uTime * rate);
  float row      = floor(uv.y * ROWS);
  float cIdx     = floor(h2(vec2(col, charT + row * 0.017)) * uCharCount);
  vec2  aCell    = vec2(mod(cIdx, uAtlasCols), floor(cIdx / uAtlasCols));
  float charV    = texture2D(uAtlas, (aCell + cellUV) / vec2(uAtlasCols, uAtlasRows)).r;

  float rain = bright * max(0.14, charV);

  float dist = length(uv - uTitleCenter);
  float prox = 1.0 - smoothstep(0.02, 0.26, dist);
  rain *= mix(1.0, 0.08, prox);

  float island = max(max(max(max(
    boxIsl(uv, uBoxes[0]),
    boxIsl(uv, uBoxes[1])),
    boxIsl(uv, uBoxes[2])),
    boxIsl(uv, uBoxes[3])),
    boxIsl(uv, uBoxes[4]));
  rain *= (1.0 - island * 0.95);

  vec3 sigCol  = vec3(0.812, 1.000, 0.016);
  vec3 midCol  = vec3(0.06,  0.55,  0.16);
  vec3 tailCol = vec3(0.02,  0.18,  0.05);

  vec3 col_out = mix(tailCol, midCol, smoothstep(0.0, 0.55, rain));
  col_out      = mix(col_out, sigCol, smoothstep(0.5, 1.0,  rain));
  col_out     += sigCol * vLens * 1.2 * rain;

  gl_FragColor = vec4(col_out, rain * 0.94 * alphaMult * uFade);
}
`

// ── Atlas builder ─────────────────────────────────────────────────────
function buildAtlas(gl: WebGLRenderingContext): WebGLTexture {
  const W = ATLAS_COLS * CELL_PX
  const H = ATLAS_ROWS * CELL_PX
  const ac = document.createElement('canvas')
  ac.width = W; ac.height = H
  const ctx = ac.getContext('2d')!
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, W, H)
  ctx.font = `${FONT_PX}px 'Hiragino Kaku Gothic ProN','Hiragino Sans','Meiryo','MS Gothic','Osaka',monospace`
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  CHARS.forEach((ch, i) => {
    ctx.fillText(ch, (i % ATLAS_COLS + 0.5) * CELL_PX, (Math.floor(i / ATLAS_COLS) + 0.5) * CELL_PX)
  })
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ac)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return tex
}

// ── Component ─────────────────────────────────────────────────────────
export default function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let rafId = 0
    const cleanupFns: (() => void)[] = []

    const init = () => {
      const container = canvas.parentElement as HTMLElement
      const conjunctionEl = container.querySelector<HTMLElement>('.hero-conjunction')

      const gl = canvas.getContext('webgl', {
        alpha: true, premultipliedAlpha: false,
        antialias: false, depth: false, stencil: false,
      })
      if (!gl) { console.warn('[MatrixCanvas] WebGL unavailable'); return }

      gl.enable(gl.BLEND)
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

      const mkShader = (type: number, src: string) => {
        const s = gl.createShader(type)!
        gl.shaderSource(s, src); gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          console.error('[MatrixCanvas] Shader:', gl.getShaderInfoLog(s)); return null
        }
        return s
      }

      const vs = mkShader(gl.VERTEX_SHADER, VS)
      const fs = mkShader(gl.FRAGMENT_SHADER, FS)
      if (!vs || !fs) return

      const prog = gl.createProgram()!
      gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.error('[MatrixCanvas] Link:', gl.getProgramInfoLog(prog)); return
      }
      gl.useProgram(prog)

      // 32×32 subdivided quad
      const SEGS = 32
      const verts: number[] = [], uvs: number[] = [], idx: number[] = []
      for (let r = 0; r <= SEGS; r++) {
        for (let c = 0; c <= SEGS; c++) {
          const u = c / SEGS, v = r / SEGS
          verts.push(u * 2 - 1, 1 - v * 2, 0); uvs.push(u, v)
        }
      }
      for (let r = 0; r < SEGS; r++) {
        for (let c = 0; c < SEGS; c++) {
          const a = r * (SEGS + 1) + c
          idx.push(a, a + 1, a + SEGS + 1, a + 1, a + SEGS + 2, a + SEGS + 1)
        }
      }
      const idxCount = idx.length

      const bufPos = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, bufPos)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)

      const bufUV = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, bufUV)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW)

      const bufIdx = gl.createBuffer()!
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bufIdx)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)

      const aPosLoc = gl.getAttribLocation(prog, 'a_pos')
      const aUVLoc  = gl.getAttribLocation(prog, 'a_uv')
      gl.bindBuffer(gl.ARRAY_BUFFER, bufPos)
      gl.enableVertexAttribArray(aPosLoc)
      gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, bufUV)
      gl.enableVertexAttribArray(aUVLoc)
      gl.vertexAttribPointer(aUVLoc, 2, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bufIdx)

      const atlasTex = buildAtlas(gl)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, atlasTex)
      gl.uniform1i(gl.getUniformLocation(prog, 'uAtlas'), 0)
      gl.uniform1f(gl.getUniformLocation(prog, 'uAtlasCols'), ATLAS_COLS)
      gl.uniform1f(gl.getUniformLocation(prog, 'uAtlasRows'), ATLAS_ROWS)
      gl.uniform1f(gl.getUniformLocation(prog, 'uCharCount'), CHARS.length)

      const uTime     = gl.getUniformLocation(prog, 'uTime')
      const uFadeLoc  = gl.getUniformLocation(prog, 'uFade')
      const uMouse    = gl.getUniformLocation(prog, 'uMouse')
      const uTC       = gl.getUniformLocation(prog, 'uTitleCenter')
      const uBoxesLoc = gl.getUniformLocation(prog, 'uBoxes[0]')

      let tcx = 0.1, tcy = 0.5
      const cb = { left: 0, top: 0, width: 1, height: 1 }
      let boxesReady = false

      const syncTitle = () => {
        if (!conjunctionEl) return
        const tr = conjunctionEl.getBoundingClientRect()
        tcx = (tr.left - cb.left) / cb.width
        tcy = (tr.top + tr.height * 0.5 - cb.top) / cb.height
      }

      const syncBoxes = () => {
        if (!boxesReady) return
        const data = new Float32Array([-2,-2,0,0, -2,-2,0,0, -2,-2,0,0, -2,-2,0,0, -2,-2,0,0])
        const HALO = 10
        const els = [
          document.querySelector<HTMLElement>('.nav-trigger'),
          ...Array.from(document.querySelectorAll<HTMLElement>('.global-social a')),
        ]
        els.filter(Boolean).slice(0, 5).forEach((el, i) => {
          const r = (el as HTMLElement).getBoundingClientRect()
          data[i*4+0] = (r.left + r.width  * 0.5 - cb.left) / cb.width
          data[i*4+1] = (r.top  + r.height * 0.5 - cb.top)  / cb.height
          data[i*4+2] = (r.width  * 0.5 + HALO) / cb.width
          data[i*4+3] = (r.height * 0.5 + HALO) / cb.height
        })
        gl.uniform4fv(uBoxesLoc, data)
      }

      const resize = () => {
        const cr = container.getBoundingClientRect()
        const h = cr.height
        cb.left = cr.left; cb.top = cr.top; cb.width = cr.width; cb.height = h
        canvas.width        = Math.round(cr.width * devicePixelRatio)
        canvas.height       = Math.round(h        * devicePixelRatio)
        canvas.style.height = `${h}px`
        gl.viewport(0, 0, canvas.width, canvas.height)
        syncTitle()
        syncBoxes()
      }
      resize()
      window.addEventListener('resize', resize)
      cleanupFns.push(() => window.removeEventListener('resize', resize))

      let mx = -2, my = -2
      const onMove = (e: MouseEvent) => {
        mx = Math.max(0, Math.min(1, (e.clientX - cb.left) / cb.width))
        my = Math.max(0, Math.min(1, (e.clientY - cb.top)  / cb.height))
      }
      const onLeave = () => { mx = -2; my = -2 }
      container.addEventListener('mousemove', onMove)
      container.addEventListener('mouseleave', onLeave)
      cleanupFns.push(
        () => container.removeEventListener('mousemove', onMove),
        () => container.removeEventListener('mouseleave', onLeave),
      )

      const skipIntro = document.documentElement.classList.contains('intro-skip')
      if (skipIntro) {
        boxesReady = true
        syncBoxes()
      } else {
        const boxTimer = setTimeout(() => { boxesReady = true; syncBoxes() }, 3350)
        cleanupFns.push(() => clearTimeout(boxTimer))
      }

      const FADE_RAMP = skipIntro ? 0 : 1.5
      let t = 0
      const frame = () => {
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        const fade = FADE_RAMP === 0 ? 1.0 : Math.min(1, Math.max(0, t / FADE_RAMP))
        gl.uniform1f(uTime,   t)
        gl.uniform1f(uFadeLoc!, fade)
        gl.uniform2f(uTC!,    tcx, tcy)
        gl.uniform2f(uMouse!, mx, my)
        gl.drawElements(gl.TRIANGLES, idxCount, gl.UNSIGNED_SHORT, 0)
        t += 0.016
        rafId = requestAnimationFrame(frame)
      }
      rafId = requestAnimationFrame(frame)
    }

    document.fonts.ready.then(() => {
      requestAnimationFrame(() => requestAnimationFrame(init))
    })

    return () => {
      cancelAnimationFrame(rafId)
      cleanupFns.forEach(fn => fn())
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
