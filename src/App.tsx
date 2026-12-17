import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { profile, projects, experience, skills, education, type Project } from './data/content'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} variants={fade} initial={reduce ? false : 'hidden'}
      whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {children}
    </motion.div>
  )
}

function ScrollTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const navItems = [
  ['Projects', '/#projects'], ['About', '/#about'], ['Experience', '/#experience'],
  ['Skills', '/#skills'], ['Education', '/#education'], ['Contact', '/#contact'],
] as const

function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <motion.div className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent" style={{ scaleX: progress }} aria-hidden />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Primary">
        <Link to="/" className="flex items-center gap-3 font-bold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/40 bg-panel font-mono text-sm text-accent">DN</span>
          <span className="hidden sm:block">Divyaraj Nakum</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm text-fog md:flex">
          {navItems.map(([label, href]) => (
            <Link key={href} to={href} className="transition hover:text-white">{label}</Link>
          ))}
          <a href={profile.resume} download className="rounded-lg bg-accent px-4 py-2 font-semibold text-ink transition hover:bg-teal-300">Resume</a>
        </div>
        <button className="rounded-lg border border-line px-3 py-2 text-sm md:hidden" aria-expanded={open}
          aria-label="Toggle navigation menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </nav>
      {open && (
        <div className="border-t border-line bg-ink px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-fog">
            {navItems.map(([label, href]) => (
              <Link key={href} to={href} onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <a href={profile.resume} download className="font-semibold text-accent">Download Resume</a>
          </div>
        </div>
      )}
    </header>
  )
}

function SectionHeading({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl leading-relaxed text-fog">{sub}</p>}
    </Reveal>
  )
}

function GaitDiagram() {
  // Stylized quadruped gait / D-shaped foot trajectory illustration (no report figures exist).
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" role="img"
      aria-label="Technical illustration of a quadruped robot with D-shaped foot trajectories">
      <rect width="800" height="500" fill="#0d151c" />
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 42} y1="0" x2={i * 42} y2="500" stroke="#17303a" strokeWidth="1" />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 42} x2="800" y2={i * 42} stroke="#17303a" strokeWidth="1" />
      ))}
      <line x1="40" y1="420" x2="760" y2="420" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="8 6" />
      {/* body */}
      <rect x="270" y="170" width="260" height="86" rx="26" fill="#13242f" stroke="#2dd4bf" strokeWidth="2.5" />
      <circle cx="545" cy="200" r="30" fill="#13242f" stroke="#2dd4bf" strokeWidth="2.5" />
      <circle cx="556" cy="194" r="6" fill="#2dd4bf" />
      <path d="M520 176 l34 -34 M554 142 l26 6" stroke="#2dd4bf" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* legs: trot pairs */}
      {[
        { hip: [310, 250], knee: [262, 336], foot: [300, 420], c: '#2dd4bf' },
        { hip: [350, 252], knee: [402, 330], foot: [452, 420], c: '#5b7d88' },
        { hip: [462, 252], knee: [414, 330], foot: [366, 420], c: '#5b7d88' },
        { hip: [502, 250], knee: [552, 336], foot: [592, 420], c: '#2dd4bf' },
      ].map((l, i) => (
        <g key={i}>
          <polyline points={`${l.hip} ${l.knee} ${l.foot}`} fill="none" stroke={l.c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={l.hip[0]} cy={l.hip[1]} r="9" fill="#0d151c" stroke={l.c} strokeWidth="3" />
          <circle cx={l.knee[0]} cy={l.knee[1]} r="7" fill="#0d151c" stroke={l.c} strokeWidth="3" />
          <ellipse cx={l.foot[0]} cy="424" rx="20" ry="6" fill={l.c} opacity="0.85" />
        </g>
      ))}
      {/* D-shaped trajectories */}
      <path d="M238 420 Q300 322 366 420 L238 420" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="5 6" opacity="0.8" />
      <path d="M526 420 Q592 322 654 420 L526 420" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="5 6" opacity="0.8" />
      <text x="400" y="92" textAnchor="middle" fill="#a7bcc4" fontFamily="monospace" fontSize="19" letterSpacing="3">CMA-ES · TASK-SPACE GAIT · IK</text>
      <text x="400" y="468" textAnchor="middle" fill="#5b7d88" fontFamily="monospace" fontSize="16">D-shaped foot trajectories · trot coordination · sim-to-real</text>
    </svg>
  )
}

function ProjectVisual({ project, tall }: { project: Project; tall?: boolean }) {
  if (project.slug === 'quadruped-robot-learning') {
    return <div className={tall ? 'aspect-[16/10] w-full overflow-hidden' : 'aspect-[16/9] w-full overflow-hidden'}><GaitDiagram /></div>
  }
  if (!project.image) return null
  return (
    <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy"
      className={`${tall ? 'aspect-[16/10]' : 'aspect-[16/9]'} w-full object-cover`} />
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-lg shadow-black/30 transition-colors hover:border-accent/50">
      <Link to={`/projects/${project.slug}`} className="block overflow-hidden" aria-label={`View case study: ${project.title}`}>
        <div className="transition duration-500 group-hover:scale-[1.03]"><ProjectVisual project={project} /></div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link to={`/projects/${project.slug}`} className="transition hover:text-accent">{project.title}</Link>
        </h3>
        <p className="mt-1 text-sm text-fog">{project.context}</p>
        <p className="mt-3 flex-1 leading-relaxed text-fog">{project.summary}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
          {project.metrics.slice(0, 2).map((m) => (
            <div key={m.label}>
              <p className="font-mono text-lg font-bold text-white">{m.value}</p>
              <p className="text-xs leading-snug text-fog">{m.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="rounded-full border border-line bg-panel2 px-2.5 py-1 text-[11px] text-fog">{t}</span>
          ))}
        </div>
        <Link to={`/projects/${project.slug}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
          View case study <span aria-hidden>→</span>
        </Link>
      </div>
    </motion.article>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard unavailable */ }
      }}
      className="rounded-lg border border-line bg-panel px-4 py-2.5 text-sm font-medium transition hover:border-accent/60 hover:text-white">
      {copied ? 'Email copied ✓' : `Copy email — ${profile.email}`}
    </button>
  )
}

function Home() {
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.filter((p) => p.featured).map((p) => p.category)))], [])
  const [filter, setFilter] = useState('All')
  const featured = projects.filter((p) => p.featured && (filter === 'All' || p.category === filter))
  const additional = projects.filter((p) => !p.featured)

  return (
    <main>
      {/* HERO */}
      <section className="blueprint relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div variants={fade} initial="hidden" animate="show">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-200">
              <span className="relative flex h-2.5 w-2.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </p>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-2xl font-bold text-accent sm:text-3xl">{profile.headline}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fog">{profile.tagline}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-fog">
              M.S. Robotics and Autonomous Systems, Arizona State University. I build across the full stack of a robot —
              mechanical design, perception, autonomy, controls, and the testing that proves it works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.resume} download className="rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-teal-300">Download Resume</a>
              <Link to="/#projects" className="rounded-lg border border-line bg-panel px-6 py-3 font-semibold transition hover:border-accent/60">View Projects</Link>
              <Link to="/#contact" className="rounded-lg border border-line bg-panel px-6 py-3 font-semibold transition hover:border-accent/60">Contact</Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fog">
              <span>📍 {profile.location}</span>
              <a className="transition hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="transition hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="transition hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2" aria-label="Roles of interest">
              {profile.roles.map((r) => (
                <span key={r} className="rounded-full border border-line bg-panel/80 px-3 py-1 text-xs text-fog">{r}</span>
              ))}
            </div>
          </motion.div>
          <motion.div variants={fade} initial="hidden" animate="show" className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl shadow-black/50">
              <img src={profile.photo} alt="Divyaraj Nakum — profile placeholder monogram" className="aspect-[640/760] w-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[['3.87', 'M.S. GPA'], ['ROS 2', 'Autonomy stack'], ['SolidWorks', '4+ years CAD']].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-line bg-panel px-2 py-3">
                  <p className="font-mono font-bold text-white">{v}</p>
                  <p className="mt-0.5 text-[11px] text-fog">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <SectionHeading kicker="Featured Projects" title="Engineering case studies"
          sub="Problem, approach, implementation, and measured results — each project links to a full technical case study." />
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter featured projects by category">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === c ? 'bg-accent text-ink' : 'border border-line bg-panel text-fog hover:border-accent/50 hover:text-white'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((p) => <Reveal key={p.slug} className="h-full"><ProjectCard project={p} /></Reveal>)}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 border-y border-line bg-panel/50">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading kicker="About" title="Mechanical roots, autonomous systems" />
          <Reveal>
            <div className="space-y-4 leading-relaxed text-fog">
              <p>
                I started in mechanical engineering — a B.Tech from LD College of Engineering, then proposal engineering at
                L&amp;T Heavy Engineering, where custom heat-transfer equipment taught me how mechanical, thermal, electrical,
                and manufacturing decisions trade off against each other under real client specifications.
              </p>
              <p>
                Robotics pulled me toward systems that move and decide. At SysIDEA Robotics Lab, IIT Gandhinagar, I designed
                trajectory planners and test benches for robotic grippers. At Arizona State University, my M.S. in Robotics
                and Autonomous Systems took that further: SLAM and Nav2 mobile manipulation, sparse-view 3D reconstruction,
                evolutionary robot learning with sim-to-real transfer, and LLM-driven physical manipulation.
              </p>
              <p>
                That combination — mechanical design and manufacturing judgment, plus perception, autonomy, and validation —
                is what I bring to robotics, mechatronics, automation, mechanical/manufacturing, and test/validation roles.
                I care about honest metrics: characterizing where a method works, where it does not, and proving it on hardware.
              </p>
            </div>
            <div className="mt-6 rounded-2xl border border-line bg-panel p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Recognition</p>
              <p className="mt-2 text-fog">ABU Robocon Asia-Pacific Robot Contest 2022 — national-level semifinalist, ring-tossing robot.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <SectionHeading kicker="Experience" title="Where I've worked" />
        <div className="relative mt-10 space-y-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line sm:before:left-[9px]">
          {experience.map((job) => (
            <Reveal key={job.role + job.org}>
              <article className="relative pl-10 sm:pl-12">
                <span className="absolute left-0 top-6 h-4 w-4 rounded-full border-2 border-accent bg-ink sm:h-5 sm:w-5" aria-hidden />
                <div className="rounded-2xl border border-line bg-panel p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold">{job.role} <span className="font-semibold text-accent">· {job.org}</span></h3>
                    <p className="font-mono text-sm text-fog">{job.dates}</p>
                  </div>
                  <p className="mt-1 text-sm text-fog">{job.place}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-fog">
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-20 border-y border-line bg-panel/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading kicker="Technical Skills" title="Tools of the trade"
            sub="Organized by engineering discipline — from CAD and fabrication through autonomy, perception, and validation." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <Reveal key={group.category} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-panel p-6 transition hover:border-accent/40">
                  <h3 className="font-bold text-white">{group.category}</h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-line bg-panel2 px-2.5 py-1 text-xs text-fog">{item}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL PROJECTS */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading kicker="Additional Projects" title="More builds" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {additional.map((p) => <Reveal key={p.slug} className="h-full"><ProjectCard project={p} /></Reveal>)}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="scroll-mt-20 border-y border-line bg-panel/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading kicker="Education" title="Academic foundation" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {education.map((ed) => (
              <Reveal key={ed.degree} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-panel p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold">{ed.degree}</h3>
                    <p className="font-mono text-sm text-fog">{ed.dates}</p>
                  </div>
                  <p className="mt-1 text-fog">{ed.school}</p>
                  <p className="mt-3 inline-block rounded-full border border-accent/35 bg-teal-400/10 px-3 py-1 font-mono text-sm text-teal-200">{ed.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="blueprint scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">Contact</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Let's build intelligent machines together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-fog">
              I'm open to full-time opportunities in robotics, mechatronics, automation, mechanical/manufacturing
              engineering, and test/validation. Based in {profile.location} — willing to relocate.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-teal-300">Email me</a>
              <CopyEmail />
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-line bg-panel px-5 py-3 font-semibold transition hover:border-accent/60">LinkedIn ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-lg border border-line bg-panel px-5 py-3 font-semibold transition hover:border-accent/60">GitHub ↗</a>
              <a href={profile.resume} download className="rounded-lg border border-line bg-panel px-5 py-3 font-semibold transition hover:border-accent/60">Resume ↓</a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

function MetricBars() {
  // 3DGS before/after comparison (6 views, Truck scene)
  const rows = [
    { label: 'PSNR (dB) — higher is better', before: 9.54, after: 11.57, max: 14 },
    { label: 'SSIM — higher is better', before: 0.147, after: 0.313, max: 0.4 },
    { label: 'LPIPS — lower is better', before: 0.678, after: 0.543, max: 0.8 },
  ]
  return (
    <div className="rounded-2xl border border-line bg-panel p-6">
      <h3 className="font-bold">6-view reconstruction: vanilla vs depth-lifted</h3>
      <div className="mt-5 space-y-5">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="text-sm text-fog">{r.label}</p>
            {([['Vanilla 3DGS', r.before, 'bg-slate-500'], ['Depth-lifted', r.after, 'bg-accent']] as const).map(([name, v, cls]) => (
              <div key={name} className="mt-2 flex items-center gap-3">
                <span className="w-28 shrink-0 text-xs text-fog">{name}</span>
                <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-panel2">
                  <motion.div className={`h-full rounded-full ${cls}`}
                    initial={{ width: 0 }} whileInView={{ width: `${(v / r.max) * 100}%` }}
                    viewport={{ once: true }} transition={{ duration: 0.9, ease: 'easeOut' }} />
                </div>
                <span className="w-14 shrink-0 text-right font-mono text-sm font-bold">{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-fog">Truck scene, Tanks and Temples. At 12 views the depth prior becomes counterproductive (15.56 → 12.65 dB) — see Results.</p>
    </div>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-36 text-center">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link to="/#projects" className="mt-4 inline-block font-semibold text-accent">← Back to projects</Link>
      </main>
    )
  }
  const others = projects.filter((p) => p.slug !== slug && p.featured).slice(0, 2)
  return (
    <main className="pt-16">
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-12">
        <Link to="/#projects" className="text-sm font-semibold text-accent">← All projects</Link>
        <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">{project.category}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-fog">{project.context}</p>
        <p className="mt-5 text-lg leading-relaxed text-fog">{project.summary}</p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-line">
          <ProjectVisual project={project} tall />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-line bg-panel p-5">
              <p className="font-mono text-2xl font-bold text-accent">{m.value}</p>
              <p className="mt-1 text-sm leading-snug text-fog">{m.label}</p>
            </div>
          ))}
        </div>

        {project.flow && (
          <div className="mt-8 rounded-2xl border border-line bg-panel p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">System Flow</h2>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {project.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-line bg-panel2 px-3 py-2 text-sm font-medium">{step}</span>
                  {i < project.flow!.length - 1 && <span className="text-accent" aria-hidden>→</span>}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm text-fog">{t}</span>
          ))}
        </div>

        {project.video && (
          <div className="mt-10 overflow-hidden rounded-3xl border border-line">
            <iframe src={project.video} title={`${project.title} demo video`} loading="lazy"
              className="aspect-video w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        )}

        <div className="mt-12 space-y-10">
          {project.sections.map((s) => (
            <Reveal key={s.heading}>
              <section>
                <h2 className="text-2xl font-bold tracking-tight">{s.heading}</h2>
                {s.body.map((para) => <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-fog">{para}</p>)}
              </section>
            </Reveal>
          ))}
        </div>

        {project.slug === 'geometry-guided-sparse-view-3dgs' && <div className="mt-10"><MetricBars /></div>}

        {project.gallery && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight">Visual Evidence</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((g) => (
                <figure key={g.src} className="overflow-hidden rounded-2xl border border-line bg-panel">
                  <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="p-4 text-sm leading-relaxed text-fog">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {project.links.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                className="rounded-lg bg-accent px-5 py-3 font-semibold text-ink transition hover:bg-teal-300">{l.label} ↗</a>
            ))}
          </div>
        )}

        <div className="mt-16 border-t border-line pt-10">
          <h2 className="text-xl font-bold">More case studies</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {others.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </article>
    </main>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-fog">
        <p>© {new Date().getFullYear()} Divyaraj Nakum · {profile.location}</p>
        <div className="flex gap-5">
          <a href={`mailto:${profile.email}`} className="transition hover:text-accent">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-accent">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-accent">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  )
}
