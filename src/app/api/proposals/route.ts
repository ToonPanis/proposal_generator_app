import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { randomBytes } from 'crypto';

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { title, clientName, clientEmail, totalAmountCents, content } = await request.json();

  if (!title || !clientName || !clientEmail || !totalAmountCents || !content) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const slug = `${clientName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${randomBytes(4).toString('hex')}`;

  const { data, error } = await supabase
    .from('proposals')
    .insert({
      user_id: user.id,
      title,
      slug,
      client_name: clientName,
      client_email: clientEmail,
      status: 'sent',
      content,
      total_amount_cents: totalAmountCents,
    })
    .select('slug')
    .single();

  if (error) {
    console.error('Insert error:', error);
    return NextResponse.json({ error: 'Failed to save proposal' }, { status: 500 });
  }

  return NextResponse.json({ slug: data.slug });
}
