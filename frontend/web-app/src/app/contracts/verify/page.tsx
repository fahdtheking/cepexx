"use client";

import { useState } from 'react';

export default function ContractVerificationPage() {
  const [token, setToken] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleVerify = () => {
    // Mock verification
    if (token === 'valid-token') {
      setResult({
        status: 'VERIFIED',
        contractNumber: 'EXP-2024-001',
        hash: 'sha256-8e4b5...',
        signedAt: '2024-05-12 14:30',
        parties: 'Exporter A & Importer B'
      });
    } else {
      setResult({ status: 'INVALID' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md border-t-8 border-blue-600">
        <h1 className="text-2xl font-bold text-center mb-6">Contract Verification</h1>
        <p className="text-sm text-slate-600 mb-8 text-center">Scan the QR code or enter the verification token from your contract.</p>

        <div className="space-y-4">
          <input
            className="w-full border p-2 rounded-md font-mono text-sm"
            placeholder="Enter token..."
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
          <button
            onClick={handleVerify}
            className="w-full bg-slate-900 text-white py-2 rounded-md font-bold hover:bg-slate-800"
          >
            Verify Authenticity
          </button>
        </div>

        {result && (
          <div className={`mt-8 p-6 rounded-lg ${result.status === 'VERIFIED' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {result.status === 'VERIFIED' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-green-700 font-bold">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Authentic Document
                </div>
                <div className="text-xs text-slate-600 mt-4 grid grid-cols-2 gap-2">
                  <span className="font-bold">Contract #:</span> <span>{result.contractNumber}</span>
                  <span className="font-bold">Parties:</span> <span>{result.parties}</span>
                  <span className="font-bold">Signed On:</span> <span>{result.signedAt}</span>
                  <span className="font-bold uppercase">Hash:</span> <span className="font-mono truncate">{result.hash}</span>
                </div>
              </div>
            ) : (
              <div className="text-red-700 font-bold text-center">Invalid Verification Token</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
