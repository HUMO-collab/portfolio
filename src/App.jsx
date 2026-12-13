import { useState } from 'react'
import { CloneController, CloneCanvas } from './CloneStage'
import OutcomesFilm from './OutcomesFilm'
import { Link, useLoc, useScrollOnNav } from './router'
import { useReveal, useScrollFx, useSpotlight, CountUp, Words, Head } from './ui'
import { ProjectPage, StoryPage, GoalsPage, WritingPage, SystemPage, HirePage, FilmPage, NotFound, orderedProjects } from './pages'
import { contact, hero, ticker, why, journey, skills, soft, nowCards, manifesto, receipts, offer, goals, posts, facts, film } from './content'

const NAV = [
  ['/#outcomes', 'Outcomes'],
  ['/story', 'Story'],
  ['/#work', 'Work'],
  ['/film', 'Film'],
  ['/system', 'System'],
  ['/writing', 'Writing'],
  ['/goals', 'Goals'],
]

/* orbit chips around the centred clone: every one is a real page */
const ORBIT = [
  ['l', '/work/futuredev', 'Live client build', 'WhatsApp tickets, 130+ tenants'],
  ['l', '/work/aios', 'AIOS', 'The system I run my business on'],
  ['l', '/system', 'The numbers', '100 workflows, 3,800+ events'],
  ['r', '/story', 'My story', 'Sweets to systems'],
  ['r', '/writing', 'Writing', '32 LinkedIn posts'],
  ['r', '/goals', 'Goals', 'Written down, public'],
]

const whyTo = ['/work/research', '/work/aios', '/story#j0', '/hire']

function Shell({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div id="progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap row">
          <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }} onClick={() => setOpen(false)}>Humo<b>.</b></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
          <nav className={'links' + (open ? ' open' : '')}>
            {NAV.map(([to, l]) => <Link key={l} to={to} onClick={() => setOpen(false)}>{l}</Link>)}
            <Link className="btn primary" to="/hire" onClick={() => setOpen(false)} style={{ padding: '9px 18px' }}>Work with me</Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap foot">
          <div>
            <div className="logo">Humo<b>.</b></div>
            <p>© 2026 Lehumo Manala · Pretoria, South Africa</p>
          </div>
          <div className="foot-links">
            <Link to="/story">Story</Link><Link to="/system">System</Link><Link to="/film">Film</Link><Link to="/writing">Writing</Link><Link to="/goals">Goals</Link><Link to="/hire">Work with me</Link>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={facts.company} target="_blank" rel="noreferrer">Patterniaq</a>
          </div>
        </div>
      </footer>
    </>
  )
}

function Home() {
  return (
    <>
      <CloneController />
      <aside className="dock" aria-hidden="true"><CloneCanvas variant="dock" /></aside>

      <section className="hero hero-c" id="top">
        <div className="glow g-a" />
        <div className="glow g-b" />
        <div className="wrap">
          <div className="eyebrow fade-up center">{hero.kicker}</div>
          <div className="stage">
            <div className="orbit orbit-l">
              {ORBIT.filter((o) => o[0] === 'l').map(([, to, t, d], i) => (
                <Link className="chip-link fade-up" to={to} key={to} style={{ '--d': 0.5 + i * 0.12 + 's' }}><b>{t}</b><span>{d}</span></Link>
              ))}
            </div>
            <div className="portrait-wrap fade-up" style={{ '--d': '0.3s' }} data-clone="Lehumo Manala" data-hue="ember" data-tag="HUMO" data-turn="0">
              <div className="portrait clone-p" id="portrait">
                <img className="clone-poster" src="/clone/f27.webp" alt="Lehumo Manala, 3D clone" width="480" height="890" fetchpriority="high" />
                <CloneCanvas variant="hero" />
              </div>
            </div>
            <div className="orbit orbit-r">
              {ORBIT.filter((o) => o[0] === 'r').map(([, to, t, d], i) => (
                <Link className="chip-link fade-up" to={to} key={to} style={{ '--d': 0.5 + i * 0.12 + 's' }}><b>{t}</b><span>{d}</span></Link>
              ))}
            </div>
          </div>
          <div className="hero-copy">
            <h1>
              <span><Words text={hero.title[0]} base={0} /></span>
              <span className="hot"><Words text={hero.title[1]} base={3} /></span>
              <span><Words text={hero.title[2]} base={6} /></span>
            </h1>
            <p className="lead fade-up" style={{ margin: '0 auto 26px', '--d': '0.9s' }}>{hero.sub}</p>
            <div className="fade-up" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', '--d': '1.05s' }}>
              <Link className="btn primary shine" to="/hire">Work with me →</Link>
              <Link className="btn" to="/#outcomes">See the system in motion ↓</Link>
              <Link className="btn" to="/story">Read my story</Link>
              <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="stats">
            {hero.stats.map((s, i) => (
              <Link className="stat reveal" to={s.to} key={s.l} style={{ '--d': i * 0.08 + 's' }}>
                <div className="n"><CountUp value={s.n} /></div><div className="l">{s.l}</div><span className="stat-go">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="track">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}<i /></span>)}</div>
      </div>

      <section id="outcomes" data-clone="Outcomes, not tools" data-hue="gold" data-tag="VALUE" data-turn="12">
        <div className="wrap">
          <OutcomesFilm />
        </div>
      </section>

      <section id="now" data-clone="What I am up to" data-hue="teal" data-tag="NOW" data-turn="-16">
        <div className="wrap">
          <Head eyebrow="What I am up to" title="Building in public. Here is where to find me." lead="Four places the work lives right now. Each one opens." />
          <div className="now-grid">
            {nowCards.map((c, i) => (
              <Link className="now-card reveal" key={c.t} to={c.href} style={{ '--d': i * 0.07 + 's' }}>
                <span className="eyebrow">{c.tag}</span>
                <h3 className="serif">{c.t}</h3>
                <p>{c.d}</p>
                <span className="now-cta">{c.cta} →</span>
              </Link>
            ))}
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
              <Link className="beat reveal" to="/story" key={b.k} style={{ '--d': i * 0.08 + 's' }}>
                <div className="eyebrow">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="serif">{b.k}</h3>
                <p>{b.v}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="story" style={{ background: 'var(--bg2)' }} data-clone="The journey" data-hue="gold" data-tag="01" data-turn="-30">
        <div className="wrap">
          <Head eyebrow="The journey" title="From selling sweets to building systems." lead="Tap any step to read what it taught me." />
          <div className="jgrid">
            {journey.map((j, i) => (
              <Link className="jcard reveal" to={'/story#j' + i} key={j.role} style={{ '--d': (i % 4) * 0.06 + 's' }}>
                <div className="eyebrow">{String(i + 1).padStart(2, '0')} · {j.when}</div>
                <h3 className="serif">{j.role}</h3>
                <span className="now-cta">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <Head eyebrow="Selected work" title="The problems behind the work." lead="Client delivery, my own business and experiments: what I built, why it mattered and what the evidence shows." />
          <div className="wgrid">
            {orderedProjects.map((p, pi) => (
              <Link className="wcard spot reveal" to={'/work/' + p.id} key={p.id} style={{ '--d': (pi % 3) * 0.07 + 's' }} data-clone={p.title} data-hue="teal" data-tag={'P' + (pi + 1)} data-turn={40 - pi * 13}>
                <div className="eyebrow">{p.tag}</div>
                <h3 className="serif">{p.title}</h3>
                <p>{p.line}</p>
                <div className="chips">{p.stack.slice(0, 4).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                <span className="now-cta">Open the case →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="receipts" style={{ background: 'var(--bg2)' }} data-clone="Receipts" data-hue="gold" data-tag="RCP" data-turn="-30">
        <div className="wrap">
          <Head eyebrow="Receipts" title="Same habit, every room." lead="Screens from real builds. The system behind them is counted on its own page." />
        </div>
        <div className="strip reveal">
          {receipts.map((r) => <Link to="/system" key={r.src}><figure><img src={r.src} alt={r.alt} loading="lazy" /><figcaption>{r.cap}</figcaption></figure></Link>)}
        </div>
      </section>

      <section id="reel" data-clone="On film" data-hue="gold" data-tag="REEL" data-turn="24">
        <div className="wrap">
          <Head eyebrow="On film" title="The work, on tape." lead="Raw footage from real build sessions, cut into short films. The reel runs 35 seconds; the full takes live on the film page." />
          <figure className="reel-hero reveal">
            <video controls preload="none" poster={film.films[0].poster} src={film.films[0].src} playsInline />
          </figure>
          <div className="reel-cap center" style={{ maxWidth: 640, margin: '18px auto 0' }}>
            <p style={{ color: 'var(--mute)', fontSize: 15 }}>{film.films[0].line}</p>
            <p style={{ marginTop: 14 }}><Link className="now-cta" to="/film">Watch the full takes →</Link></p>
          </div>
        </div>
      </section>

      <section id="writing" data-clone="Writing" data-hue="gold" data-tag="POST" data-turn="20">
        <div className="wrap">
          <Head eyebrow="Writing" title="The build log, in public." lead="Latest from LinkedIn. Each post opens there." />
          <ul className="post-list">
            {posts.slice(0, 3).map((p) => (
              <li key={p.u}><a className="post" href={p.u} target="_blank" rel="noreferrer"><span className="post-d">{new Date(p.d).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}</span><span className="post-t">{p.t}</span><span className="goal-status">{p.tag}</span></a></li>
            ))}
          </ul>
          <p style={{ marginTop: 18 }}><Link className="now-cta" to="/writing">All posts →</Link></p>
        </div>
      </section>

      <section id="offer" data-clone="Work with me" data-hue="ember" data-tag="HIRE" data-turn="28">
        <div className="wrap">
          <div className="offer reveal">
            <div className="offer-copy">
              <div className="eyebrow">{offer.tag}</div>
              <h2 className="sec">{offer.title}</h2>
              {offer.lead ? <p className="lead" style={{ marginBottom: 18 }}>{offer.lead}</p> : null}
              <ul>{offer.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link className="btn primary shine" to="/hire">See how we would work →</Link>
            </div>
            <img className="offer-art" src="/offer-os.webp" alt="Abstract ember-coloured circuit map" loading="lazy" width="1280" height="720" />
          </div>
        </div>
      </section>

      <section id="why" data-clone="Why me" data-hue="ember" data-tag="WHY" data-turn="22">
        <div className="wrap">
          <Head eyebrow="How I work" title="Understand the business. Prove what works." lead="I bring sales experience, engineering discipline and practical delivery to each problem." />
          <div className="grid g2">
            {why.map((w, i) => (
              <Link className="card spot reveal" to={whyTo[i]} key={w.t} style={{ '--d': (i % 2) * 0.1 + 's' }}>
                <div className="num">0{i + 1}</div>
                <h3 style={{ marginTop: 8 }}>{w.t}</h3>
                <p>{w.d}</p>
                <span className="now-cta">See the evidence →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" style={{ background: 'var(--bg2)' }} data-clone="Skills" data-hue="ember" data-tag="SKL" data-turn="-24">
        <div className="wrap">
          <Head eyebrow="Capabilities" title="The capabilities behind the work." />
          <div className="grid g3" style={{ marginBottom: 28 }}>
            {skills.map((s, i) => (
              <Link className="card spot reveal" to="/system#stack" key={s.g} style={{ '--d': (i % 3) * 0.08 + 's' }}>
                <h3>{s.g}</h3>
                <div className="chips" style={{ marginTop: 6 }}>{s.i.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
              </Link>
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

      <section id="goals" data-clone="Goals" data-hue="gold" data-tag="GOAL" data-turn="-20">
        <div className="wrap">
          <Head eyebrow="Goals" title={goals.title} lead={goals.lead} />
          <ol className="goal-list">
            {goals.items.map((g, i) => (
              <li key={g.t} className="reveal" style={{ '--d': i * 0.06 + 's' }}>
                <Link className="goal" to={'/goals#g' + i}>
                  <div className="goal-when">{g.when}</div>
                  <div><h3 className="serif">{g.t}</h3><p>{g.d}</p></div>
                  <span className="goal-status">{g.status}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" style={{ paddingTop: 24 }} data-clone="Let's talk" data-hue="ember" data-tag="HI" data-turn="0">
        <div className="wrap">
          <div className="contact-box reveal">
            <div className="glow" style={{ width: 380, height: 380, background: '#ff6a1f', top: -180, left: '35%', opacity: 0.25 }} />
            <div className="eyebrow" style={{ position: 'relative' }}>Connect from anywhere</div>
            <h2 className="sec" style={{ position: 'relative' }}>Where is your business getting stuck?</h2>
            <p className="lead" style={{ position: 'relative' }}>Based in South Africa and open to remote work. Tell me where enquiries, time or opportunities are slipping, and what a useful outcome would look like.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
              <a className="btn primary shine" href={'mailto:' + contact.email}>Email me</a>
              <a className="btn" href={facts.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Route({ path }) {
  if (path === '/') return <Home />
  if (path === '/story') return <StoryPage />
  if (path === '/goals') return <GoalsPage />
  if (path === '/writing') return <WritingPage />
  if (path === '/system') return <SystemPage />
  if (path === '/film') return <FilmPage />
  if (path === '/hire') return <HirePage />
  const m = /^\/work\/([a-z0-9-]+)$/.exec(path)
  if (m) return <ProjectPage id={m[1]} />
  return <NotFound />
}

export default function App() {
  const { path, hash } = useLoc()
  useReveal(path)
  useScrollFx(path)
  useSpotlight()
  useScrollOnNav(path, hash)
  return (
    <Shell>
      <Route key={path} path={path} />
    </Shell>
  )
}
