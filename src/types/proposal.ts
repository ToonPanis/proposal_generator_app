export type ProposalStatus = 'draft' | 'sent' | 'signed' | 'paid';

export interface TimelinePhase {
  phase: string;
  duration: string;
  description: string;
}

export interface LineItem {
  label: string;
  amount_cents: number;
}

export interface ProposalContent {
  executive_summary: string;
  scope_items: string[];
  timeline_phases: TimelinePhase[];
  line_items: LineItem[];
  terms: string;
}

export interface ProposalRow {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  client_name: string;
  client_email: string;
  status: ProposalStatus;
  content: ProposalContent;
  total_amount_cents: number;
  stripe_session_id: string | null;
  signature_data_url: string | null;
  signed_at: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}
