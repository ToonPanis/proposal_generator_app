import { ProposalContent } from '@/types/proposal';

export function ExecutiveSummary({ content }: { content: ProposalContent }) {
  const paragraphs = content.executive_summary.split('\n').filter(p => p.trim());

  return (
    <section className="py-12">
      <SectionLabel>Overview</SectionLabel>
      <div className="mt-6 space-y-5">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-zinc-700 text-base leading-relaxed">{p}</p>
        ))}
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400">{children}</p>
  );
}
