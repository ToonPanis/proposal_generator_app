import { ProposalRow } from '@/types/proposal';
import { SectionLabel } from './ExecutiveSummary';

function formatCurrency(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(cents / 100);
}

export function InvestmentSection({ proposal }: { proposal: ProposalRow }) {
  return (
    <section className="py-12">
      <SectionLabel>Investment</SectionLabel>
      <h3 className="mt-4 text-xl font-semibold text-zinc-900">Project pricing</h3>
      <div className="mt-6 border border-zinc-100 rounded-2xl overflow-hidden">
        {proposal.content.line_items.map((item, i) => (
          <div key={i} className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 last:border-0">
            <span className="text-sm text-zinc-700">{item.label}</span>
            <span className="text-sm font-medium text-zinc-900">{formatCurrency(item.amount_cents)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between px-5 py-4 bg-zinc-950">
          <span className="text-sm font-semibold text-white">Total</span>
          <span className="text-base font-semibold text-white">{formatCurrency(proposal.total_amount_cents)}</span>
        </div>
      </div>
      <p className="text-xs text-zinc-400 mt-3">50% due upon signing. Remaining 50% due upon project completion.</p>
    </section>
  );
}
