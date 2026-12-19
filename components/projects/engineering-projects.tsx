import { Code2, ShoppingBag, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { engineeringProjects, stockflow } from '@/lib/portfolio';
import { ExternalAction, PrimaryAction, TextAction, Tags, shell, muted, panel, eyebrow } from './project-ui';
import StockflowArchitecture from './stockflow-architecture';
import PortfolioReveal from './portfolio-reveal';

function StockFlowCard() {
  return <article data-portfolio-reveal className={`grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10 ${panel}`}>
    <div>
      <div className="flex flex-wrap items-center gap-2.5"><span className={eyebrow}>Featured engineering project</span><span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 light:border-amber-500/30 light:text-amber-800">In development</span></div>
      <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.055em]">{stockflow.title}</h2>
      <p className="mt-1 text-sm font-medium text-slate-200 light:text-[#385268]">{stockflow.category}</p>
      <p className={`mt-3 max-w-xl text-sm leading-7 ${muted}`}>{stockflow.description}</p>
      <ul className="mt-4 space-y-2">{['Next.js BFF + Express REST API','JWT sessions, cookie-based authentication and refresh-token rotation','Authentication deployed; inventory functionality planned'].map((detail) => <li key={detail} className={`flex items-start gap-2.5 text-sm leading-6 ${muted}`}><CheckCircle2 size={16} className="mt-1 shrink-0 text-[#06B6D4]" aria-hidden="true"/>{detail}</li>)}</ul>
      <div className="mt-5"><Tags tags={stockflow.stack}/></div>
      <div className="mt-6 flex flex-wrap items-center gap-2.5"><PrimaryAction href={stockflow.caseStudy}>Case study</PrimaryAction><ExternalAction href={stockflow.liveUrl}>Live demo</ExternalAction><ExternalAction href={stockflow.github} kind="github">GitHub</ExternalAction></div>
    </div>
    <StockflowArchitecture compact/>
  </article>;
}

function OtherProjects() {
  return <div className="grid gap-4 md:grid-cols-2 sm:gap-5">
    {engineeringProjects.map((project) => {
      const Icon = project.id === 'courses' ? Code2 : ShoppingBag;
      return <article data-portfolio-reveal key={project.id} className={`group flex flex-col p-5 sm:p-6 transition-colors hover:border-[#06B6D4]/40 ${panel}`}>
        <div className="flex items-center justify-between gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl border border-[#06B6D4]/25 bg-[#06B6D4]/10 text-[#06B6D4] light:text-[#087F99]"><Icon aria-hidden="true" size={21}/></span><span className={eyebrow}>{project.category}</span></div>
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">{project.title}</h3>
        <p className={`mt-2 text-sm leading-6 ${muted}`}>{project.description}</p>
        <ul className={`mb-5 mt-4 space-y-2 text-sm ${muted}`}>{project.details.map(detail => <li key={detail} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" aria-hidden="true"/>{detail}</li>)}</ul>
        <div className="mt-auto"><Tags tags={project.stack}/><div className="mt-5 flex flex-wrap gap-2">{project.github && <ExternalAction href={project.github} kind="github">Source code</ExternalAction>}{project.liveUrl && <ExternalAction href={project.liveUrl}>Live demo</ExternalAction>}</div></div>
      </article>;
    })}
  </div>;
}

export default function EngineeringProjects({ home = false }: { home?: boolean }) {
  const content = <section id={home ? 'engineering-projects' : 'project-list'} aria-labelledby="engineering-projects-title" className={home ? 'border-t border-white/[0.08] py-16 light:border-[#DCE5ED] sm:py-20' : 'py-10 sm:py-14'}>
    <div className={shell}>
      {home ? <div data-portfolio-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className={eyebrow}>Personal &amp; training projects</p><h2 id="engineering-projects-title" className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-bold leading-tight tracking-[-0.05em]">Engineering <span className="text-[#06B6D4] light:text-[#087F99]">projects.</span></h2><p className={`mt-3 max-w-xl text-sm leading-6 ${muted}`}>Full-stack and backend work, with implementation details and source code where available.</p></div>
        <TextAction href="/projects">All engineering projects</TextAction>
      </div> : <h2 id="engineering-projects-title" className="sr-only">Project list</h2>}
      <div className="space-y-4 sm:space-y-5"><StockFlowCard/><OtherProjects/></div>
      {!home && <div className="mt-9 flex justify-end"><a className="inline-flex items-center gap-2 text-sm text-[#06B6D4] light:text-[#087F99]" href="https://github.com/mohammedmelalimy" target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight size={16}/></a></div>}
    </div>
  </section>;
  return home ? <PortfolioReveal>{content}</PortfolioReveal> : content;
}
