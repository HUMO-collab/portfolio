import { useEffect, useRef, useState } from 'react'

/* ---------- motion hooks ---------- */
export function useReveal(dep) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll('.reveal')]
    if (new URLSearchParams(location.search).has('static')) {
      document.documentElement.classList.add('js-armed', 'static')
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    document.documentElement.classList.add('js-armed')
    els.forEach((el) => io.observe(el))
    const t = setTimeout(() => els.forEach((el) => el.classList.add('in')), 1800)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [dep])
}

export function useScrollFx(dep) {
  useEffect(() => {
    const bar = document.getElementById('progress')
    const tl = document.getElementById('tl')
    const portrait = document.getElementById('portrait')
    let raf = 0
    const run = () => {
      raf = 0
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (bar) bar.style.transform = `scaleX(${p})`
      if (portrait) portrait.style.setProperty('--py', `${Math.min(h.scrollTop, 600) * -0.06}px`)
      if (tl) {
        const r = tl.getBoundingClientRect()
        const f = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height))
        tl.style.setProperty('--draw', f)
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [dep])
}

export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const c = e.target.closest && e.target.closest('.spot')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${e.clientX - r.left}px`)
      c.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

export function CountUp({ value }) {
  const m = /^(\d+)(.*)$/.exec(value)
  const [n, setN] = useState(m ? 0 : null)
  const ref = useRef(null)
  useEffect(() => {
    if (!m) return
    const target = parseInt(m[1], 10)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) { setN(target); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1300)
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(ref.current)
    const f = setTimeout(() => setN(target), 2500)
    return () => { io.disconnect(); clearTimeout(f) }
  }, [value])
  return <span ref={ref}>{m ? n + m[2] : value}</span>
}

export function Words({ text, base = 0 }) {
  return text.split(' ').map((w, i) => (
    <span className="w" key={i}><span style={{ '--i': base + i }}>{w}&nbsp;</span></span>
  ))
}

export function Head({ eyebrow, title, lead }) {
  return (
    <div className="reveal" style={{ marginBottom: 36 }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="sec">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}
