import Link from 'next/link';
import { ArrowUpRight, ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { ReactNode } from 'react';

export const shell = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10';
export const muted = 'text-slate-400 light:text-[#526679]';
export const panel = 'min-w-0 rounded-2xl border border-white/[0.09] bg-[#0B121C] light:border-[#DCE5ED] light:bg-white';
export const eyebrow = 'font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#06B6D4] light:text-[#087F99]';

export function Tags({ tags }: { tags: readonly string[] }) {
  return <div className="flex flex-wrap gap-1.5">{tags.map((tag) => <span key={tag} className="rounded-md border border-white/10 bg-white/[0.025] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 light:border-[#D8E4EB] light:bg-[#F3F7FA] light:text-[#385268]">{tag}</span>)}</div>;
}

export function ExternalAction({ href, children, kind = 'live' }: { href: string; children: ReactNode; kind?: 'live' | 'github' }) {
  const Icon = kind === 'github' ? FaGithub : ExternalLink;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#06B6D4]/70 hover:text-[#06B6D4] light:border-[#C9DCE5] light:text-[#385268] light:hover:text-[#087F99]"><Icon size={15} aria-hidden="true" />{children}</a>;
}

export function PrimaryAction({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-4 py-2.5 text-sm font-semibold text-[#061018] transition-colors hover:bg-[#22D3EE]">{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>;
}

export function TextAction({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex w-fit items-center gap-2 border-b border-[#06B6D4]/35 pb-1 text-sm font-medium text-[#06B6D4] transition-colors hover:border-[#06B6D4] light:text-[#087F99]">{children}<ArrowRight size={16} aria-hidden="true" /></Link>;
}

export function PageIntro({ label, title, accent, children }: { label: string; title: string; accent: string; children: ReactNode }) {
  return <section className="relative isolate overflow-hidden border-b border-white/[0.08] pb-12 pt-14 light:border-[#DCE5ED] sm:pb-16 sm:pt-20">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-70" style={{ backgroundImage:'linear-gradient(rgba(6,182,212,.04) 1px, transparent 1px),linear-gradient(90deg,rgba(6,182,212,.04) 1px, transparent 1px)',backgroundSize:'64px 64px',maskImage:'linear-gradient(black,transparent)' }}/>
    <div className={shell}>
      <p data-portfolio-reveal className={eyebrow}>{label}</p>
      <h1 data-portfolio-reveal className="mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5.25rem)] font-bold leading-[1.04] tracking-[-0.055em]">{title} <span className="text-[#06B6D4] light:text-[#087F99]">{accent}</span></h1>
      <div data-portfolio-reveal className={`mt-5 max-w-2xl text-[15px] leading-7 sm:text-base ${muted}`}>{children}</div>
    </div>
  </section>;
}
