"use client";

import { useState } from 'react';

interface Organization {
  id: string;
  name: string;
  industry: string;
  docs: number;
}

interface AuditLog {
  id: string;
  action: string;
  user: string;
  time: string;
}

export default function AdminDashboard() {
  const [pendingOrgs, setPendingOrgs] = useState<Organization[]>([
    { id: '1', name: 'Olive Export Co.', industry: 'Agroalimentaire', docs: 2 },
    { id: '2', name: 'Tech Solutions TN', industry: 'TIC', docs: 3 },
  ]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: '1', action: 'ORGANIZATION_REGISTERED', user: 'user@olive.tn', time: '2 mins ago' },
    { id: '2', action: 'TENDER_PUBLISHED', user: 'buyer@gov.tn', time: '1 hour ago' },
    { id: '3', action: 'USER_LOGIN', user: 'admin@cepex.tn', time: '3 hours ago' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-8">CEPEX Admin</h2>
        <nav className="space-y-4">
          <div className="text-blue-400 font-semibold">Dashboard</div>
          <div className="hover:text-blue-400 cursor-pointer">Verifications</div>
          <div className="hover:text-blue-400 cursor-pointer">Audit Logs</div>
          <div className="hover:text-blue-400 cursor-pointer">Platform Stats</div>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h1 className="text-2xl font-bold text-slate-900 mb-8">System Overview</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Verification Queue */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-bold mb-4">Pending Verifications</h2>
            <div className="space-y-4">
              {pendingOrgs.map((org) => (
                <div key={org.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <div className="font-bold text-sm">{org.name}</div>
                    <div className="text-xs text-slate-500">{org.industry} • {org.docs} documents</div>
                  </div>
                  <button className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded hover:bg-blue-700">Review</button>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Logs */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-bold mb-4">Recent Audit Logs</h2>
            <div className="space-y-4">
              {auditLogs.map((log) => (
                <div key={log.id} className="text-sm border-b pb-2">
                  <div className="flex justify-between">
                    <span className="font-mono text-xs text-blue-600 font-bold">{log.action}</span>
                    <span className="text-[10px] text-slate-400">{log.time}</span>
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Actor: {log.user}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
