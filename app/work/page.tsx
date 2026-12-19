import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { clientProjects, additionalClients } from '@/lib/portfolio';
import { PageIntro, PrimaryAction, ExternalAction, Tags, shell, eyebrow, muted, panel } from '@/components/projects/project-ui';
import PortfolioReveal from '@/components/projects/portfolio-reveal';

export const metadata: Metadata = {
  title: 'Client Work',
  description: 'Selected commercial websites and e-commerce development projects, including SapiHive, A Plus, Dermalyze and Decovia Maison.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return <PortfolioReveal>
    <PageIntro label="Commercial projects" title="Client work." accent="Built for real businesses.">
      Projects delivered through my professional web development work, including Next.js sites and custom Shopify storefronts.
    </PageIntro>
    <div className={`py-10 sm:py-14 ${shell}`}>
      <div className="grid gap-5 md:grid-cols-2">
        {clientProjects.map(project => <article id={project.id} key={project.id} data-portfolio-reveal className={`group flex scroll-mt-28 flex-col overflow-hidden transition-colors hover:border-[#06B6D4]/40 ${panel}`}>
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#101C2A] light:border-[#DFE8EF]">
            <Image src={project.screenshot} alt={`${project.title} website screenshot`} fill sizes="(min-width: 1280px) 580px, (min-width: 768px) 48vw, 100vw" className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"/>
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className={eyebrow}>{project.category}</p><h2 className="mt-2 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.045em]">{project.title}</h2>
            <p className={`mt-2 text-sm leading-6 ${muted}`}>{project.description}</p>
            <h3 className="mb-2 mt-5 text-xs font-semibold">My contribution</h3>
            <ul className={`mb-5 space-y-2 text-sm leading-6 ${muted}`}>{project.contributions.map(item => <li key={item} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]"/>{item}</li>)}</ul>
            <div className="mt-auto"><Tags tags={project.stack}/><div className="mt-5"><ExternalAction href={project.liveUrl}>Visit website</ExternalAction></div></div>
          </div>
        </article>)}
      </div>
      <section className="mt-12" aria-labelledby="more-work">
        <h2 id="more-work" data-portfolio-reveal className="mb-5 text-2xl font-bold tracking-tight">More client websites</h2>
        <div className="grid gap-3 sm:grid-cols-3">{additionalClients.map(client => <a data-portfolio-reveal className={`group flex min-h-20 items-center justify-between gap-2 px-5 text-sm font-semibold transition-colors hover:border-[#06B6D4]/40 ${panel}`} href={client.liveUrl} target="_blank" rel="noopener noreferrer" key={client.title}>{client.title}<ArrowUpRight className="text-[#06B6D4] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={18} aria-hidden="true"/></a>)}</div>
      </section>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 light:border-[#DCE5ED]"><div><h2 className="text-xl font-semibold">Beyond client delivery</h2><p className={`mt-2 text-sm ${muted}`}>Explore my independent engineering projects.</p></div><PrimaryAction href="/projects">Engineering projects</PrimaryAction></div>
    </div>
  </PortfolioReveal>;
}
