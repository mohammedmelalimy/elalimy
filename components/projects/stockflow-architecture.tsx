import { Monitor, Layers3, Server, Database, ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { eyebrow, muted } from './project-ui';

const layers = [
  { name: 'Web client', detail: 'Next.js · TanStack Query', icon: Monitor },
  { name: 'BFF', detail: 'Next.js server layer', icon: Layers3 },
  { name: 'REST API', detail: 'Node.js · Express.js', icon: Server },
  { name: 'Data layer', detail: 'MongoDB', icon: Database },
] as const;

export default function StockflowArchitecture({ compact = false }: { compact?: boolean }) {
  return <figure className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#080F18] p-4 light:border-[#D8E5EC] light:bg-[#F1F7FA] sm:p-5">
    <figcaption className="flex flex-wrap items-center justify-between gap-2"><span className={eyebrow}>Authentication architecture</span><span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 light:text-emerald-700"><ShieldCheck size={14} aria-hidden="true"/> Deployed</span></figcaption>
    <div className={`mt-5 grid items-stretch gap-2 ${compact ? 'grid-cols-1' : 'lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]'}`}>
      {layers.map(({ name, detail, icon: Icon }, index) => <div key={name} className="contents">
        <div className="grid min-w-0 grid-cols-[auto_1fr] items-center gap-3 rounded-lg border border-[#06B6D4]/25 bg-[#0D1B27] px-3 py-3 light:border-[#BEDFE8] light:bg-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] light:text-[#087F99]"><Icon size={18} aria-hidden="true"/></span>
          <div className="min-w-0"><p className="text-sm font-semibold">{name}</p><p className={`mt-1 text-[11px] leading-4 ${muted}`}>{detail}</p></div>
        </div>
        {index < layers.length - 1 && <div className="flex items-center justify-center text-[#06B6D4]" aria-hidden="true"><ArrowDown size={15} className={compact ? '' : 'lg:hidden'}/>{!compact && <ArrowRight size={15} className="hidden lg:block"/>}</div>}
      </div>)}
    </div>
    <p className={`mt-4 border-t border-white/10 pt-3 text-xs leading-5 light:border-[#D5E4EC] ${muted}`}>Browser ⇄ server layer ⇄ API ⇄ database. Overview of the implemented authentication foundation, not the planned inventory modules.</p>
  </figure>;
}
