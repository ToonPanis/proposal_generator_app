import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
import { SuccessAnimation } from '@/components/SuccessAnimation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function SuccessPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createServiceClient();

  const { data } = await supabase
    .from('proposals')
    .select('client_name')
    .eq('slug', slug)
    .single();

  return <SuccessAnimation clientName={data?.client_name ?? ''} />;
}
