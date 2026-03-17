import { NextRequest, NextResponse } from 'next/server';
import { anthropic } from '@/lib/anthropic';
import { createClient } from '@/lib/supabase/server';

function formatCurrency(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(cents / 100);
}

const SYSTEM_PROMPT = `You are an expert freelance proposal writer.
You write clear, confident, minimal proposals. Your tone is warm but authoritative.
You never use buzzwords or filler phrases. Every sentence earns its place.
You respond ONLY with valid JSON matching the exact schema provided. No markdown, no code fences, no explanation — pure JSON only.`;

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { clientName, clientEmail, projectTitle, description, lineItems, totalAmountCents } = await request.json();

  if (!clientName || !projectTitle || !description || !lineItems?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const lineItemsSummary = lineItems
    .map((item: { label: string; amount_cents: number }) => `  - ${item.label}: ${formatCurrency(item.amount_cents)}`)
    .join('\n');

  const userPrompt = `Generate a professional freelance proposal based on this brief:

CLIENT: ${clientName}
PROJECT: ${projectTitle}
TOTAL VALUE: ${formatCurrency(totalAmountCents)}
DESCRIPTION: ${description}

PRICING LINE ITEMS (already decided, use exactly as-is):
${lineItemsSummary}

Return a JSON object with EXACTLY this structure (no extra keys, no markdown, no explanation):

{
  "title": "${projectTitle}",
  "executive_summary": "Three focused paragraphs separated by newlines. First: restate the client's problem/opportunity with empathy and clarity. Second: describe your approach and why it works. Third: express confidence in the outcome and the working relationship. Each paragraph is 2-4 sentences.",
  "scope_items": [
    "Deliverable phrased as a noun phrase (e.g. 'Custom responsive website — up to 6 pages')",
    "5 to 8 items total, each specific and concrete, derived from the project description"
  ],
  "timeline_phases": [
    {
      "phase": "Phase name (e.g. 'Discovery & Strategy')",
      "duration": "e.g. 'Week 1–2'",
      "description": "One sentence describing what happens and what the client receives"
    }
  ],
  "terms": "A professional but friendly 4-6 paragraph terms section covering: (1) payment schedule — 50% upfront, 50% on completion; (2) revision policy — 2 rounds included; (3) intellectual property transfer on full payment; (4) client responsibilities and feedback timeline; (5) cancellation clause. Write as flowing prose."
}

RULES:
- Use exactly "${projectTitle}" as the title
- timeline_phases: 3-5 phases
- scope_items: 5-8 items
- Do not include any text outside the JSON object`;

  function extractJSON(raw: string): object {
    const text = raw.trim();
    // Strip markdown code fences if present
    const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    const jsonStr = fenceMatch ? fenceMatch[1].trim() : text;
    return JSON.parse(jsonStr);
  }

  async function callClaude(prompt: string) {
    const message = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
      system: SYSTEM_PROMPT,
    });
    const text = message.content[0].type === 'text' ? message.content[0].text : '';
    console.log('[generate] Claude raw response (first 200 chars):', text.slice(0, 200));
    return extractJSON(text);
  }

  try {
    let generated;
    try {
      generated = await callClaude(userPrompt);
    } catch (firstErr) {
      console.error('[generate] First attempt failed:', firstErr);
      generated = await callClaude(userPrompt + '\n\nCRITICAL: Return ONLY the raw JSON object, nothing else. No markdown, no code fences.');
    }

    const content = {
      ...generated,
      title: projectTitle,
      line_items: lineItems,
    };

    return NextResponse.json({ content });
  } catch (err) {
    console.error('[generate] Fatal error:', err);
    return NextResponse.json({ error: 'Failed to generate proposal' }, { status: 500 });
  }
}
