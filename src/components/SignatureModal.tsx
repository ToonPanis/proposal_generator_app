'use client';

import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, RotateCcw } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  onSign: (dataUrl: string) => Promise<void>;
  clientName: string;
}

export function SignatureModal({ open, onClose, onSign, clientName }: Props) {
  const sigRef = useRef<SignatureCanvas>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEmpty, setIsEmpty] = useState(true);

  function handleClear() {
    sigRef.current?.clear();
    setIsEmpty(true);
  }

  async function handleConfirm() {
    if (!sigRef.current || sigRef.current.isEmpty()) {
      setError('Please draw your signature');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const dataUrl = sigRef.current.toDataURL('image/png');
      await onSign(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v && !loading) onClose(); }}>
      <DialogContent className="max-w-md rounded-2xl p-0 overflow-hidden bg-white">
        <div className="px-6 pt-6 pb-4">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-zinc-900">Sign the proposal</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-zinc-500 mt-1">
            Draw your signature below, {clientName.split(' ')[0]}
          </p>
        </div>

        <div className="px-6">
          <div className="border border-zinc-200 rounded-xl overflow-hidden bg-zinc-50 relative">
            <SignatureCanvas
              ref={sigRef}
              canvasProps={{ width: 400, height: 160, className: 'w-full h-40' }}
              backgroundColor="rgb(250,250,250)"
              penColor="#1a1a1a"
              onEnd={() => setIsEmpty(false)}
            />
            <div className="absolute bottom-3 left-4 right-4 border-b border-zinc-300 pointer-events-none" />
            <p className="absolute bottom-1 left-4 text-[10px] text-zinc-300 pointer-events-none">Sign here</p>
          </div>
          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        </div>

        <div className="px-6 pb-6 pt-4 flex items-center justify-between">
          <button
            onClick={handleClear}
            disabled={loading || isEmpty}
            className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-700 disabled:opacity-40 transition-colors"
          >
            <RotateCcw size={13} />
            Clear
          </button>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl text-zinc-500"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={loading || isEmpty}
              className="bg-zinc-900 hover:bg-zinc-700 text-white rounded-xl gap-2"
            >
              {loading ? (
                <><Loader2 size={13} className="animate-spin" /> Processing…</>
              ) : (
                'Confirm & pay'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
