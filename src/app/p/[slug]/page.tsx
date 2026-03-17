import { notFound } from 'next/navigation';
import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
import { ProposalDocument } from '@/components/public-proposal/ProposalDocument';
import { ProposalRow } from '@/types/proposal';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PublicProposalPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createServiceClient();

  const { data, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data || data.status === 'draft') {
    notFound();
  }

  return <ProposalDocument proposal={data as ProposalRow} />;
}
