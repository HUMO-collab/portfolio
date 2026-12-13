// CLAIMS REGISTER — every line below traces to a verified record (STATE.md files, git, memory).
// If it is not provable, it is not on the site. Edit here, the site updates.

export const contact = {
  email: 'mcebisenimanalalehumo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mcebisenimanala',
  github: 'https://github.com/HUMO-collab',
  site: 'https://pattern-ai-q.com',
}

export const hero = {
  kicker: 'Pretoria, South Africa · open to remote collaboration',
  title: ['Find the bottleneck.', 'Build the system.', 'Create lasting value.'],
  sub: 'I’m Lehumo “Humo” Manala, founder of Pattern-AI-Q. AI-native and a consultant first: I diagnose where a business is losing enquiries, time and value, then build the systems that deliver the outcome.',
  stats: [
    { n: '100', l: 'workflows registered, 51 live', to: '/system#workflows' },
    { n: '3800+', l: 'ops events logged since July', to: '/system#events' },
    { n: '32', l: 'LinkedIn posts published', to: '/writing' },
    { n: '130+', l: 'tenants on a live client system', to: '/system#client' },
  ],
}

export const ticker = [
  'Business diagnosis', 'Lead follow-up', 'Revenue opportunities', 'Operations', 'Client experience',
  'AI & automation', 'Practical delivery', 'Measurement', 'Handover',
]

export const why = [
  {
    t: 'Engineer-grade verification',
    d: 'My metallurgical engineering studies taught me not to claim a result I have not measured. I re-derive from source, test against a known-broken build first, and report failures plainly. When my own trading research failed a significance test, I killed it and wrote down why.',
  },
  {
    t: 'I hand over running systems',
    d: 'Not a demo, not a slide. A workflow with alerts, a backup, a test, and a note on what breaks. Your business should not need me on a Tuesday.',
  },
  {
    t: 'I have been selling since primary school',
    d: 'Candy, then paid help, then affiliate links and reselling, then a bar job for 1 year 7 months. I know what manual, repetitive work feels like from the inside, so I build for the person doing it.',
  },
  {
    t: 'I show up with a diagnosis',
    d: 'I start with the business problem: where enquiries, time or information get stuck. Then I work out what is worth fixing before recommending a system.',
  },
]

export const journey = [
  {
    when: 'Primary school',
    role: 'Selling candy',
    saw: 'My first business: buy sweets, sell them on at school. Nobody taught me margins, I just noticed the gap.',
    led: 'I learned that a small spread, repeated, becomes money.',
  },
  {
    when: 'Grade 8',
    role: 'Getting paid for value',
    saw: 'I helped a classmate with an assignment and got paid. I used that cash to buy my first Bluetooth speaker.',
    led: 'That was the lesson that stuck: you make money by saving and by creating value for someone else.',
  },
  {
    when: 'High school',
    role: 'Affiliate and reseller',
    saw: 'I became an affiliate for a reseller selling earbuds: every person I sent their way earned me a percentage. Then I started reselling myself.',
    led: 'I saw that distribution is a product too, and that sending the right people to the right place pays.',
  },
  {
    when: 'First year, second semester',
    role: 'Bartender, then part-time manager',
    saw: 'My first real job. I worked for 1 year and 7 months while still reselling, later managing shifts for an events and craft-beer business: bookings, staffing, stock and follow-up, all in chats and heads.',
    led: 'This is where I met the follow-up problem: customers and leads do not leave, they just get answered late. I wanted to produce content, answer clients and list products while I was in class.',
  },
  {
    when: 'Getting into AI',
    role: 'Teaching myself to build',
    saw: 'I set up my own VPS from YouTube tutorials, working in a cloud terminal on Hostinger. Then I built my own personal agent on Meta and OpenRouter.',
    led: 'I liked building systems more than anything else I had done. That is what led to Patterniaq.',
  },
  {
    when: 'Now',
    role: 'Founder, Patterniaq',
    saw: 'One year in the AI space. R5k+ earned across different projects, some money lost, mistakes made, and I stayed curious through all of it. I study Metallurgical Engineering at TUT, and that training is why I test everything.',
    led: 'The obsession in one line: find the loop people repeat by hand, measure it, replace it with something that runs, and hand it over.',
  },
]

export const projects = [
  {
    id: 'research',
    tag: 'Research pipeline · Agent Reach',
    title: 'Internet research pipeline',
    line: 'Question in, sourced and honestly-labelled answer out, built on Agent Reach.',
    points: [
      'Agent Reach gives my agents one routed way to read 16 platforms: web, X, Reddit, YouTube, GitHub, LinkedIn, RSS and more.',
      'Method: question, parallel fetch, notes saved to disk with source links, every claim tagged verified or UNVERIFIED, then a decision memo.',
      'Outputs so far: a 6-leg algo-trading study (0 strategies executable at a R330 account), an InSAR mining study that caught a retracted paper, and an open-model licensing check that found one "open" model needs written commercial authorisation.',
      'The rule that makes it trustworthy: if a page failed to load, the memo says so instead of filling the gap.',
    ],
    imgs: [
      { src: '/build-terminal.jpg', alt: 'Terminal running Claude Code', cap: 'Claude Code session', shape: 'wide' },
      { src: '/build-skills.jpg', alt: 'Terminal installing agent skills', cap: 'Installing agent skills', shape: 'wide' },
    ],
    stack: ['Agent Reach', 'Claude Code', 'Python', 'Markdown vault'],
  },
  {
    id: 'invest',
    tag: 'Finance · investing system',
    title: 'EasyEquities investment tracker',
    line: 'A system that tracks my investments and helps me decide what is worth investing in.',
    points: [
      'It tracks my EasyEquities holdings in one place and helps me judge what is worth putting money into next.',
      'I modelled the real costs of the platform first: about 1% brokerage, free EFT deposits, R150 per cash-out.',
      'That cash-out fee is 45% of a R330 account, so the approach is slow holds, not frequent trading.',
      'No strategy gets money until it passes a written evidence bar. I built a significance gate (Bayesian P(edge), Deflated Sharpe, bootstrap CI) and ran it on my own ideas.',
      'Result: 0 of 208 configs passed and 10 of 10 trading families died, which is exactly why the plan is patient capital instead of a clever trick.',
    ],
    facts: [
      { k: '~1%', v: 'EasyEquities brokerage' },
      { k: '45%', v: 'R150 cash-out vs a R330 account' },
      { k: '0 / 208', v: 'strategy configs that passed the gate' },
      { k: '10 / 10', v: 'trading families killed by data' },
    ],
    note: 'Personal process, not financial advice.',
    stack: ['EasyEquities', 'Python', 'Statistics', 'Cost modelling'],
  },
  {
    id: 'linkedin',
    tag: 'Content system · n8n + Airtable',
    title: 'LinkedIn content system',
    line: 'A queue that drafts, schedules and posts carousels to my profile without me touching it.',
    points: [
      'A 37-node n8n workflow runs four slots a day (9:00, 12:00, 15:00, 18:00 SAST): next queued post from Airtable, lock, post, mark done, Telegram confirmation.',
      'I proved the old posting node had never been able to publish a carousel, then rebuilt it on LinkedIn\'s Documents API so a PDF becomes a real swipeable carousel.',
      'Found and fixed a silent bug: two post types had no error wiring, so failures vanished and rows stuck at "Posting". Now they alert and mark Failed.',
      'Designed the carousels myself in HTML, rendered with headless Chrome into PDF, hosted in a public Supabase bucket. The first carousel went live on 30 Sep 2026.',
    ],
    imgs: [
      { src: '/li-cover.jpg', alt: 'LinkedIn carousel cover slide', cap: 'Cover slide', shape: 'tall' },
      { src: '/li-delivery.jpg', alt: 'LinkedIn carousel layer slide', cap: 'Layer slide', shape: 'tall' },
      { src: '/li-menu.jpg', alt: 'LinkedIn carousel menu slide', cap: 'Menu slide', shape: 'tall' },
    ],
    stack: ['n8n', 'Airtable', 'LinkedIn API', 'Supabase', 'Headless Chrome'],
  },
  {
    id: 'futuredev',
    tag: 'Client system · property maintenance',
    title: 'FutureDev maintenance dashboard + WhatsApp bot',
    line: 'A live maintenance system that turns tenant WhatsApp requests into tracked work for a property-management client.',
    points: [
      'Dashboard live since July 2026 (Next.js, Supabase with row-level security, Vercel).',
      'Migrated 26 open tickets from their old tool, verified 26/26 field-exact, with a live UI check.',
      'Built emergency escalation; when its WhatsApp leg failed on a real ticket I traced it node-by-node and kept Telegram + email as containment.',
      'Production test suites: 16/16, 26/26 and 50/50 click-through before shipping fixes.',
    ],
    stack: ['Next.js', 'Supabase', 'n8n', 'WhatsApp', 'Vercel'],
  },
  {
    id: 'aios',
    tag: 'My own business · operating system',
    title: 'Patterniaq AIOS',
    line: 'My internal system captures enquiries, alerts me to leads and flags workflow failures.',
    points: [
      '6 core n8n workflows: lead intake, onboarding, daily revenue brief, pipeline commands over Telegram.',
      'Lead goes from form to database to Telegram alert automatically; a nightly sweep flags failures and drift.',
      'Qualify-first funnel: Tally application, booking, then WhatsApp nurture only after opt-in, tested 40/40 offline.',
    ],
    imgs: [{ src: '/build-n8n.jpg', alt: 'n8n AI agent workflow on the canvas', cap: 'An n8n AI-agent workflow on the canvas', shape: 'wide' }],
    stack: ['n8n', 'Supabase', 'Telegram', 'Tally', 'Cal.com'],
  },
  {
    id: 'mcad',
    tag: 'Engineering × software',
    title: 'mcad: a command line for SOLIDWORKS',
    line: 'My metallurgy-meets-code build: batch CAD jobs from a terminal.',
    points: [
      '13 commands over SOLIDWORKS COM: STEP/STL/DXF/PDF export, BOM to CSV, mass properties, headless renders.',
      '68 passing tests; constants read from the type library after three hand-typed ones turned out wrong.',
      'Wraps a real service: three packages, client intake and a deposit gate.',
    ],
    stack: ['Python', 'COM automation', 'SOLIDWORKS'],
  },
  {
    id: 'footfusion',
    tag: 'My own brand · e-commerce',
    title: 'FootFusionWear',
    line: 'My sneaker reselling brand, built from years of selling into a live storefront with WhatsApp enquiries.',
    points: [
      'Selling since primary school — candy, affiliate links, reselling. FootFusionWear is those years turned into a brand.',
      'Live storefront: sneaker drops, collections and care guides, with a WhatsApp enquiry flow.',
      'Found and fixed a mobile-menu bug caused by backdrop-filter, and a stray config that was silently disabling redirects and security headers.',
      'Image weight cut 3.94 MB to 1.16 MB; 8-page audit, 61 links, 0 problems.',
    ],
    imgs: [
      { src: 'https://humo-films.vercel.app/brand/v1/ff-home.jpg', alt: 'FootFusionWear storefront hero', cap: 'footfusionwear.vercel.app', shape: 'wide' },
      { src: 'https://humo-films.vercel.app/brand/v1/ff-collections.jpg', alt: 'FootFusionWear drops and collections', cap: 'Store collections — accessories and cleaning kits coming soon', shape: 'wide' },
    ],
    stack: ['Next.js', 'Tailwind', 'WhatsApp Business'],
    link: 'https://footfusionwear.vercel.app',
  },
  {
    id: 'sites',
    tag: 'Web · 3D brand site',
    title: 'Levarto 3D site',
    line: 'A brand website supported by three automation workflows.',
    points: [
      'Levarto: cinematic 3D site (Next.js, Three.js, GSAP) with 3 production automation workflows behind it.',
    ],
    stack: ['Next.js', 'Three.js', 'GSAP', 'Tailwind'],
  },
]

export const skills = [
  { g: 'Automation', i: ['n8n', 'Webhooks & REST', 'WhatsApp / SendPulse', 'Telegram bots', 'Tally', 'Make'] },
  { g: 'AI & research', i: ['Claude API', 'Agent design', 'Agent Reach', 'Prompt engineering', 'Voice / video pipelines'] },
  { g: 'Build', i: ['React / Next.js', 'Tailwind', 'Three.js / GSAP', 'Python', 'Node.js'] },
  { g: 'Data & Ops', i: ['Supabase / PostgreSQL', 'Row-level security', 'Airtable', 'Vercel', 'Git / GitHub'] },
  { g: 'Engineering & finance', i: ['Hydrometallurgy', 'Reaction kinetics', 'SOLIDWORKS', 'Statistics', 'Cost modelling'] },
  { g: 'People', i: ['Customer-facing service', 'Shift management', 'Sourcing & resale', 'Negotiation', 'Loom outreach'] },
]

export const soft = [
  { t: 'Radical honesty', d: 'I report failures first, with the evidence.' },
  { t: 'First-principles thinking', d: 'I ask what is actually true before I build.' },
  { t: 'Ownership', d: 'I audit my own work harder than a client would.' },
  { t: 'Fast learner', d: 'Hands-on, in layers: new stack to working build quickly.' },
  { t: 'Clear communication', d: 'Short answers, numbers over adjectives.' },
  { t: 'Curiosity', d: 'Still learning every week, and open about what I got wrong.' },
  { t: 'Calm under pressure', d: 'Study, business and delivery run in parallel; I plan, then execute.' },
]

export const process = [
  { n: '01', t: 'Diagnose', d: 'Map the workflow, find the bottleneck, measure it.' },
  { n: '02', t: 'Scope', d: 'A written scope with done-criteria and a price, before building.' },
  { n: '03', t: 'Build & test', d: 'Small chunks, automated tests, checkpoints you can see.' },
  { n: '04', t: 'Hand over running', d: 'Monitoring, backup, and a plain-English runbook.' },
]



/* ---------- v2: "where to find me" layer (every item is a real link or a stated fact) ---------- */
export const nowCards = [
  { tag: 'Company', t: 'Patterniaq', d: 'My company helps businesses identify bottlenecks and build practical AI and automation systems around them.', href: 'https://www.pattern-ai-q.com', cta: 'pattern-ai-q.com' },
  { tag: 'This site', t: 'A scroll-driven 3D clone of me', d: 'The figure beside the page changes its tag as you scroll. Built end to end with Claude and Higgsfield.', href: '/system#site', cta: 'How it was made' },
  { tag: 'Public build log', t: 'LinkedIn', d: 'Sharing the founder-while-at-varsity journey and what each build taught me.', href: contact.linkedin, cta: 'Follow along' },
  { tag: 'Code', t: 'GitHub', d: 'The repos behind the work on this page, including this site.', href: contact.github, cta: 'See the repos' },
]

export const manifesto = {
  title: 'I started by selling. Now I solve business problems with systems.',
  lead: 'From selling sweets at school to running an automation business, the habit has stayed the same: understand what people need, find the gap and make something useful.',
  beats: [
    { k: 'Not from a tech background', v: 'I study metallurgical engineering at Tshwane University of Technology. Software is something I chose to learn.' },
    { k: 'Taught by building', v: 'I set up my own VPS from YouTube tutorials, then built my own agent. Patterniaq came from that.' },
    { k: 'Measured, not claimed', v: 'Engineering taught me to report what the evidence shows, including when my own ideas failed.' },
    { k: 'Outcomes, not AI tools', v: 'A business does not buy AI tools. It buys outcomes: systems that bring value and keep working. That is what I deliver as an AI transformation partner.' },
  ],
}

export const receipts = [
  { src: '/build-n8n.jpg', alt: 'An n8n workflow canvas', cap: 'n8n workflows' },
  { src: '/build-terminal.jpg', alt: 'Terminal running Claude Code', cap: 'Claude Code sessions' },
  { src: '/li-cover.jpg', alt: 'LinkedIn cover design', cap: 'LinkedIn build log' },
  { src: 'https://humo-films.vercel.app/brand/v1/ff-home.jpg', alt: 'FootFusionWear storefront', cap: 'FootFusionWear' },
  { src: '/li-delivery.jpg', alt: 'LinkedIn delivery system', cap: 'Delivery system' },
]

export const offer = {
  tag: 'Work with me',
  title: 'Find where business gets stuck. Build what moves it forward.',
  lead: 'You are not buying AI tools. You are buying outcomes: systems that bring value to how the business runs.',
  points: ['Diagnose first: understand where leads, time or opportunities are slipping.', 'Design for value: agree what to fix and how a useful outcome will be measured.', 'Build and hand over: test the system, set up monitoring and document what matters.'],
  cta: 'Start a conversation',
}

/* ---------- Goals (DRAFT for Humo to edit before it goes live) ---------- */
export const goals = {
  title: 'Where I am going, written down.',
  lead: 'A public log of what I am aiming at and why, in the spirit of writing it down so I can be held to it. I update it as things change.',
  items: [
    { when: 'Now', t: 'Grow Patterniaq’s client base', d: 'Grow as an AI transformation partner for owner-led businesses, starting with a clear diagnosis and a practical plan.', status: 'In progress', to: '/hire' },
    { when: 'Now', t: 'Build in public, every week', d: 'Share the real journey: wins, mistakes and what each build taught me, on LinkedIn.', status: 'In progress', to: '/writing' },
    { when: '2026 to 2028', t: 'Finish my metallurgical engineering degree', d: 'Second year at Tshwane University of Technology. Sleep, gym and a 60%+ grade target keep the rest of the plan standing.', status: 'In progress', to: '/story#j5' },
    { when: 'Next', t: 'Build my own systems for markets, with evidence first', d: 'Nothing gets money until it passes a written evidence bar. Ten of my own trading ideas have already died at that gate, which is the point of having one.', status: 'Researching', to: '/work/invest' },
    { when: 'Later', t: 'Bring automation into mining and metallurgy', d: 'Use the engineering degree and the automation craft together: plant knowledge, raw-materials deals and AI that respects how a plant actually runs.', status: 'Long term', to: '/work/research' },
  ],
  principles: [
    { k: 'Verify before acting', v: 'Check the source, then trust it.' },
    { k: 'High standards, no hype', v: 'Ship what holds up. Say so plainly when it does not.' },
    { k: 'Value first', v: 'Money follows work that genuinely helps someone.' },
  ],
}

/* ---------- Film: real footage from real build sessions ----------
   Every clip is my own raw footage, nothing staged. Files are in /public/film. */
export const film = {
  title: 'The nights, on tape.',
  lead: 'Raw footage from real build sessions, cut into short films. No script, no stock: this is what the work actually looks like while it is being built.',
  films: [
    {
      id: 'showreel',
      tag: 'Showreel · 26s',
      title: 'The reel',
      line: 'One pass over everything on this page: the after-hours sessions, the OCR engine build, and a live voice-agent call.',
      src: 'https://humo-films.vercel.app/film/v2/film-showreel.mp4',
      poster: 'https://humo-films.vercel.app/film/v2/film-showreel.jpg',
      points: [
        'Cut from four source clips totalling about 24 minutes of raw footage.',
        'Graded, cut and sound-designed from the original takes; keyboard and ping effects from a licensed sound library.',
      ],
    },
    {
      id: 'locked-in',
      tag: 'After hours · 15s',
      title: 'Locked in',
      line: 'A night build session in Pretoria, clock in frame, cut into 15 seconds.',
      src: 'https://humo-films.vercel.app/film/v2/film-locked-in.mp4',
      poster: 'https://humo-films.vercel.app/film/v2/film-locked-in.jpg',
      points: [
        'Two long takes (10 and 13 minutes) filmed on a phone propped next to the laptop, unscripted.',
        'The footage sat in my camera roll until I cut it into this: the actual texture of the work.',
      ],
    },
    {
      id: 'voice-agent',
      tag: 'Voice agent · live demo · 2:28',
      title: 'AI receptionist, full call',
      line: 'A complete inbound call handled end to end by the voice agent I built for a prospect in legal services, on the xAI API.',
      src: 'https://humo-films.vercel.app/film/v2/film-voice-agent.mp4',
      poster: 'https://humo-films.vercel.app/film/v2/film-voice-agent.jpg',
      points: [
        'The agent answers, takes the matter type, name, preferred date, contact details and fee expectation, then offers a warm transfer.',
        'This was a prospect demo, not a signed client build; the film is the full take so you can judge the handling yourself.',
      ],
    },
    {
      id: 'ocr-build',
      tag: 'Build proof · 18s',
      title: 'The OCR engine',
      line: 'Handheld capture of the n8n canvas: the OCR-ENGINE (Image to Text) workflow that turns homework photos into text.',
      src: 'https://humo-films.vercel.app/film/v2/film-ocr-build.mp4',
      poster: 'https://humo-films.vercel.app/film/v2/film-ocr-build.jpg',
      points: [
        'Part of a school automation stack: WhatsApp in, OCR out, records into a database.',
        'Filmed in one take on my laptop; the nodes on screen do the talking.',
      ],
    },
  ],
}

/* ======================================================================
   v3: facts collected 2 Dec 2026 from my own systems (Supabase registry, ops log,
   content table) and my public Patterniaq site. Counts are aggregates only:
   no client names, no personal data, no money figures.
   ====================================================================== */
export const asOf = '2 December 2026'

export const systemStats = [
  { id: 'workflows', n: '100', l: 'automation workflows registered, 51 of them live', d: 'Every n8n workflow I run is logged in a registry with its purpose, owner agent and status, across client, lead-intake, content, sales and ops work.' },
  { id: 'events', n: '3,800+', l: 'operations events logged since 11 July', d: 'My own ops log records what each workflow did and when, so failures are visible instead of silent.' },
  { id: 'autopilot', n: '74', l: 'autopilot review cycles since 16 July', d: 'A scheduled cycle checks each department of the business, dispatches work and writes a summary.' },
  { id: 'posts', n: '32', l: 'LinkedIn posts published from my content system', d: 'Drafted, reviewed and tracked in one table, from idea to posted.' },
]

export const systemMore = [
  { k: '9', v: 'written SOPs', d: 'Client lifecycle, building an automation, building a dashboard, security, WhatsApp intake, LinkedIn content, Loom outreach, pricing and quoting, internal rhythm.' },
  { k: '12', v: 'named agent roles', d: 'Each agent has a role, tools, triggers and someone it reports to.' },
  { k: '195', v: 'knowledge documents', d: 'Playbooks, strategy, research, templates and status notes, searchable in one database.' },
  { k: '43', v: 'tracked credentials', d: 'Every integration credential is registered with what it unlocks, how it expires and what breaks if it fails. Secrets are never stored in the registry.' },
]

export const liveClient = [
  { k: '130+', v: 'tenants registered' },
  { k: '17', v: 'managed complexes' },
  { k: '60+', v: 'maintenance tickets tracked' },
  { k: '6,000+', v: 'WhatsApp messages synced' },
]

export const posts = [
  { d: '2026-11-25', t: 'My first client was me', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7531340876124532737/', tag: 'Story' },
  { d: '2026-11-08', t: 'The maintenance requests worth reviewing are the ones that took the most chasing', u: 'https://www.linkedin.com/feed/update/urn:li:share:7525210529968054272/', tag: 'Operations' },
  { d: '2026-11-07', t: 'I did not start it mainly for money', u: 'https://www.linkedin.com/feed/update/urn:li:activity:7524824231675908096/', tag: 'Story' },
  { d: '2026-11-07', t: 'A closed maintenance ticket is not the same as a tenant who trusts the resolution', u: 'https://www.linkedin.com/feed/update/urn:li:share:7524727346030096384/', tag: 'Operations' },
  { d: '2026-11-06', t: 'A fast bot should know when to hand the problem to a person', u: 'https://www.linkedin.com/feed/update/urn:li:share:7524485764605472768/', tag: 'Automation' },
  { d: '2026-11-04', t: 'A ticket with a name beside it can still be losing a lease', u: 'https://www.linkedin.com/feed/update/urn:li:share:7523677605791903744/', tag: 'Operations' },
  { d: '2026-11-03', t: '“Any update?” usually means the tenant cannot see what happens next', u: 'https://www.linkedin.com/feed/update/urn:li:share:7523277791723753473/', tag: 'Operations' },
  { d: '2026-11-02', t: 'A shift handover should make the next action obvious', u: 'https://www.linkedin.com/feed/update/urn:li:share:7523036201436471296/', tag: 'Operations' },
]

export const services = [
  { t: 'The AI Follow-Up System', d: 'A system designed to capture enquiries, support timely follow-up and keep conversations visible. Channels, response targets and follow-up are agreed for each business.', u: 'https://www.pattern-ai-q.com/follow-up-system' },
  { t: 'The Blueprint', d: 'A paid diagnostic: map your workflow, identify the most promising fixes and agree a plan for what to build next.', u: 'https://www.pattern-ai-q.com/blueprint' },
  { t: 'AI Admin Stack', d: 'Back-office automation: bookings, proposals, invoicing, post-meeting summaries and weekly reporting.', u: 'https://www.pattern-ai-q.com/ai-admin-stack' },
  { t: 'AIOS', d: 'A custom operating system around the whole operation: one source of truth, automations across teams and a live dashboard. Scoped on a discovery call.', u: 'https://www.pattern-ai-q.com/aios' },
]

export const facts = {
  age: 21,
  based: 'Pretoria, South Africa',
  study: 'BEngTech Metallurgical Engineering, Tshwane University of Technology (expected 2028)',
  markets: 'South Africa, UAE, United Kingdom, United States',
  stack: 'n8n, Supabase, React, Claude API, WhatsApp Business API, Fireflies on a self-hosted VPS, GitHub and Vercel',
  whatsapp: 'https://wa.me/27752074400?text=Hi%20Humo%2C%20I%20found%20you%20through%20your%20portfolio',
  company: 'https://www.pattern-ai-q.com',
  companyLinkedin: 'https://www.linkedin.com/company/pattern-ai-q/',
}
