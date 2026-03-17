'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GenerateForm } from '@/components/proposals/GenerateForm';
import { ProposalDocument } from '@/components/public-proposal/ProposalDocument';
import { ProposalContent, ProposalRow } from '@/types/proposal';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2, RefreshCw } from 'lucide-react';
import Link from 'next/link';

type GeneratedData = {
  title: string;
  clientName: string;
  clientEmail: string;
  totalAmountCents: number;
  content: ProposalContent;
};

export default function NewProposalPage() {
  const [generated, setGenerated] = useState<GeneratedData | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handlePublish() {
    if (!generated) return;
    setPublishing(true);
    setError('');
    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: generated.title,
          clientName: generated.clientName,
          clientEmail: generated.clientEmail,
          totalAmountCents: generated.totalAmountCents,
          content: generated.content,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish');
      setPublishing(false);
    }
  }

  const previewProposal: ProposalRow | null = generated ? {
    id: 'preview',
    user_id: '',
    title: generated.title,
    slug: 'preview',
    client_name: generated.clientName,
    client_email: generated.clientEmail,
    status: 'sent',
    content: generated.content,
    total_amount_cents: generated.totalAmountCents,
    stripe_session_id: null,
    signature_data_url: null,
    signed_at: null,
    paid_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } : null;

  if (generated) {
    return (
      <div className="min-h-screen bg-white">
        <header className="border-b border-zinc-100 sticky top-0 z-10 bg-white/90 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
            <button
              onClick={() => setGenerated(null)}
              className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <ArrowLeft size={14} />
              Edit
            </button>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setGenerated(null)}
                className="text-zinc-500 hover:text-zinc-900 gap-1.5 rounded-xl"
              >
                <RefreshCw size={13} />
                Regenerate
              </Button>
              <Button
                onClick={handlePublish}
                disabled={publishing}
                className="h-9 bg-zinc-900 hover:bg-zinc-700 text-white text-sm rounded-xl gap-2"
              >
                {publishing ? <><Loader2 size={13} className="animate-spin" /> Publishing…</> : 'Publish & send'}
              </Button>
            </div>
          </div>
        </header>
        {error && <p className="text-sm text-red-500 text-center py-3">{error}</p>}
        <div className="border-x border-zinc-100 max-w-4xl mx-auto shadow-sm">
          <ProposalDocument proposal={previewProposal!} isPreview />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="px-6 py-4 flex items-center gap-3">
        <Link href="/dashboard" className="text-zinc-400 hover:text-zinc-900 transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-base font-semibold text-zinc-900">New Proposal</h1>
      </header>
      <GenerateForm onGenerated={setGenerated} />
    </div>
  );
}
