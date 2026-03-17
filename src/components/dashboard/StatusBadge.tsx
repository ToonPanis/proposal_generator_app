import { ProposalStatus } from '@/types/proposal';

const config: Record<ProposalStatus, { label: string; className: string }> = {
  draft:  { label: 'Draft',  className: 'bg-zinc-100 text-zinc-500' },
  sent:   { label: 'Sent',   className: 'bg-blue-50 text-blue-600' },
  signed: { label: 'Signed', className: 'bg-amber-50 text-amber-600' },
  paid:   { label: 'Paid',   className: 'bg-green-50 text-green-600' },
};

export function StatusBadge({ status }: { status: ProposalStatus }) {
  const { label, className } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
