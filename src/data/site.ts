import {
  siClaude, siCypress, siDocker, siGithubactions, siGooglecloud, siNextdotjs, siOpenjdk,
  siPostgresql, siPrisma, siPython, siReact, siTypescript, siVite, siVitest, siVuedotjs,
} from 'simple-icons'

export type TimelineItem = { role: string; org: string; period: string; text: string }

export const links = [
  { label: 'GitHub', href: 'https://github.com/anders2410' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anders-holt-knudsen-0924b9175/' },
  { label: 'Email', href: 'mailto:andhk11@gmail.com' },
]

export const icons: Record<string, string> = {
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

export const useNow = ['TypeScript', 'Vite', 'Nitro', 'Prisma', 'PostgreSQL', 'Python', 'Docker', 'GitHub Actions', 'Google Cloud', 'Claude Code', 'Orca']
export const haveUsed = ['React', 'Vue.js', 'Next.js', 'Java', 'Cypress', 'Vitest']

export const ai = [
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

export const caseStudies = [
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

export const experience: TimelineItem[] = [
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
