import Link from 'next/link';
import { ProposalRow } from '@/types/proposal';
import { StatusBadge } from './StatusBadge';
import { ArrowUpRight } from 'lucide-react';

function formatCurrency(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(iso));
}

export function ProposalCard({ proposal }: { proposal: ProposalRow }) {
  return (
    <div className="group flex items-center justify-between py-4 border-b border-zinc-100 last:border-0">
      <div className="flex flex-col gap-0.5 min-w-0">
        <div className="flex items-center gap-2.5">
          <span className="font-medium text-zinc-900 truncate">{proposal.title}</span>
          <StatusBadge status={proposal.status} />
        </div>
        <span className="text-sm text-zinc-400">{proposal.client_name} · {formatDate(proposal.created_at)}</span>
      </div>
      <div className="flex items-center gap-6 ml-6 shrink-0">
        <span className="text-sm font-medium text-zinc-700">{formatCurrency(proposal.total_amount_cents)}</span>
        <Link
          href={`/p/${proposal.slug}`}
          target="_blank"
          className="flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-900 transition-colors opacity-0 group-hover:opacity-100"
        >
          Open <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
