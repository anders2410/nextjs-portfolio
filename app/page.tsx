import Image from 'next/image'
import {
  siClaude, siCypress, siDocker, siGithubactions, siGooglecloud, siNextdotjs, siOpenjdk,
  siPostgresql, siPrisma, siPython, siReact, siTypescript, siVite, siVitest, siVuedotjs,
} from 'simple-icons'
import { FlipWords } from '@/components/flip-words'
import { Spotlight } from '@/components/spotlight'
import { Timeline, type TimelineItem } from '@/components/timeline'

const links = [
  { label: 'GitHub', href: 'https://github.com/anders2410' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anders-holt-knudsen-0924b9175/' },
  { label: 'Email', href: 'mailto:andhk11@gmail.com' },
]

const icons: Record<string, string> = {
  TypeScript: siTypescript.path,
  React: siReact.path,
  'Vue.js': siVuedotjs.path,
  'Next.js': siNextdotjs.path,
  Vite: siVite.path,
  Prisma: siPrisma.path,
  Vitest: siVitest.path,
  Python: siPython.path,
  PostgreSQL: siPostgresql.path,
  Java: siOpenjdk.path,
  Docker: siDocker.path,
  'GitHub Actions': siGithubactions.path,
  'Google Cloud': siGooglecloud.path,
  Cypress: siCypress.path,
  'Claude Code': siClaude.path,
}

const useNow = ['TypeScript', 'Vite', 'Nitro', 'Prisma', 'PostgreSQL', 'Python', 'Docker', 'GitHub Actions', 'Google Cloud', 'Claude Code', 'Orca']
const haveUsed = ['React', 'Vue.js', 'Next.js', 'Java', 'Cypress', 'Vitest']

const ai = [
  {
    name: 'Haki',
    text: 'I work on our AI agent, which knows Hakio, performs actions, and helps customers get even more value out of the platform.',
  },
  {
    name: 'In the team',
    text: 'I test new tools and patterns early and bring in the ones that hold up. I drove our adoption of Orca, a workspace for running several coding agents in parallel.',
  },
  {
    name: 'With colleagues',
    text: 'I help others build the same skills.',
  },
]

const caseStudies = [
  {
    name: 'Haki: an AI agent that knows Hakio',
    parts: [
      {
        label: 'The idea',
        text: 'Fashion brands use Hakio to plan budgets, demand and buying in one place, so they buy less and sell more. Haki is the platform’s AI agent, there to help customers get even more value out of it.',
      },
      {
        label: 'What it does',
        text: 'Haki knows Hakio. A customer can pick a prompt, such as monthly revenue, and Haki draws the number, chart or table. It can also perform actions, not only answer questions.',
      },
      {
        label: 'My part',
        text: 'I work on the architecture that lets Haki scale and fit in with the rest of the platform.',
      },
    ],
  },
  {
    name: 'One data pipeline for many fashion brands',
    parts: [
      {
        label: 'Problem',
        text: 'Hakio reads from the systems brands already run, such as ERP, warehouse and e-commerce. All of that data has to land in PostgreSQL in a form the platform can rely on.',
      },
      { label: 'My part', text: 'I am the main engineer on the pipeline.' },
    ],
  },
]

const experience: TimelineItem[] = [
  {
    role: 'Principal Engineer',
    org: 'Hakio',
    period: 'Sep 2026 – present',
    text: 'I grew into this role from software engineer and team lead, while Hakio went from 12 to 35 people. My role spans backend, software architecture, DevOps and scaling on Google Cloud. I also work on the Haki AI agent, own the data pipeline that brings customer data into PostgreSQL, and lead the expansion of AI across the company.',
  },
  {
    role: 'Team Lead',
    org: 'Hakio',
    period: 'Dec 2025 – Sep 2026',
    text: 'Team and technical leadership.',
  },
  {
    role: 'Software Engineer',
    org: 'Hakio',
    period: 'Oct 2023 – Dec 2025',
    text: 'Built and maintained the web app fashion brands use to plan budgets, demand and buying. Full stack, plus DevOps on Docker, GitHub Actions and Google Cloud.',
  },
  {
    role: 'Frontend Developer',
    org: 'Raptor Services',
    period: 'Aug 2022 – Oct 2023',
    text: 'Built frontend solutions in TypeScript and Vue.js for personalized customer experiences.',
  },
  {
    role: 'Full-stack Developer',
    org: 'Styrelsen for It og Læring',
    period: 'Sep 2020 – Aug 2022',
    text: 'Worked mostly on frontend in an agile team using React, TypeScript, Cypress, Java and PostgreSQL.',
  },
]

const years = Math.floor((Date.now() - new Date('2020-09-01').getTime()) / 3.156e10)

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="reveal border-t border-line py-20">
    <h2 className="mb-10 font-mono text-sm text-accent">{title}</h2>
    {children}
  </section>
)

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted">
    {items.map((c) => (
      <li key={c} className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1">
        {icons[c] && (
          <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-current opacity-70">
            <path d={icons[c]} />
          </svg>
        )}
        {c}
      </li>
    ))}
  </ul>
)

export default function Home() {
  return (
    <>
      <div className="relative">
        <Spotlight />
        <header className="relative mx-auto flex min-h-[85vh] max-w-5xl flex-col-reverse items-start justify-center gap-10 px-6 py-24 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-4 font-mono text-accent">$ whoami</p>
            <h1 className="text-6xl font-bold leading-[0.95] tracking-tight sm:text-8xl">
              <span className="gradient-text">Anders</span>
              <br />
              Holt Knudsen
            </h1>
            <p className="mt-6 max-w-xl text-xl">
              Principal Engineer in Aarhus, at{' '}
              <a href="https://hakio.com" className="underline underline-offset-4 hover:text-accent">
                Hakio
              </a>
              , the planning platform built for fashion brands.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              I joined Hakio as a software engineer when it was a 12-person startup. Today we are 35,
              and I have grown into a leading technical role. I have done many things along the way:
              heavy backend work, software architecture, DevOps, scaling on Google Cloud, the web app
              fashion brands plan with, and leading the team. Right now a big part of my work is AI,
              both our agent Haki and helping colleagues get real use out of the tools.
            </p>
            <p className="mt-4 text-xl text-muted">
              Building with <FlipWords words={useNow} />
            </p>
            <nav className="mt-10 flex flex-wrap gap-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="rounded-full border border-line bg-card/60 px-5 py-2 backdrop-blur transition-colors hover:border-accent hover:text-accent"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <Image
            src="/img/profile-picture-1.png"
            alt="Anders Holt Knudsen"
            width={224}
            height={224}
            priority
            className="size-40 rounded-3xl object-cover ring-1 ring-line sm:size-56 sm:rotate-3"
          />
        </header>
      </div>

      <main className="mx-auto max-w-5xl px-6">
        <Section id="ai" title="01 / ai">
          <p className="mb-10 max-w-prose text-lg leading-relaxed text-muted">
            I lead the expansion of AI at Hakio, from the agent we build to the way we work.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {ai.map((a) => (
              <div key={a.name} className="rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent">
                <h3 className="mb-2 text-xl font-semibold">{a.name}</h3>
                <p className="text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="case-studies" title="02 / case studies">
          <p className="mb-10 max-w-prose text-lg leading-relaxed text-muted">
            These are two examples from a broader role at Hakio, which also covers backend, software
            architecture, DevOps, cloud scaling, the customer web app and team leadership.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {caseStudies.map((c) => (
              <article key={c.name} className="rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent">
                <h3 className="mb-6 text-2xl font-semibold">{c.name}</h3>
                <dl className="space-y-4">
                  {c.parts.map((p) => (
                    <div key={p.label}>
                      <dt className="mb-1 font-mono text-sm text-accent">{p.label}</dt>
                      <dd className="text-muted">{p.text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="03 / experience">
          <Timeline items={experience} />
        </Section>

        <Section id="technologies" title="04 / technologies">
          <p className="mb-10 max-w-prose text-lg leading-relaxed text-muted">
            I started in frontend. Today my work leans heavily on backend, architecture and cloud.
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-xl font-semibold">Use now</h3>
              <Chips items={useNow} />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold">Have used</h3>
              <Chips items={haveUsed} />
            </div>
          </div>
        </Section>

        <Section id="about" title="05 / about">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
            <div className="max-w-prose">
              <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                <span className="gradient-text">{years} years</span> of building software, and still
                learning.
              </p>
              <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted">
                <p>
                  It started with Information Technologies in high school and became a Bachelor in
                  Computer Science in 2020. What keeps me hooked is the learning. Right now that
                  means AI: how to integrate it deeply into existing workflows, and how to make
                  success with it repeatable for a whole team.
                </p>
                <p>
                  Away from the keyboard I travel, and diving has taken me around South-East Asia.
                  My favourite trip was Iran. It taught me about other cultures and religions and
                  gave me a new perspective on the world. At home it is floorball with Team Århus
                  Floorball, plus disc golf, padel and spikeball.
                </p>
              </div>
            </div>
            <Image
              src="/img/anders_desert_view.jpg"
              alt="Anders in the desert"
              width={429}
              height={885}
              className="h-auto w-64 shrink-0 rounded-xl object-cover"
            />
          </div>
        </Section>

        <Section id="contact" title="06 / contact">
          <p className="max-w-prose text-lg leading-relaxed text-muted">
            Have an AI or data project you want help with, or just want to compare notes? Write to me.
          </p>
          <a href="mailto:andhk11@gmail.com" className="mt-6 inline-block text-2xl font-semibold hover:text-accent">
            andhk11@gmail.com
          </a>
        </Section>
      </main>
    </>
  )
}
