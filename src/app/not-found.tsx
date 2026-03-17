import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-zinc-300 text-7xl font-semibold mb-4">404</p>
        <h1 className="text-xl font-semibold text-zinc-900 mb-1">Page not found</h1>
        <p className="text-sm text-zinc-500 mb-6">This proposal may have expired or the link is incorrect.</p>
        <Link href="/dashboard" className="text-sm text-zinc-900 hover:underline font-medium">
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}
