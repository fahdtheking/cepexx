import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-900">
      <h1 className="text-5xl font-extrabold tracking-tight text-blue-600 sm:text-6xl">
        CEPEX Tunis
      </h1>
      <p className="mt-6 text-xl text-slate-600 max-w-2xl text-center">
        The Institutional B2B Negotiation Platform for Tunisian Export Promotion.
        Secure, Transparent, and AI-Enhanced.
      </p>
      <div className="mt-10 flex gap-4">
        <Link
          href="/login"
          className="rounded-md bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Get Started
        </Link>
        <Link
          href="/admin/login"
          className="rounded-md bg-white px-6 py-3 text-lg font-semibold text-blue-600 shadow-sm ring-1 ring-inset ring-blue-600 hover:bg-blue-50"
        >
          CEPEX Admin
        </Link>
      </div>
    </div>
  );
}
