"use client";

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) return <div>Loading...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <span className="text-xl font-bold text-blue-600">CEPEX B2B</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600">{user.email}</span>
              <button
                onClick={logout}
                className="text-sm font-medium text-red-600 hover:text-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-md border-t-4 border-blue-500">
            <h3 className="text-lg font-semibold text-slate-900">Organizations</h3>
            <p className="mt-2 text-sm text-slate-600">Manage your business profile and verification documents.</p>
            <button className="mt-4 text-sm font-medium text-blue-600 hover:underline" onClick={() => router.push('/onboarding')}>
              View Profile →
            </button>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md border-t-4 border-green-500">
            <h3 className="text-lg font-semibold text-slate-900">Negotiations</h3>
            <p className="mt-2 text-sm text-slate-600">Active tenders and ongoing offers.</p>
            <button className="mt-4 text-sm font-medium text-blue-600 hover:underline" onClick={() => router.push('/tenders')}>
              Explore Tenders →
            </button>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md border-t-4 border-purple-500">
            <h3 className="text-lg font-semibold text-slate-900">Contracts</h3>
            <p className="mt-2 text-sm text-slate-600">Securely sign and verify your export contracts.</p>
            <button className="mt-4 text-sm font-medium text-blue-600 hover:underline" onClick={() => router.push('/contracts')}>
              My Contracts →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
