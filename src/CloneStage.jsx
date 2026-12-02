import { useEffect, useRef } from 'react'
import track from './data/cloneTrack.json'

const N = track.n
const C = track.center
const DEG = track.fps_deg
const store = { frame: C, target: C, tag: 'HUMO', text: 'Lehumo Manala' }
const imgs = []
let started = false
let looping = false
const src = (i) => `/clone/f${String(i).padStart(2, '0')}.webp`

function loadFrames() {
  if (started) return
  started = true
  const order = [...Array(N).keys()].sort((a, b) => Math.abs(a - C) - Math.abs(b - C))
  order.forEach((i) => { const im = new Image(); im.decoding = 'async'; im.src = src(i); imgs[i] = im })
}
const ready = (i) => imgs[i] && imgs[i].complete && imgs[i].naturalWidth > 0
function nearest(i) {
  for (let d = 0; d < N; d++) for (const j of [i - d, i + d]) if (j >= 0 && j < N && ready(j)) return j
  return -1
}
function loop() {
  if (looping) return
  looping = true
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const step = () => {
    const d = store.target - store.frame
    store.frame = reduce || Math.abs(d) < 0.02 ? store.target : store.frame + d * 0.12
    requestAnimationFrame(step)
  }
  step()
}

export function CloneController() {
  useEffect(() => {
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 600))
    const go = () => idle(loadFrames)
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true })
    loop()
    const list = [...document.querySelectorAll('[data-clone]')]
    let raf = 0
    const run = () => {
      raf = 0
      const focus = window.innerHeight * 0.45
      let best = null, bd = 1e9
      for (const el of list) {
        const r = el.getBoundingClientRect()
        const d = r.top <= focus && r.bottom >= focus ? 0 : Math.min(Math.abs(r.top - focus), Math.abs(r.bottom - focus))
        if (d < bd) { bd = d; best = el }
      }
      if (best) {
        store.tag = best.dataset.tag
        store.text = best.dataset.clone
        document.documentElement.style.setProperty('--hue', 'var(--' + (best.dataset.hue || 'ember') + ')')
        store.target = Math.max(0, Math.min(N - 1, C + parseFloat(best.dataset.turn || 0) / DEG))
      }
      document.documentElement.classList.toggle('dock-on', window.scrollY > window.innerHeight * 0.55)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); document.documentElement.classList.remove('dock-on') }
  }, [])
  return null
}

export function CloneCanvas({ variant }) {
  const cv = useRef(null)
  const plate = useRef(null)
  const call = useRef(null)
  useEffect(() => {
    const c = cv.current
    const ctx = c.getContext('2d')
    let raf = 0, last = -1, lastText = '', lastTag = ''
    const size = () => {
      const r = c.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      c.width = Math.max(1, Math.round(r.width * dpr)); c.height = Math.max(1, Math.round(r.height * dpr)); last = -1
    }
    size()
    window.addEventListener('resize', size)
    const draw = () => {
      raf = requestAnimationFrame(draw)
      const f = Math.round(store.frame)
      const fi = nearest(f)
      if (fi < 0) return
      const im = imgs[fi]
      const W = im.naturalWidth, H = im.naturalHeight
      const p = track.pts[fi]
      let sx = 0, sy = 0, sw = W, sh = H
      if (variant === 'dock') {
        sw = W * 0.64; sh = sw * (c.height / c.width)
        sx = Math.max(0, Math.min(W - sw, p[0] * W - sw / 2)); sy = 0
      }
      if (fi !== last || variant === 'dock') {
        ctx.clearRect(0, 0, c.width, c.height)
        ctx.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height)
        last = fi
      }
      const cw = c.clientWidth
      const headPx = (72 / sw) * cw
      const cos = Math.max(0.3, Math.cos(((fi - C) * DEG * Math.PI) / 180))
      const pl = plate.current
      if (pl) {
        pl.style.left = ((p[0] * W - sx) / sw) * 100 + '%'
        pl.style.top = ((p[1] * H - sy) / sh) * 100 + '%'
        pl.style.fontSize = Math.max(6, headPx * 0.16) + 'px'
        pl.style.transform = `translate(-50%,-50%) scaleX(${cos})`
        if (store.tag !== lastTag) { pl.textContent = store.tag; lastTag = store.tag }
      }
      if (call.current && store.text !== lastText) { call.current.textContent = store.text; lastText = store.text }
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [variant])
  return (
    <div className={'clone-' + variant}>
      <canvas ref={cv} aria-hidden="true" />
      <span ref={plate} className="fh-plate" aria-hidden="true">HUMO</span>
      {variant === 'dock' && <div ref={call} className="clone-call" aria-live="off" />}
    </div>
  )
}
