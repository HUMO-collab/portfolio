import { Link } from './router'
import { Head } from './ui'
import { contact, journey, projects, goals, manifesto, posts, services, systemStats, systemMore, liveClient, facts, asOf, process as steps, skills, ticker, film } from './content'

const projectOrder = ['futuredev', 'footfusion', 'aios', 'linkedin', 'sites', 'mcad', 'research', 'invest']
export const orderedProjects = [...projects].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id))

function PageHead({ crumbs = [], eyebrow, title, lead, hue = 'ember' }) {
  return (
    <section className="page-head" data-hue={hue}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map(([to, l]) => <span key={l}> / {to ? <Link to={to}>{l}</Link> : l}</span>)}
        </nav>
        <div className="ph-row">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h1 className="sec big">{title}</h1>
            {lead && <p className="lead">{lead}</p>}
          </div>
          <Link to="/" className="ph-avatar" aria-label="Back to home"><img src="/clone/f27.webp" alt="Humo" width="480" height="890" /></Link>
        </div>
      </div>
    </section>
  )
}

function Next({ items }) {
  return (
    <section className="next-row">
      <div className="wrap">
        <div className="eyebrow">Keep going</div>
        <div className="next-grid">
          {items.map(([to, t, d]) => (
            <Link className="now-card" to={to} key={to}><h3 className="serif">{t}</h3><p>{d}</p><span className="now-cta">Open →</span></Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProjectPage({ id }) {
  const i = orderedProjects.findIndex((p) => p.id === id)
  if (i < 0) return <NotFound />
  const p = orderedProjects[i]
  const prev = orderedProjects[(i + orderedProjects.length - 1) % orderedProjects.length]
  const next = orderedProjects[(i + 1) % orderedProjects.length]
  return (
    <>
      <PageHead hue="teal" crumbs={[['/#work', 'Selected work'], [null, p.title]]} eyebrow={p.tag} title={p.title} lead={p.line} />
      <section style={{ paddingTop: 24 }}>
        <div className="wrap">
          <article className="proj in" data-hue="teal">
            <div>
              <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
              {p.link && <a className="livelink" href={p.link} target="_blank" rel="noreferrer">Visit live site ↗</a>}
            </div>
            <div>
              <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              {p.facts && <div className="facts">{p.facts.map((f) => <div className="fact spot" key={f.v}><div className="fk">{f.k}</div><div className="fv">{f.v}</div></div>)}</div>}
              {p.note && <p className="pnote">{p.note}</p>}
              {p.imgs && (
                <div className={'media m' + p.imgs.length}>
                  {p.imgs.map((m) => <figure className={'shot ' + m.shape} key={m.src}><img src={m.src} alt={m.alt} loading="lazy" /><figcaption>{m.cap}</figcaption></figure>)}
                </div>
              )}
            </div>
          </article>
        </div>
      </section>
      <Next items={[[`/work/${prev.id}`, '← ' + prev.title, prev.line], [`/work/${next.id}`, next.title + ' →', next.line], ['/hire', 'Work with me', 'Want something like this for your business?']]} />
    </>
  )
}

export function StoryPage() {
  return (
    <>
      <PageHead crumbs={[[null, 'My story']]} eyebrow="My story" title={manifesto.title} lead={manifesto.lead} />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="beats">
            {manifesto.beats.map((b, i) => <div className="beat" key={b.k}><div className="eyebrow">{String(i + 1).padStart(2, '0')}</div><h3 className="serif">{b.k}</h3><p>{b.v}</p></div>)}
          </div>
          <div className="timeline" id="tl" style={{ marginTop: 56 }}>
            <div className="tl-line" />
            {journey.map((j, i) => (
              <div className="tl-item reveal" id={'j' + i} key={j.role}>
                <div className="tl-dot" />
                <div className="eyebrow">{String(i + 1).padStart(2, '0')} · {j.when}</div>
                <h3 className="serif">{j.role}</h3>
                <p className="tl-saw">{j.saw}</p>
                <p className="tl-led"><b>What it led to:</b> {j.led}</p>
              </div>
            ))}
          </div>
          <div className="facts" style={{ marginTop: 40 }}>
            <div className="fact"><div className="fk">Based</div><div className="fv">{facts.based}</div></div>
            <div className="fact"><div className="fk">Studying</div><div className="fv">{facts.study}</div></div>
            <div className="fact"><div className="fk">Markets</div><div className="fv">{facts.markets}</div></div>
            <div className="fact"><div className="fk">Stack</div><div className="fv">{facts.stack}</div></div>
          </div>
        </div>
      </section>
      <Next items={[['/goals', 'Goals', 'Where I am going, written down.'], ['/writing', 'Writing', 'The LinkedIn build log.'], ['/system', 'The system', 'The numbers behind how I work.']]} />
    </>
  )
}

export function GoalsPage() {
  return (
    <>
      <PageHead hue="gold" crumbs={[[null, 'Goals']]} eyebrow="Goals" title={goals.title} lead={goals.lead} />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <ol className="goal-list">
            {goals.items.map((g, i) => (
              <li className="goal in" id={'g' + i} key={g.t}>
                <div className="goal-when">{g.when}</div>
                <div><h3 className="serif">{g.t}</h3><p>{g.d}</p>{g.to && <Link className="now-cta" to={g.to}>See the evidence →</Link>}</div>
                <span className="goal-status">{g.status}</span>
              </li>
            ))}
          </ol>
          <div className="beats" style={{ marginTop: 28 }}>{goals.principles.map((b) => <div className="beat" key={b.k}><h3 className="serif">{b.k}</h3><p>{b.v}</p></div>)}</div>
        </div>
      </section>
      <Next items={[['/story', 'My story', 'How I got here.'], ['/hire', 'Work with me', 'The goal I am working on right now.']]} />
    </>
  )
}

export function WritingPage() {
  return (
    <>
      <PageHead hue="gold" crumbs={[[null, 'Writing']]} eyebrow="Writing" title="The build log, in public." lead="Short posts on running a small automation business while studying engineering. Each one opens on LinkedIn." />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.u}>
                <a className="post" href={p.u} target="_blank" rel="noreferrer">
                  <span className="post-d">{new Date(p.d).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span className="post-t">{p.t}</span>
                  <span className="goal-status">{p.tag}</span>
                </a>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 24 }}><a className="btn primary" href={contact.linkedin} target="_blank" rel="noreferrer">Follow on LinkedIn ↗</a></p>
        </div>
      </section>
      <Next items={[['/system', 'The system', 'The content table behind these posts.'], ['/story', 'My story', 'Where it started.']]} />
    </>
  )
}

export function SystemPage() {
  return (
    <>
      <PageHead hue="teal" crumbs={[[null, 'The system']]} eyebrow={'The system · as of ' + asOf} title="The operating system behind this page." lead="I run my own business on the same kind of systems I build for clients. These numbers are counted straight from my own databases, aggregates only: no client names, no personal data." />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="sys-grid">
            {systemStats.map((s) => (
              <div className="sys-card" id={s.id} key={s.id}><div className="sys-n serif">{s.n}</div><div className="sys-l">{s.l}</div><p>{s.d}</p></div>
            ))}
          </div>
          <div className="beats" style={{ marginTop: 20 }}>
            {systemMore.slice(0, 3).map((m) => <div className="beat" key={m.v}><div className="sys-n serif" style={{ fontSize: 34 }}>{m.k}</div><h3 className="serif" style={{ fontSize: 18 }}>{m.v}</h3><p>{m.d}</p></div>)}
          </div>
          <div className="sys-sub" id="client">
            <div className="eyebrow">A live client system</div>
            <h2 className="sec">WhatsApp maintenance tickets for a property manager.</h2>
            <p className="lead">In production since July 2026. Tenant maintenance requests are tracked as tickets, with emergency escalation and contractor-specific access.</p>
            <div className="facts">{liveClient.map((f) => <div className="fact" key={f.v}><div className="fk">{f.k}</div><div className="fv">{f.v}</div></div>)}</div>
            <p><Link className="now-cta" to="/work/futuredev">Read the full case →</Link></p>
          </div>
          <div className="sys-sub" id="stack">
            <div className="eyebrow">The stack</div>
            <h2 className="sec">What it runs on.</h2>
            <p className="lead">{facts.stack}.</p>
            <div className="grid g3">
              {skills.map((s) => <div className="card" key={s.g}><h3>{s.g}</h3><div className="chips" style={{ marginTop: 6 }}>{s.i.map((x) => <span className="chip" key={x}>{x}</span>)}</div></div>)}
            </div>
            <div className="chips" style={{ marginTop: 16 }}>{[...ticker, 'Higgsfield'].map((t) => <span className="chip" key={t}>{t}</span>)}</div>
          </div>
          <div className="sys-sub" id="site">
            <div className="eyebrow">This site</div>
            <h2 className="sec">How the 3D clone was made.</h2>
            <p className="lead">A short spin video of me was generated with Higgsfield. I cut out the frames, tracked the head in each one and draw them to a canvas as you scroll, so the figure turns with the page and wears a tag for the section you are in. Frames beat video scrubbing on phones. It is a scroll-driven illusion, not a real 3D model yet.</p>
          </div>
        </div>
      </section>
      <Next items={[['/writing', 'Writing', 'What I say about all of this in public.'], ['/hire', 'Work with me', 'Get a system like this running for your business.']]} />
    </>
  )
}

export function HirePage() {
  return (
    <>
      <PageHead crumbs={[[null, 'Work with me']]} eyebrow="Work with me" title="Find where business gets stuck. Build what moves it forward." lead="I work with you to understand the bottleneck, identify a useful outcome and deliver a practical system. Scope, infrastructure and support are agreed for each engagement." />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="next-grid">
            {services.map((s) => (
              <a className="now-card" href={s.u} target="_blank" rel="noreferrer" key={s.t}><h3 className="serif">{s.t}</h3><p>{s.d}</p><span className="now-cta">Details on Patterniaq ↗</span></a>
            ))}
          </div>
          <div className="sys-sub" id="process">
            <div className="eyebrow">How we would work</div>
            <h2 className="sec">Diagnose first. Build small. Hand over running.</h2>
            <div className="grid g4">
              {steps.map((s) => <div className="step" key={s.n}><div className="num">{s.n}</div><h3 className="serif" style={{ fontSize: 22, margin: '6px 0' }}>{s.t}</h3><p style={{ color: 'var(--mute)', fontSize: 15 }}>{s.d}</p></div>)}
            </div>
          </div>
          <div className="contact-box" style={{ marginTop: 48 }}>
            <h2 className="sec">Tell me where the business is getting stuck.</h2>
            <p className="lead">Share where enquiries, time or opportunities are slipping and what a useful outcome would look like. I review every brief myself.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="btn primary shine" href={'mailto:' + contact.email + '?subject=Patterniaq%20enquiry'}>Email me</a>
              <a className="btn" href={facts.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={facts.company} target="_blank" rel="noreferrer">Patterniaq ↗</a>
            </div>
          </div>
        </div>
      </section>
      <Next items={[['/work/futuredev', 'A live client build', 'WhatsApp tickets for a property manager.'], ['/system', 'The system', 'How I run my own business.']]} />
    </>
  )
}

export function FilmPage() {
  const [hero, ...rest] = film.films
  return (
    <>
      <PageHead hue="gold" crumbs={[[null, 'Film']]} eyebrow="Film · raw proof" title={film.title} lead={film.lead} />
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <figure className="reel-hero reveal in">
            <video controls preload="metadata" poster={hero.poster} src={hero.src} playsInline />
          </figure>
          <div className="reel-cap">
            <div className="eyebrow">{hero.tag}</div>
            <h3 className="serif" style={{ fontSize: 26, margin: '6px 0' }}>{hero.title}</h3>
            <p>{hero.line}</p>
          </div>
          <div className="film-grid">
            {rest.map((f) => (
              <article className="film-card reveal" key={f.id}>
                <div className={'film-player' + (f.id === 'voice-agent' ? ' tall' : '')}>
                  <video controls preload="none" poster={f.poster} src={f.src} playsInline />
                </div>
                <div className="reel-cap">
                  <div className="eyebrow">{f.tag}</div>
                  <h3 className="serif">{f.title}</h3>
                  <p>{f.line}</p>
                  <ul>{f.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <p className="pnote" style={{ marginTop: 28 }}>Every clip here is my own footage of my own builds. The sound design includes licensed effects.</p>
        </div>
      </section>
      <Next items={[['/work/aios', 'The systems behind the films', 'AIOS: the operating system I run my business on.'], ['/system', 'The numbers', '100 workflows registered, 3,800+ events logged.'], ['/hire', 'Work with me', 'Want your own build session on camera?']] } />
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHead crumbs={[[null, 'Not found']]} eyebrow="404" title="That page does not exist." lead="Try one of these instead." />
      <Next items={[['/', 'Home', 'Start from the top.'], ['/system', 'The system', 'The numbers.'], ['/writing', 'Writing', 'The build log.']]} />
    </>
  )
}
