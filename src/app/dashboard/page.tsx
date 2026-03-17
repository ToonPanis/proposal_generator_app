import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
import { ProposalCard } from '@/components/dashboard/ProposalCard';
import { ProposalRow } from '@/types/proposal';
import { Plus } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: proposals } = await supabase
    .from('proposals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  const counts = {
    total: proposals?.length ?? 0,
    paid: proposals?.filter(p => p.status === 'paid').length ?? 0,
    sent: proposals?.filter(p => p.status === 'sent').length ?? 0,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-900 rounded-md flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 3h10M1 6h10M1 9h5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-semibold text-sm text-zinc-900">Proposals</span>
          </div>
          <form action="/api/auth/signout" method="post">
            <button className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors">Sign out</button>
          </form>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header row */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Proposals</h1>
            <p className="text-sm text-zinc-400 mt-0.5">
              {counts.total} total · {counts.sent} sent · {counts.paid} paid
            </p>
          </div>
          <Link
            href="/proposals/new"
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-medium px-4 h-9 rounded-xl transition-colors"
          >
            <Plus size={14} />
            New proposal
          </Link>
        </div>

        {/* Proposals list */}
        {!proposals || proposals.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-zinc-200 rounded-2xl">
            <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 4h12M3 8h12M3 12h7" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-zinc-900 font-medium text-sm">No proposals yet</p>
            <p className="text-zinc-400 text-sm mt-1">Create your first proposal to get started</p>
            <Link
              href="/proposals/new"
              className="inline-flex items-center gap-2 mt-4 bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-medium px-4 h-9 rounded-xl transition-colors"
            >
              <Plus size={14} />
              New proposal
            </Link>
          </div>
        ) : (
          <div className="border border-zinc-100 rounded-2xl px-6">
            {(proposals as ProposalRow[]).map((p) => (
              <ProposalCard key={p.id} proposal={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
