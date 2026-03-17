import { ProposalContent } from '@/types/proposal';
import { SectionLabel } from './ExecutiveSummary';
import { Check } from 'lucide-react';

export function ScopeSection({ content }: { content: ProposalContent }) {
  return (
    <section className="py-12">
      <SectionLabel>Scope of work</SectionLabel>
      <h3 className="mt-4 text-xl font-semibold text-zinc-900">What&apos;s included</h3>
      <ul className="mt-6 space-y-3">
        {content.scope_items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-zinc-100 flex items-center justify-center">
              <Check size={11} className="text-zinc-500" strokeWidth={2.5} />
            </span>
            <span className="text-zinc-700 text-sm leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
