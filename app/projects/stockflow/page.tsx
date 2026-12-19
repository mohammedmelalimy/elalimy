import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, CircleDashed, ShieldCheck, RefreshCw, LockKeyhole } from 'lucide-react';
import { stockflow } from '@/lib/portfolio';
import { PageIntro, Tags, ExternalAction, shell, eyebrow, muted, panel, TextAction } from '@/components/projects/project-ui';
import StockflowArchitecture from '@/components/projects/stockflow-architecture';
import PortfolioReveal from '@/components/projects/portfolio-reveal';

export const metadata: Metadata = {
  title: 'StockFlow — Engineering Case Study',
  description: 'A technical overview of StockFlow’s deployed authentication and session management foundation, architecture and development roadmap.',
  alternates: { canonical: '/projects/stockflow' },
};

const decisions = [
  { icon: LockKeyhole, title: 'Server-oriented authentication', text: 'A Next.js Backend-for-Frontend works with the Express REST API to manage authenticated sessions using HttpOnly cookies.' },
  { icon: RefreshCw, title: 'Token lifecycle', text: 'JWT sessions use proactive and reactive refresh, refresh-token rotation, reuse detection and idempotent concurrent refresh handling.' },
  { icon: ShieldCheck, title: 'Session control', text: 'Protected routes, logout, session revocation, OTP-based password recovery and password changes are implemented.' },
] as const;

export default function StockFlowPage() {
  return <PortfolioReveal>
    <div className={`pt-7 ${shell}`}><Link href="/projects" className={`inline-flex items-center gap-2 text-sm transition-colors hover:text-[#06B6D4] ${muted}`}><ArrowLeft size={16} aria-hidden="true"/> Engineering projects</Link></div>
    <PageIntro label="Technical case study" title="StockFlow" accent="— authentication first.">
      An inventory management SaaS in development. The current deployed milestone is authentication and session management; inventory workflows are not yet implemented.
    </PageIntro>
    <div className={`space-y-10 py-10 sm:space-y-14 sm:py-14 ${shell}`}>
      <section data-portfolio-reveal className={`grid gap-5 p-5 sm:p-7 lg:grid-cols-[1fr_0.45fr] ${panel}`}>
        <div>
          <p className={eyebrow}>Project overview</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Build the access foundation before the inventory system.</h2>
          <p className={`mt-3 text-sm leading-7 ${muted}`}>The project is structured as a Next.js frontend and BFF backed by an Express REST API and MongoDB. Its current scope covers company registration, authentication and session management, with the business modules planned for a later phase.</p>
          <div className="mt-5"><Tags tags={stockflow.stack}/></div>
          <div className="mt-5 flex flex-wrap gap-2.5"><ExternalAction href={stockflow.liveUrl}>Authentication demo</ExternalAction><ExternalAction href={stockflow.github} kind="github">Source code</ExternalAction></div>
        </div>
        <dl className="rounded-xl border border-white/[0.09] bg-white/[0.025] p-4 text-sm light:border-[#DBE6ED] light:bg-[#F3F7FA]">
          <dt className={eyebrow}>Project type</dt><dd className="mb-4 mt-1 font-medium">Personal software project</dd>
          <dt className={eyebrow}>Deployment</dt><dd className="mb-4 mt-1 font-medium">Vercel &amp; Render</dd>
          <dt className={eyebrow}>Current status</dt><dd className="mt-1 font-medium text-emerald-400 light:text-emerald-700">Authentication deployed</dd><dd className={`mt-1 text-xs ${muted}`}>Inventory SaaS in development</dd>
        </dl>
      </section>
      <section aria-labelledby="architecture-title" data-portfolio-reveal>
        <h2 id="architecture-title" className="mb-5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.045em]">System architecture</h2>
        <StockflowArchitecture/>
      </section>
      <section aria-labelledby="decisions-title">
        <h2 id="decisions-title" data-portfolio-reveal className="mb-5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.045em]">Authentication design</h2>
        <div className="grid gap-4 lg:grid-cols-3">{decisions.map(({icon: Icon,title,text}) => <article data-portfolio-reveal className={`p-5 sm:p-6 ${panel}`} key={title}><Icon className="text-[#06B6D4] light:text-[#087F99]" size={24} aria-hidden="true"/><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className={`mt-2 text-sm leading-7 ${muted}`}>{text}</p></article>)}</div>
      </section>
      <section aria-labelledby="scope-title">
        <h2 id="scope-title" data-portfolio-reveal className="mb-5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.045em]">Implemented vs. planned</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article data-portfolio-reveal className={`p-5 sm:p-6 ${panel}`}><h3 className="flex items-center gap-2 text-lg font-semibold"><CheckCircle2 className="text-emerald-400 light:text-emerald-700" size={20} aria-hidden="true"/>Implemented</h3><ul className="mt-4 space-y-3">{stockflow.implemented.map(detail => <li key={detail} className={`flex gap-2.5 text-sm leading-6 ${muted}`}><CheckCircle2 size={15} className="mt-1 shrink-0 text-emerald-400 light:text-emerald-700" aria-hidden="true"/>{detail}</li>)}</ul></article>
          <article data-portfolio-reveal className={`p-5 sm:p-6 ${panel}`}><h3 className="flex items-center gap-2 text-lg font-semibold"><CircleDashed className="text-amber-400 light:text-amber-700" size={20} aria-hidden="true"/>Planned next</h3><ul className="mt-4 space-y-3">{stockflow.planned.map(detail => <li key={detail} className={`flex gap-2.5 text-sm leading-6 ${muted}`}><CircleDashed size={15} className="mt-1 shrink-0 text-amber-400 light:text-amber-700" aria-hidden="true"/>{detail}</li>)}</ul><p className={`mt-5 border-t border-white/10 pt-4 text-xs leading-5 light:border-[#DCE5ED] ${muted}`}>These features are not part of the current live demo.</p></article>
        </div>
      </section>
      <div className="border-t border-white/10 pt-6 light:border-[#DCE5ED]"><TextAction href="/projects">Explore more engineering projects</TextAction></div>
    </div>
  </PortfolioReveal>;
}
