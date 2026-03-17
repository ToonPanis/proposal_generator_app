'use client';

import { useState } from 'react';
import { ProposalRow } from '@/types/proposal';
import { SectionLabel } from './ExecutiveSummary';
import { SignatureModal } from '@/components/SignatureModal';
import { Button } from '@/components/ui/button';
import { PenLine } from 'lucide-react';

export function SignatureSection({ proposal }: { proposal: ProposalRow }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [signed, setSigned] = useState(!!proposal.signature_data_url);
  const [signatureUrl, setSignatureUrl] = useState(proposal.signature_data_url);

  async function handleSign(dataUrl: string) {
    const res = await fetch(`/api/proposals/${proposal.id}/sign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ signatureDataUrl: dataUrl }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to sign');
    setSigned(true);
    setSignatureUrl(dataUrl);
    setModalOpen(false);
    // Redirect to Stripe Checkout
    window.location.href = data.sessionUrl;
  }

  if (signed && signatureUrl) {
    return (
      <section className="py-12">
        <SectionLabel>Signature</SectionLabel>
        <div className="mt-6">
          <p className="text-sm text-zinc-500 mb-4">Signed by {proposal.client_name}</p>
          <div className="border-b border-zinc-300 pb-2 w-64">
            <img src={signatureUrl} alt="Signature" className="h-16 object-contain" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <SectionLabel>Signature</SectionLabel>
      <div className="mt-6 max-w-xl">
        <div className="bg-zinc-50 rounded-2xl p-8 text-center border border-zinc-100">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center mx-auto mb-4">
            <PenLine size={18} className="text-white" />
          </div>
          <h3 className="font-semibold text-zinc-900 text-base">Ready to move forward?</h3>
          <p className="text-sm text-zinc-500 mt-1.5 mb-6 leading-relaxed">
            By signing, you agree to the terms outlined in this proposal. You&apos;ll be prompted to complete payment after signing.
          </p>
          <Button
            onClick={() => setModalOpen(true)}
            className="bg-zinc-900 hover:bg-zinc-700 text-white rounded-xl gap-2 px-6"
          >
            <PenLine size={14} />
            Sign & continue to payment
          </Button>
        </div>
      </div>
      <SignatureModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSign={handleSign}
        clientName={proposal.client_name}
      />
    </section>
  );
}
