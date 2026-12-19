import type { Metadata } from 'next';
import EngineeringProjects from '@/components/projects/engineering-projects';
import { PageIntro, PrimaryAction, shell, muted } from '@/components/projects/project-ui';
import PortfolioReveal from '@/components/projects/portfolio-reveal';

export const metadata: Metadata = {
  title: 'Engineering Projects',
  description: 'Explore StockFlow, Courses Management Platform and Moshtari: full-stack and backend projects by Mohammed Elalimy.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <PortfolioReveal>
    <PageIntro label="Personal & training projects" title="Software engineering" accent="projects.">
      Explore what I have built outside client delivery, from a deployed authentication system to REST APIs and an e-commerce application.
    </PageIntro>
    <EngineeringProjects/>
    <section className="border-t border-white/[0.08] py-12 light:border-[#DCE5ED]">
      <div className={`flex flex-wrap items-center justify-between gap-5 ${shell}`}><div><h2 className="text-xl font-semibold">Looking for commercial work?</h2><p className={`mt-2 text-sm ${muted}`}>See the websites and storefronts I developed for clients.</p></div><PrimaryAction href="/work">Client work</PrimaryAction></div>
    </section>
  </PortfolioReveal>;
}
