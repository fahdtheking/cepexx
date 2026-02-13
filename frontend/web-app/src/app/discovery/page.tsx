"use client";

import { useState } from 'react';

interface DiscoveryResult {
  id: string;
  name: string;
  sector: string;
  score: number;
  reason: string;
}

export default function AIPartnerDiscovery() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DiscoveryResult[]>([]);

  const handleSearch = () => {
    // Mock semantic search
    setResults([
      { id: '1', name: 'Zitouna Exports', sector: 'Agroalimentaire', score: 0.98, reason: 'Matches your requirement for high-quality organic olive oil with EU certification.' },
      { id: '2', name: 'Sahel Foods', sector: 'Agroalimentaire', score: 0.85, reason: 'Leading exporter of Tunisian dates and oils, strong track record with European importers.' },
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
          <span className="bg-blue-600 text-white p-2 rounded-lg text-sm">AI</span>
          Semantic Partner Discovery
        </h1>
        <p className="text-slate-600 mb-8 text-lg">Describe your ideal partner in plain language. Our AI will find the best match based on sector, capacity, and historical performance.</p>

        <div className="flex gap-4 mb-12">
          <input
            className="flex-1 border p-4 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-600 outline-none text-lg"
            placeholder="e.g., I'm looking for a reliable olive oil exporter from Sahel region with experience in organic markets..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all"
          >
            Find Partners
          </button>
        </div>

        <div className="space-y-6">
          {results.map((res) => (
            <div key={res.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-6">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
                {res.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">{res.name}</h3>
                  <div className="text-blue-600 font-bold text-sm">{(res.score * 100).toFixed(0)}% Match</div>
                </div>
                <div className="text-sm text-slate-500 mb-4">{res.sector} • Sousse, Tunisia</div>
                <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-800 italic">
                  <span className="font-bold not-italic mr-2">AI Reason:</span>
                  {res.reason}
                </div>
                <button className="mt-4 text-blue-600 font-bold hover:underline">View Profile & Contact →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
