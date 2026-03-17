import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect('/dashboard');

  return (
    <div className="min-h-screen bg-white text-zinc-900">

      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-semibold text-zinc-900 tracking-tight">Proposly</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium">
              Sign in
            </Link>
            <Link href="/login" className="text-sm bg-zinc-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-zinc-700 transition-colors">
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-28 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-600 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            AI-powered proposals that close deals
          </div>
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.1] text-zinc-900 mb-6">
            Proposals your clients
            <br />
            <span className="text-zinc-400">actually sign.</span>
          </h1>
          <p className="text-lg text-zinc-500 leading-relaxed max-w-xl mx-auto mb-10">
            Describe your project in a sentence or two. We&apos;ll generate a polished, professional proposal — complete with e-signature and payment — in under a minute.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/login" className="w-full sm:w-auto bg-zinc-900 text-white px-7 py-3.5 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-colors">
              Create your first proposal
            </Link>
            <a href="#how-it-works" className="w-full sm:w-auto text-sm text-zinc-500 hover:text-zinc-900 transition-colors px-7 py-3.5 rounded-xl border border-zinc-200 hover:border-zinc-300">
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Mock proposal preview */}
      <section className="pb-28 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-zinc-200 shadow-2xl shadow-zinc-100 overflow-hidden">
            {/* Browser chrome */}
            <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
              </div>
              <div className="flex-1 mx-3 bg-white rounded-md border border-zinc-200 px-3 py-1 text-xs text-zinc-400">
                proposly.app/p/acme-brand-identity
              </div>
            </div>
            {/* Fake proposal content */}
            <div className="bg-white p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-24 h-3 bg-zinc-900 rounded mb-2" />
                  <div className="w-40 h-2 bg-zinc-200 rounded" />
                </div>
                <div className="text-right">
                  <div className="w-16 h-2 bg-zinc-200 rounded ml-auto mb-1.5" />
                  <div className="w-24 h-2 bg-zinc-200 rounded ml-auto" />
                </div>
              </div>
              <div className="border-t border-zinc-100 pt-5 space-y-2">
                <div className="w-32 h-2.5 bg-zinc-800 rounded" />
                <div className="w-full h-2 bg-zinc-100 rounded" />
                <div className="w-full h-2 bg-zinc-100 rounded" />
                <div className="w-3/4 h-2 bg-zinc-100 rounded" />
              </div>
              <div className="space-y-2">
                <div className="w-28 h-2.5 bg-zinc-800 rounded" />
                {['Brand Strategy', 'Visual Identity', 'Brand Guidelines'].map((item) => (
                  <div key={item} className="flex items-center justify-between py-2 border-b border-zinc-50">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                      <span className="text-xs text-zinc-500">{item}</span>
                    </div>
                    <div className="w-12 h-2 bg-zinc-100 rounded" />
                  </div>
                ))}
                <div className="flex justify-between pt-1">
                  <div className="w-10 h-2 bg-zinc-200 rounded" />
                  <div className="w-16 h-2 bg-zinc-900 rounded" />
                </div>
              </div>
              {/* Sign button */}
              <div className="pt-2">
                <div className="w-full h-10 bg-zinc-900 rounded-xl flex items-center justify-center">
                  <div className="w-32 h-2 bg-white/30 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="pb-28 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto pt-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-3">
              From idea to signed deal in minutes
            </h2>
            <p className="text-zinc-500">No templates to wrangle. No back-and-forth. Just results.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Describe your project',
                body: 'Write a quick paragraph about the client, the scope, and what you want to achieve. That\'s it.',
              },
              {
                step: '02',
                title: 'AI writes the proposal',
                body: 'Claude drafts a complete, professional proposal — executive summary, scope, timeline, pricing, and terms.',
              },
              {
                step: '03',
                title: 'Client signs & pays',
                body: 'Share a link. Your client reviews, signs with an e-signature, and pays — all on one beautiful page.',
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="bg-white rounded-2xl p-6 border border-zinc-200">
                <span className="text-xs font-mono text-zinc-400 font-medium">{step}</span>
                <h3 className="text-base font-semibold text-zinc-900 mt-3 mb-2">{title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-3">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="text-zinc-500">Built for freelancers and agencies who value their time.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: (
                  <path d="M9.5 2L12 7h5l-4 3.5 1.5 5.5L10 13l-4.5 3 1.5-5.5L3 7h5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
                ),
                title: 'AI-Generated Content',
                body: 'Powered by Claude — the most capable AI available. Every proposal is unique, persuasive, and on-brand.',
              },
              {
                icon: (
                  <path d="M12 17v-1a4 4 0 00-4-4H6a4 4 0 00-4 4v1M9 7a3 3 0 100-6 3 3 0 000 6zM19 11v6M16 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                ),
                title: 'E-Signature Built In',
                body: 'Clients sign directly on the proposal page. Legally binding, beautiful, and instant.',
              },
              {
                icon: (
                  <path d="M3 10h18M7 15h1m4 0h1M3 6h18v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                ),
                title: 'Stripe Payments',
                body: 'Collect payment the moment the proposal is signed. No separate invoicing step needed.',
              },
              {
                icon: (
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                ),
                title: 'Proposal Dashboard',
                body: 'Track every proposal — drafts, sent, signed, paid. Everything in one clean view.',
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="flex gap-4 p-6 rounded-2xl border border-zinc-100 hover:border-zinc-200 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">{icon}</svg>
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="pb-28 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto pt-20">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                quote: "I sent my first proposal 4 minutes after signing up. The client signed it the same day. It's that good.",
                name: "James R.",
                role: "Brand Designer",
              },
              {
                quote: "We replaced a 3-tool stack — proposal software, DocuSign, and Stripe invoicing — with this. Half the cost, twice as fast.",
                name: "Maria L.",
                role: "Agency Owner",
              },
              {
                quote: "The proposals look so polished that clients assume we spent hours on them. We spend 5 minutes.",
                name: "Tom K.",
                role: "Web Developer",
              },
            ].map(({ quote, name, role }) => (
              <div key={name} className="bg-white rounded-2xl p-6 border border-zinc-200">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 20 20" fill="#18181b">
                      <path d="M9.5 2L12 7h5l-4 3.5 1.5 5.5L10 13l-4.5 3 1.5-5.5L3 7h5z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
                <div>
                  <span className="text-sm font-semibold text-zinc-900">{name}</span>
                  <span className="text-xs text-zinc-400 ml-2">{role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-zinc-900 mb-4">
            Ready to close faster?
          </h2>
          <p className="text-zinc-500 mb-8 leading-relaxed">
            Join hundreds of freelancers and agencies sending proposals that get signed.
            No credit card required to get started.
          </p>
          <Link href="/login" className="inline-block bg-zinc-900 text-white px-8 py-4 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-colors">
            Create your free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-900 rounded-md flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-sm font-medium text-zinc-900">Proposly</span>
          </div>
          <p className="text-xs text-zinc-400">© {new Date().getFullYear()} Proposly. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
