import { ProposalRow } from '@/types/proposal';

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(iso));
}

export function CoverSection({ proposal }: { proposal: ProposalRow }) {
  return (
    <div className="relative bg-zinc-950 text-white overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="relative max-w-3xl mx-auto px-8 md:px-16 py-20 md:py-28">
        <div className="flex items-center gap-2 mb-16">
          <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 3h10M1 6h10M1 9h5" stroke="black" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-white tracking-wide">Proposal</span>
        </div>

        <div className="space-y-3">
          <p className="text-zinc-400 text-sm font-medium tracking-wider uppercase">Prepared for</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">{proposal.client_name}</h1>
          <h2 className="text-xl md:text-2xl text-zinc-300 font-light mt-2">{proposal.title}</h2>
        </div>

        <div className="mt-14 pt-8 border-t border-zinc-800 flex items-center justify-between">
          <div className="text-sm text-zinc-500">{formatDate(proposal.created_at)}</div>
          <div className="text-sm text-zinc-500">{proposal.client_email}</div>
        </div>
      </div>
    </div>
  );
}
