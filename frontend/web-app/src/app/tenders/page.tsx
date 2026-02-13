"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Tender {
  id: string;
  title: string;
  category: string;
  status: string;
  value: string;
  currency: string;
}

export default function TendersPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // In real app, fetch from backend/negotiation-service
    // Mock data for demo
    setTenders([
      { id: '1', title: 'IT Equipment for CEPEX Office', category: 'TIC', status: 'PUBLISHED', value: '50000', currency: 'TND' },
      { id: '2', title: 'Olive Oil Export to EU', category: 'Agroalimentaire', status: 'PUBLISHED', value: '120000', currency: 'TND' },
      { id: '3', title: 'Textile Raw Materials', category: 'Textile', status: 'PUBLISHED', value: '35000', currency: 'TND' },
    ]);
  }, []);

  const filteredTenders = filter === 'All' ? tenders : tenders.filter(t => t.category === filter);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">Available Tenders</h1>
          <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">
            Publish New Tender
          </button>
        </div>

        <div className="mt-6 flex gap-2">
          {['All', 'Agroalimentaire', 'Textile', 'Industrie mécanique', 'TIC'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-1 text-sm font-medium ${filter === cat ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTenders.map((tender) => (
            <div key={tender.id} className="rounded-xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                  {tender.category}
                </span>
                <span className="text-sm font-bold text-slate-900">{tender.value} {tender.currency}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 leading-tight">{tender.title}</h3>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-slate-500 italic">Ends in 5 days</span>
                <Link
                  href={`/negotiations/new?tenderId=${tender.id}`}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Initiate Negotiation →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
