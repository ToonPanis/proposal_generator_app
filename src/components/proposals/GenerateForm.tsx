'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ProposalContent } from '@/types/proposal';
import { Loader2 } from 'lucide-react';

const LOADING_STEPS = [
  'Reading your brief…',
  'Crafting the executive summary…',
  'Defining scope of work…',
  'Building out the timeline…',
  'Writing terms & conditions…',
  'Polishing the proposal…',
  'Almost done…',
];

function useLoadingStep(active: boolean) {
  const [step, setStep] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (active) {
      setStep(0);
      intervalRef.current = setInterval(() => {
        setStep(prev => Math.min(prev + 1, LOADING_STEPS.length - 1));
      }, 2200);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active]);

  return LOADING_STEPS[step];
}

interface LineItemInput {
  label: string;
  amount: string;
}

interface Props {
  onGenerated: (data: {
    title: string;
    clientName: string;
    clientEmail: string;
    totalAmountCents: number;
    content: ProposalContent;
  }) => void;
}

export function GenerateForm({ onGenerated }: Props) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [description, setDescription] = useState('');
  const [lineItems, setLineItems] = useState<LineItemInput[]>([
    { label: '', amount: '' },
    { label: '', amount: '' },
    { label: '', amount: '' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const loadingStep = useLoadingStep(loading);

  function updateLineItem(i: number, field: 'label' | 'amount', value: string) {
    setLineItems(prev => prev.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const filledItems = lineItems.filter(item => item.label.trim() && item.amount.trim());
    if (filledItems.length === 0) {
      setError('Add at least one pricing line item');
      return;
    }

    const parsedItems = filledItems.map(item => ({
      label: item.label.trim(),
      amount_cents: Math.round(parseFloat(item.amount) * 100),
    }));

    if (parsedItems.some(item => isNaN(item.amount_cents) || item.amount_cents <= 0)) {
      setError('All pricing amounts must be valid numbers');
      return;
    }

    const totalAmountCents = parsedItems.reduce((sum, item) => sum + item.amount_cents, 0);

    setLoading(true);
    try {
      const res = await fetch('/api/proposals/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          clientEmail,
          projectTitle,
          description,
          lineItems: parsedItems,
          totalAmountCents,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      onGenerated({
        title: data.content.title,
        clientName,
        clientEmail,
        totalAmountCents,
        content: data.content,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-xl mx-auto px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Company */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-700">Client Company</Label>
            <Input
              value={clientName}
              onChange={e => setClientName(e.target.value)}
              placeholder=""
              required
              className="h-10 rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 text-sm"
            />
          </div>

          {/* Client Email */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-700">Client Email</Label>
            <Input
              type="email"
              value={clientEmail}
              onChange={e => setClientEmail(e.target.value)}
              placeholder=""
              required
              className="h-10 rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 text-sm"
            />
          </div>

          {/* Project Title */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-700">Project Title</Label>
            <Input
              value={projectTitle}
              onChange={e => setProjectTitle(e.target.value)}
              placeholder=""
              required
              className="h-10 rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 text-sm"
            />
          </div>

          {/* Brief Description */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-700">Brief Description</Label>
            <p className="text-xs text-zinc-400">Describe the project in 1-2 paragraphs. AI will generate the full proposal from this.</p>
            <Textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
              rows={5}
              className="rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 resize-none text-sm"
            />
          </div>

          {/* Pricing */}
          <div className="space-y-3">
            <div>
              <Label className="text-sm font-medium text-zinc-700">Pricing</Label>
              <p className="text-xs text-zinc-400 mt-0.5">Add up to 3 line items. Leave rows empty to skip.</p>
            </div>
            <div className="space-y-2">
              {lineItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Input
                    value={item.label}
                    onChange={e => updateLineItem(i, 'label', e.target.value)}
                    placeholder=""
                    className="h-10 rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 text-sm flex-1"
                  />
                  <div className="relative w-32 shrink-0">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">$</span>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.amount}
                      onChange={e => updateLineItem(i, 'amount', e.target.value)}
                      className="h-10 rounded-lg border-zinc-200 bg-white focus:border-zinc-400 focus:ring-0 text-sm pl-7"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-zinc-700 hover:bg-zinc-800 text-white rounded-lg font-medium text-sm gap-2 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin shrink-0" />
                <span className="truncate">{loadingStep}</span>
              </>
            ) : (
              'Generate proposal'
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
