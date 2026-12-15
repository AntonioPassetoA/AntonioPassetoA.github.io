import { useEffect, useState } from 'react'

const GITHUB = 'https://github.com/AntonioPassetoA'
const LINKEDIN = 'https://www.linkedin.com/in/antonio-augusto-polizel-passeto'

const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#stack', label: 'Stack' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
]

const projects = [
  {
    name: 'drp_rural',
    tag: 'SaaS B2B',
    description:
      'Plataforma para Diagnóstico Rural Participativo. Multiempresa, 5 perfis de acesso (RBAC), upload de evidências com foto e GPS, trilha de auditoria e relatórios em PDF.',
    tech: ['Next.js 16', 'Prisma 7', 'NextAuth', 'Supabase', 'OpenAI'],
    url: 'https://github.com/AntonioPassetoA/drp_rural',
  },
  {
    name: 'devFull',
    tag: 'Portal interno',
    description:
      'Portal de solicitações internas para TI, RH, Compras e Financeiro. Arquitetura em camadas, testes de integração e ambiente com Docker.',
    tech: ['Express 5', 'React 19', 'Prisma', 'SQLite', 'Vitest', 'Docker'],
    url: 'https://github.com/AntonioPassetoA/devFull',
  },
  {
    name: 'contrato',
    tag: 'Assinatura digital',
    description:
      'Gera contratos a partir de um link enviado ao cliente, monta o PDF e envia para assinatura no Autentique, com webhook validado por HMAC.',
    tech: ['Express', 'TypeScript', 'Puppeteer', 'SQLite', 'React'],
    url: 'https://github.com/AntonioPassetoA/contrato',
  },
  {
    name: 'bem-estar-api',
    tag: 'Projeto em equipe · UTFPR',
    description:
      'API de monitoramento de saúde mental desenvolvida em equipe na UTFPR, com testes automatizados e documentação completa.',
    tech: ['Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Jest'],
    url: 'https://github.com/utfpr-cp-materias/bem-estar-api',
  },
  {
    name: 'markt399',
    tag: 'Em produção',
    description:
      'Painel de clientes em produção, com formulário público integrado ao Google Planilhas e segurança por Row Level Security.',
    tech: ['Next.js 15', 'Supabase', 'RLS', 'Google Sheets API'],
    url: 'https://github.com/AntonioPassetoA/markt399',
  },
  {
    name: 'site-leilao',
    tag: 'Agregador',
    description:
      'Reúne imóveis de leilão de 5 bancos por meio de scrapers, com atualizações em tempo real e SEO.',
    tech: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Socket.io', 'Docker'],
    url: 'https://github.com/AntonioPassetoA/site-leilao',
  },
]

const stack = [
  { group: 'Linguagens', items: ['TypeScript', 'JavaScript'] },
  { group: 'Front-end', items: ['React', 'Next.js', 'Tailwind'] },
  { group: 'Back-end', items: ['Node.js', 'Express', 'Prisma'] },
  { group: 'Dados', items: ['PostgreSQL', 'Supabase'] },
  { group: 'IA & Automação', items: ['OpenAI', 'Agentes de IA', 'RPA', 'Integração de APIs'] },
  { group: 'Infra & Deploy', items: ['Docker', 'Nginx', 'PM2', 'Vercel'] },
]

const experience = [
  {
    company: 'Master Results',
    role: 'Desenvolvedor Full Stack · IA & Automação',
    period: 'dez/2025 – out/2026',
    text: 'Aplicações web com React, Next.js, Node.js e TypeScript; APIs REST com PostgreSQL e MySQL; IA para otimização de processos e geração de insights.',
  },
  {
    company: 'Master Results',
    role: 'Gerente de Automação',
    period: 'out/2025 – out/2026',
    text: 'Liderança de iniciativas de inovação com IA, RPA e integrações de APIs para reduzir custos operacionais.',
  },
  {
    company: 'Master Results',
    role: 'Automation Developer',
    period: 'ago/2025 – out/2026',
    text: 'Agentes de IA para automação de atendimento e integração de plataformas via APIs.',
  },
  {
    company: 'Detran/PR',
    role: 'Data Analyst',
    period: 'ago/2025',
    text: 'Tratamento de dados administrativos e relatórios para tomada de decisão.',
  },
  {
    company: 'Bitech Tecnologia',
    role: 'Analista de Sistemas',
    period: 'jan/2024 – ago/2025',
    text: 'Análise e desenvolvimento de sistemas e melhoria de processos internos.',
  },
]

function GitHubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clipRule="evenodd" />
    </svg>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function SectionTitle({ kicker, title }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-accent">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'border-b border-white/5 bg-ink/80 backdrop-blur-md' : ''
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#topo" className="font-mono text-lg font-semibold text-white">
          <span className="text-gradient">&lt;AP /&gt;</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-colors hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="rounded-md p-2 text-slate-300 hover:text-white md:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <ul className="space-y-1 px-5 pb-4 md:hidden">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Paraná, Brasil · Análise e Desenvolvimento de Sistemas na UTFPR
        </p>
        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          Antonio Passeto
        </h1>
        <p className="mt-4 text-2xl font-semibold sm:text-3xl">
          <span className="text-gradient">Desenvolvedor Full Stack</span>
          <span className="text-slate-400"> · IA & Automação</span>
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Crio soluções de ponta a ponta, de sistemas com React e Node.js à aplicação de IA para
          automatizar processos. Mais de 12 projetos reais entregues, com foco em software escalável
          e resultado para o negócio.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-3 font-semibold text-ink shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
          >
            Ver projetos
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/5"
          >
            <GitHubIcon /> GitHub
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/5"
          >
            <LinkedInIcon /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  const highlights = [
    { value: '12+', label: 'projetos reais entregues' },
    { value: 'Full Stack', label: 'do banco de dados à interface' },
    { value: 'IA', label: 'OpenAI, agentes e RPA aplicados a negócios' },
  ]
  return (
    <section id="sobre" className="py-24">
      <div className="reveal mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SectionTitle kicker="01. sobre" title="Sobre mim" />
          <div className="space-y-4 text-lg leading-relaxed text-slate-400">
            <p>
              Sou desenvolvedor Full Stack e trabalho com <span className="text-slate-200">TypeScript, Node.js, React e Next.js</span>,
              construindo desde APIs REST e modelagem de dados até interfaces responsivas.
            </p>
            <p>
              Na <span className="text-slate-200">Master Results</span>, liderei iniciativas de IA e automação com OpenAI,
              agentes de IA e RPA para transformar fluxos de trabalho e reduzir custos operacionais. Hoje busco uma nova oportunidade como Desenvolvedor Full Stack / IA e Automação.
            </p>
            <p>
              Sou formado em Análise e Desenvolvimento de Sistemas pela <span className="text-slate-200">UTFPR</span>, onde
              também desenvolvi projetos em equipe com testes e documentação.
            </p>
          </div>
        </div>
        <div className="grid gap-4 self-end lg:col-span-2">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-xl border border-white/10 bg-panel/60 p-5">
              <p className="text-2xl font-bold text-gradient">{h.value}</p>
              <p className="mt-1 text-sm text-slate-400">{h.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="py-24">
      <div className="reveal mx-auto max-w-6xl px-5">
        <SectionTitle kicker="02. stack" title="Tecnologias que uso" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((s) => (
            <div key={s.group} className="rounded-xl border border-white/10 bg-panel/60 p-6 transition hover:border-cyan-400/40">
              <h3 className="font-mono text-sm text-accent">{s.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span key={i} className="rounded-md bg-white/5 px-3 py-1.5 text-sm text-slate-200 ring-1 ring-white/10">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projetos" className="py-24">
      <div className="reveal mx-auto max-w-6xl px-5">
        <SectionTitle kicker="03. projetos" title="Projetos em destaque" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-violet-400/10 px-2.5 py-1 text-xs font-medium text-violet-300 ring-1 ring-violet-400/20">
                  {p.tag}
                </span>
                <span className="text-slate-500 transition group-hover:text-accent">
                  <ArrowIcon />
                </span>
              </div>
              <h3 className="mt-5 font-mono text-xl font-semibold text-white">{p.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="font-mono text-xs text-cyan-300/90">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-300 group-hover:text-white">
                <GitHubIcon className="h-4 w-4" /> Ver no GitHub
              </span>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={`${GITHUB}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            Ver todos os repositórios <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experiencia" className="py-24">
      <div className="reveal mx-auto max-w-6xl px-5">
        <SectionTitle kicker="04. experiência" title="Experiência" />
        <ol className="relative ml-2 border-l border-white/10">
          {experience.map((e) => (
            <li key={e.role + e.period} className="mb-10 ml-6 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink bg-gradient-to-r from-cyan-400 to-violet-400" />
              <p className="font-mono text-xs text-slate-500">{e.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {e.role} <span className="text-accent">@ {e.company}</span>
              </h3>
              <p className="mt-2 max-w-3xl text-slate-400">{e.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-xl border border-white/10 bg-panel/60 p-6">
          <p className="font-mono text-xs text-slate-500">ago/2023 – ago/2026</p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            Análise e Desenvolvimento de Sistemas <span className="text-accent">@ UTFPR</span>
          </h3>
          <p className="mt-2 text-slate-400">Idiomas: português (nativo), inglês (profissional) e espanhol (básico).</p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contato" className="py-24">
      <div className="reveal mx-auto max-w-3xl px-5 text-center">
        <p className="font-mono text-sm text-accent">05. contato</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Vamos conversar?</h2>
        <p className="mt-4 text-lg text-slate-400">
          Estou aberto a oportunidades, freelas e parcerias. O jeito mais rápido de falar comigo é pelo LinkedIn.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-400 px-6 py-3 font-semibold text-ink transition hover:opacity-90"
          >
            <LinkedInIcon /> LinkedIn
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
          >
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Antonio Passeto · Feito com React, Vite e Tailwind
      </footer>
    </>
  )
}
