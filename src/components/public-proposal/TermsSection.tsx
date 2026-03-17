import { ProposalContent } from '@/types/proposal';
import { SectionLabel } from './ExecutiveSummary';

export function TermsSection({ content }: { content: ProposalContent }) {
  const paragraphs = content.terms.split('\n').filter(p => p.trim());
  return (
    <section className="py-12">
      <SectionLabel>Terms</SectionLabel>
      <h3 className="mt-4 text-xl font-semibold text-zinc-900">Agreement terms</h3>
      <div className="mt-6 space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm text-zinc-500 leading-relaxed">{p}</p>
        ))}
      </div>
    </section>
  );
}
