import { ProposalContent } from '@/types/proposal';
import { SectionLabel } from './ExecutiveSummary';

export function TimelineSection({ content }: { content: ProposalContent }) {
  return (
    <section className="py-12">
      <SectionLabel>Timeline</SectionLabel>
      <h3 className="mt-4 text-xl font-semibold text-zinc-900">Project phases</h3>
      <div className="mt-6 space-y-0">
        {content.timeline_phases.map((phase, i) => (
          <div key={i} className="flex gap-5 pb-8 last:pb-0">
            {/* Line connector */}
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-zinc-900 mt-1.5 shrink-0" />
              {i < content.timeline_phases.length - 1 && (
                <div className="w-px flex-1 bg-zinc-200 mt-2" />
              )}
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-baseline gap-3">
                <span className="font-medium text-zinc-900 text-sm">{phase.phase}</span>
                <span className="text-xs text-zinc-400 font-medium">{phase.duration}</span>
              </div>
              <p className="text-sm text-zinc-500 mt-1 leading-relaxed">{phase.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
