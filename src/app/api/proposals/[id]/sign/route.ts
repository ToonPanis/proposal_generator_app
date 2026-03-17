import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { stripe } from '@/lib/stripe';

interface Params {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: Params) {
  const { id } = await params;
  const { signatureDataUrl } = await request.json();

  if (!signatureDataUrl) {
    return NextResponse.json({ error: 'Signature required' }, { status: 400 });
  }

  const supabase = await createServiceClient();

  // Fetch the proposal
  const { data: proposal, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !proposal) {
    return NextResponse.json({ error: 'Proposal not found' }, { status: 404 });
  }

  if (proposal.status === 'paid') {
    return NextResponse.json({ error: 'Already paid' }, { status: 400 });
  }

  // Save signature and update status
  await supabase
    .from('proposals')
    .update({
      signature_data_url: signatureDataUrl,
      signed_at: new Date().toISOString(),
      status: 'signed',
    })
    .eq('id', id);

  // Create Stripe Checkout Session
  const appUrl = process.env.NEXT_PUBLIC_APP_URL!;
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: proposal.title,
            description: `Proposal for ${proposal.client_name}`,
          },
          unit_amount: proposal.total_amount_cents,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    customer_email: proposal.client_email,
    metadata: {
      proposal_id: proposal.id,
      proposal_slug: proposal.slug,
    },
    success_url: `${appUrl}/p/${proposal.slug}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/p/${proposal.slug}`,
  });

  return NextResponse.json({ sessionUrl: session.url });
}
