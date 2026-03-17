'use client';

import { ProposalRow } from '@/types/proposal';
import { CoverSection } from './CoverSection';
import { ExecutiveSummary } from './ExecutiveSummary';
import { ScopeSection } from './ScopeSection';
import { TimelineSection } from './TimelineSection';
import { InvestmentSection } from './InvestmentSection';
import { TermsSection } from './TermsSection';
import { SignatureSection } from './SignatureSection';

interface Props {
  proposal: ProposalRow;
  isPreview?: boolean;
}

export function ProposalDocument({ proposal, isPreview = false }: Props) {
  return (
    <div className="bg-white font-sans">
      <CoverSection proposal={proposal} />
      <div className="max-w-3xl mx-auto px-8 md:px-16">
        <ExecutiveSummary content={proposal.content} />
        <Divider />
        <ScopeSection content={proposal.content} />
        <Divider />
        <TimelineSection content={proposal.content} />
        <Divider />
        <InvestmentSection proposal={proposal} />
        <Divider />
        <TermsSection content={proposal.content} />
        {!isPreview && (
          <>
            <Divider />
            <SignatureSection proposal={proposal} />
          </>
        )}
        <div className="py-16" />
      </div>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-zinc-100 my-12" />;
}
