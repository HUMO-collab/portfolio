import { useEffect, useRef, useState } from 'react'
import { CloneController, CloneCanvas } from './CloneStage'
import { contact, hero, ticker, why, journey, projects, skills, soft, process, nowCards, manifesto, receipts, offer, goals } from './content'

const NAV = [
  ['now', 'What I am up to'],
  ['story', 'My story'],
  ['work', 'Selected work'],
  ['why', 'Approach'],
  ['goals', 'Goals'],
]

const projectOrder = ['futuredev', 'aios', 'linkedin', 'sites', 'mcad', 'research', 'invest']
const orderedProjects = [...projects].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id))

/* ---------- motion hooks ---------- */
function useReveal() {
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
  }, [])
}

function useScrollFx() {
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
  }, [])
}

function useSpotlight() {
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

function CountUp({ value }) {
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

function Words({ text, base = 0 }) {
  return text.split(' ').map((w, i) => (
    <span className="w" key={i}><span style={{ '--i': base + i }}>{w}&nbsp;</span></span>
  ))
}

function Head({ eyebrow, title, lead }) {
  return (
    <div className="reveal" style={{ marginBottom: 36 }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="sec">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  useReveal()
  useScrollFx()
  useSpotlight()

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <CloneController />
      <aside className="dock" aria-hidden="true"><CloneCanvas variant="dock" /></aside>
      <a className="skip-link" href="#story">Skip to my story</a>
      <header className="nav">
        <div className="wrap row">
          <a href="#top" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>Humo<b>.</b></a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
          <nav className={'links' + (open ? ' open' : '')}>
            {NAV.map(([id, l]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}
            <a className="btn primary" href="#contact" onClick={() => setOpen(false)} style={{ padding: '9px 18px' }}>Work with me</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="glow g-a" />
          <div className="glow g-b" />
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <div className="eyebrow fade-up">{hero.kicker}</div>
                <h1>
                  <span><Words text={hero.title[0]} base={0} /></span>
                  <span className="hot"><Words text={hero.title[1]} base={3} /></span>
                  <span><Words text={hero.title[2]} base={6} /></span>
                </h1>
                <p className="lead fade-up" style={{ marginBottom: 28, '--d': '0.9s' }}>{hero.sub}</p>
                <div className="fade-up" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', '--d': '1.05s' }}>
                  <a className="btn primary shine" href="#story">Read my story →</a>
                  <a className="btn" href="#work">Explore the work</a>
                </div>
              </div>
              <div className="portrait-wrap fade-up" style={{ '--d': '0.5s' }} data-clone="Lehumo Manala" data-hue="ember" data-tag="HUMO" data-turn="0">
                <div className="portrait clone-p" id="portrait">
                  <img className="clone-poster" src="/clone/f27.webp" alt="Lehumo Manala, 3D clone" width="480" height="890" fetchpriority="high" />
                  <CloneCanvas variant="hero" />
                  <div className="badge"><b>Lehumo “Humo” Manala</b><br />Engineering student · Founder, Patterniaq</div>
                </div>
              </div>
            </div>
            <div className="stats">
              {hero.stats.map((s, i) => (
                <div className="stat reveal" key={s.l} style={{ '--d': i * 0.08 + 's' }}>
                  <div className="n"><CountUp value={s.n} /></div><div className="l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="track">
            {[...ticker, ...ticker].map((t, i) => <span key={i}>{t}<i /></span>)}
          </div>
        </div>

        <section id="now" data-clone="What I am up to" data-hue="teal" data-tag="NOW" data-turn="-16">
          <div className="wrap">
            <Head eyebrow="What I am up to" title="Building in public. Here is where to find me." lead="Four places the work lives right now." />
            <div className="now-grid">
              {nowCards.map((c, i) => (
                <a className="now-card reveal" key={c.t} href={c.href} style={{ '--d': i * 0.07 + 's' }} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  <span className="eyebrow">{c.tag}</span>
                  <h3 className="serif">{c.t}</h3>
                  <p>{c.d}</p>
                  <span className="now-cta">{c.cta} →</span>
                </a>
              ))}
            </div>
            <div className="built-with reveal">
              <span className="eyebrow">Built with</span>
              <div className="chips">{[...ticker, 'Higgsfield'].map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="manifesto" data-clone="Not from tech" data-hue="gold" data-tag="ME" data-turn="14">
          <div className="wrap">
            <div className="manifesto reveal">
              <h2 className="sec">{manifesto.title}</h2>
              <p className="lead">{manifesto.lead}</p>
            </div>
            <div className="beats">
              {manifesto.beats.map((b, i) => (
                <div className="beat reveal" key={b.k} style={{ '--d': i * 0.08 + 's' }}>
                  <div className="eyebrow">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="serif">{b.k}</h3>
                  <p>{b.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="story" style={{ background: 'var(--bg2)' }}>
          <div className="wrap">
            <div className="story-intro reveal">
              <div>
                <div className="eyebrow">01 / The person behind the systems</div>
                <h2 className="sec">A builder shaped by business, service and engineering.</h2>
                <p>I started by selling sweets at school. In high school, I learned how referrals and resale work. Later, while studying, I worked in a bar and helped manage shifts for an events and craft-beer business. Bookings, stock, staffing and follow-up lived in chats and in people’s heads.</p>
                <p>That experience gave me a problem to solve: useful work was being repeated manually, while customers waited for an answer. I taught myself cloud infrastructure and AI tools so I could build the systems I wished we had. Today I study metallurgical engineering at Tshwane University of Technology and build Patterniaq alongside it.</p>
                <p>The connection is practical. Engineering taught me to measure before claiming a result. Service work taught me to design for the person who has to use the system on a busy day. Both shape what I build now.</p>
              </div>
              <figure className="story-image">
                <img src="https://images.pexels.com/photos/15947586/pexels-photo-15947586/free-photo-of-men-working-in-a-factory.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Workers carrying out metal fabrication in a factory" loading="lazy" />
                <figcaption>Engineering as a way of seeing. Editorial image by <a href="https://www.pexels.com/photo/men-working-in-a-factory-15947586/" target="_blank" rel="noreferrer">Hoang NC / Pexels</a>; this is not a photograph of me or my workplace.</figcaption>
              </figure>
            </div>
            <Head eyebrow="The journey" title="From selling sweets to building systems." lead="Each step taught me something about value, operations and ownership. Here is the longer version." />
            <div className="timeline" id="tl">
              <div className="tl-line" />
              {journey.map((j, i) => (
                <div className="tl-item reveal" key={j.role} style={{ '--d': '0.05s' }} data-clone={j.role} data-hue="gold" data-tag={String(i + 1).padStart(2, '0')} data-turn={-40 + i * 16}>
                  <div className="tl-dot" />
                  <div className="eyebrow">{String(i + 1).padStart(2, '0')} · {j.when}</div>
                  <h3 className="serif">{j.role}</h3>
                  <p className="tl-saw">{j.saw}</p>
                  <p className="tl-led"><b>What it led to:</b> {j.led}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <Head eyebrow="02 / Selected work" title="The work behind the story." lead="Client delivery, internal systems and experiments. I show the method and the result, including what did not work." />
            {orderedProjects.map((p, pi) => (
              <article className="proj reveal" key={p.id} data-clone={p.title} data-hue="teal" data-tag={'P' + (pi + 1)} data-turn={40 - pi * 13}>
                <div>
                  <div className="eyebrow">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p className="line">{p.line}</p>
                  <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                  {p.link && <a className="livelink" href={p.link} target="_blank" rel="noreferrer">Visit live site ↗</a>}
                </div>
                <div>
                  <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  {p.facts && (
                    <div className="facts">
                      {p.facts.map((f) => (
                        <div className="fact spot" key={f.v}><div className="fk">{f.k}</div><div className="fv">{f.v}</div></div>
                      ))}
                    </div>
                  )}
                  {p.note && <p className="pnote">{p.note}</p>}
                  {p.imgs && (
                    <div className={'media m' + p.imgs.length}>
                      {p.imgs.map((m) => (
                        <figure className={'shot ' + m.shape} key={m.src}>
                          <img src={m.src} alt={m.alt} loading="lazy" />
                          <figcaption>{m.cap}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="receipts" style={{ background: 'var(--bg2)' }} data-clone="Receipts" data-hue="gold" data-tag="RCP" data-turn="-30">
          <div className="wrap">
            <Head eyebrow="Receipts" title="Same habit, every room." lead="Screens from real builds: workflows, terminals and the systems that run them." />
          </div>
          <div className="strip reveal">
            {receipts.map((r) => (
              <figure key={r.src}><img src={r.src} alt={r.alt} loading="lazy" /><figcaption>{r.cap}</figcaption></figure>
            ))}
          </div>
        </section>

        <section id="offer" data-clone="Work with me" data-hue="ember" data-tag="HIRE" data-turn="28">
          <div className="wrap">
            <div className="offer reveal">
              <div className="offer-copy">
                <div className="eyebrow">{offer.tag}</div>
                <h2 className="sec">{offer.title}</h2>
                <ul>{offer.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a className="btn primary shine" href={'mailto:' + contact.email + '?subject=Patterniaq%20enquiry'}>{offer.cta} →</a>
              </div>
              <img className="offer-art" src="/offer-os.webp" alt="Abstract ember-coloured circuit map" loading="lazy" width="1280" height="720" />
            </div>
          </div>
        </section>

        <section id="why" data-clone="Why me" data-hue="ember" data-tag="WHY" data-turn="22">
          <div className="wrap">
            <Head eyebrow="03 / How I work" title="Build with care. Prove what works." lead="My engineering training shows up in the way I diagnose, test and hand over software." />
            <div className="grid g2">
              {why.map((w, i) => (
                <div className="card spot reveal" key={w.t} style={{ '--d': (i % 2) * 0.1 + 's' }}>
                  <div className="num">0{i + 1}</div>
                  <h3 style={{ marginTop: 8 }}>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" style={{ background: 'var(--bg2)' }} data-clone="Skills" data-hue="ember" data-tag="SKL" data-turn="-24">
          <div className="wrap">
            <Head eyebrow="04 / Capabilities" title="Tools I use, and the habits that make them useful." />
            <div className="grid g3" style={{ marginBottom: 44 }}>
              {skills.map((s, i) => (
                <div className="card spot reveal" key={s.g} style={{ '--d': (i % 3) * 0.08 + 's' }}>
                  <h3>{s.g}</h3>
                  <div className="chips" style={{ marginTop: 6 }}>{s.i.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="grid g3">
              {soft.map((s, i) => (
                <div className="reveal soft" key={s.t} style={{ '--d': (i % 3) * 0.08 + 's' }}>
                  <div style={{ fontWeight: 600 }}>{s.t}</div>
                  <p style={{ color: 'var(--mute)', fontSize: 14.5 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" data-clone="How we work" data-hue="gold" data-tag="PRC" data-turn="24">
          <div className="wrap">
            <Head eyebrow="05 / Working together" title="Diagnose first. Build small. Hand over running." />
            <div className="grid g4">
              {process.map((s, i) => (
                <div className="step reveal" key={s.n} style={{ '--d': i * 0.1 + 's' }}>
                  <div className="num">{s.n}</div>
                  <h3 className="serif" style={{ fontSize: 22, margin: '6px 0' }}>{s.t}</h3>
                  <p style={{ color: 'var(--mute)', fontSize: 15 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="goals" data-clone="Goals" data-hue="gold" data-tag="GOAL" data-turn="-20">
          <div className="wrap">
            <Head eyebrow="Goals" title={goals.title} lead={goals.lead} />
            <ol className="goal-list">
              {goals.items.map((g, i) => (
                <li className="goal reveal" key={g.t} style={{ '--d': i * 0.06 + 's' }}>
                  <div className="goal-when">{g.when}</div>
                  <div>
                    <h3 className="serif">{g.t}</h3>
                    <p>{g.d}</p>
                  </div>
                  <span className="goal-status">{g.status}</span>
                </li>
              ))}
            </ol>
            <div className="beats" style={{ marginTop: 28 }}>
              {goals.principles.map((b) => (
                <div className="beat reveal" key={b.k}><h3 className="serif">{b.k}</h3><p>{b.v}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" style={{ paddingTop: 24 }} data-clone="Let's talk" data-hue="ember" data-tag="HI" data-turn="0">
          <div className="wrap">
            <div className="contact-box reveal">
              <div className="glow" style={{ width: 380, height: 380, background: '#ff6a1f', top: -180, left: '35%', opacity: 0.25 }} />
              <div className="eyebrow" style={{ position: 'relative' }}>06 / Connect from anywhere</div>
              <h2 className="sec" style={{ position: 'relative' }}>Got a process that eats your week?</h2>
              <p className="lead" style={{ position: 'relative' }}>Based in South Africa and open to remote collaborations. Tell me where the time goes and what a useful outcome would look like.</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
                {contact.email && <a className="btn primary shine" href={'mailto:' + contact.email}>Email me</a>}
                <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={contact.site} target="_blank" rel="noreferrer">Patterniaq</a>
                <a className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span>© 2026 Lehumo Manala · Pretoria, South Africa</span>
          <span className="mono">Built with curiosity, measured with care.</span>
        </div>
      </footer>
    </>
  )
}


