"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

interface Offer {
  id: string;
  price: string;
  delivery: string;
  payment: string;
  status: string;
  from: string;
}

interface Message {
  id: string;
  user: string;
  text: string;
  time: string;
}

export default function NegotiationWorkspace({ params }: { params: { id: string } }) {
  const [offers, setOffers] = useState<Offer[]>([
    { id: '1', price: '120000', delivery: 'CIF Tunis', payment: 'L/C 30 days', status: 'SUPERSEDED', from: 'Exporter A' },
    { id: '2', price: '115000', delivery: 'CIF Tunis', payment: 'L/C 60 days', status: 'CURRENT', from: 'Importer B' },
  ]);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', user: 'Exporter A', text: 'We can lower the price if you accept 30 days payment.', time: '10:00 AM' },
    { id: '2', user: 'Importer B', text: 'I need 60 days to match my cash flow.', time: '10:45 AM' },
  ]);
  const [newOffer, setNewOffer] = useState({ price: '', delivery: '', payment: '' });
  const [newMessage, setNewMessage] = useState('');

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Main Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-900">Negotiation: Olive Oil Export #2943</h1>
          <div className="flex gap-2 items-center">
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase">In Progress</span>
            <div className="h-4 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Awaiting Consensus</span>
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Offers Timeline */}
          <div className="w-2/3 flex flex-col border-r bg-white overflow-y-auto p-6">
            <h2 className="text-lg font-semibold mb-4">Offer History</h2>
            <div className="space-y-4">
              {offers.map((offer) => (
                <div key={offer.id} className={`p-4 rounded-lg border ${offer.status === 'CURRENT' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 opacity-60'}`}>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold">{offer.from}</span>
                    <span className="text-xs text-slate-500">{offer.status}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div><span className="text-slate-500 block">Price</span> {offer.price} TND</div>
                    <div><span className="text-slate-500 block">Delivery</span> {offer.delivery}</div>
                    <div><span className="text-slate-500 block">Payment</span> {offer.payment}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t pt-6">
              <h3 className="text-md font-semibold mb-4">Make Counter Offer</h3>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <input placeholder="Price" className="border p-2 rounded text-sm" />
                <input placeholder="Delivery Terms" className="border p-2 rounded text-sm" />
                <input placeholder="Payment Terms" className="border p-2 rounded text-sm" />
              </div>
              <button className="w-full bg-blue-600 text-white py-2 rounded-md font-bold hover:bg-blue-700">
                Submit Counter Offer
              </button>
            </div>
          </div>

          {/* Chat Panel & AI Insights */}
          <div className="w-1/3 flex flex-col bg-slate-50 border-r">
            <div className="bg-blue-600 text-white p-3 text-xs font-bold flex justify-between items-center">
              <span>AI NEGOTIATION ASSISTANT</span>
              <span className="bg-blue-400 px-1 rounded">Active</span>
            </div>
            <div className="p-4 bg-blue-50 border-b border-blue-100">
              <p className="text-[10px] text-blue-800 italic">"AI Insight: Current market price for Olive Oil in EU is 5.2 EUR/kg. Your latest offer is slightly above average. Consider highlighting your ISO 22000 certification to justify the premium."</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m) => (
                <div key={m.id} className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold text-blue-600">{m.user}</span>
                    <span className="text-[10px] text-slate-400">{m.time}</span>
                  </div>
                  <p className="text-sm text-slate-700">{m.text}</p>
                </div>
              ))}
            </div>
            <div className="p-4 bg-white border-t">
              <div className="flex gap-2">
                <input
                  className="flex-1 border rounded-md px-3 py-2 text-sm"
                  placeholder="Type message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-bold">Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Contract Sidebar */}
      <div className="w-80 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white">Live Contract</h2>
          <p className="text-xs text-slate-500">Auto-populating from latest terms</p>
        </div>
        <div className="flex-1 overflow-y-auto p-6 text-[10px] space-y-4 font-serif">
          <div className="uppercase font-bold text-center border-b border-slate-700 pb-2 mb-4 text-white">Export Sales Contract</div>
          <div>
            <span className="text-slate-500 block uppercase mb-1">Article 1: Object</span>
            Sale of Extra Virgin Olive Oil, 20,000 Liters.
          </div>
          <div>
            <span className="text-slate-500 block uppercase mb-1">Article 2: Price</span>
            Total amount: <span className="text-blue-400">115,000 TND</span>
          </div>
          <div>
            <span className="text-slate-500 block uppercase mb-1">Article 3: Delivery</span>
            Method: <span className="text-blue-400">CIF Tunis</span>
          </div>
          <div>
            <span className="text-slate-500 block uppercase mb-1">Article 4: Payment</span>
            Terms: <span className="text-blue-400">L/C 60 days</span>
          </div>
          <div className="mt-8 pt-4 border-t border-slate-800">
            <p className="italic text-slate-500 mb-4">Signatures will be required once terms are accepted.</p>
            <button className="w-full bg-white text-slate-900 py-2 rounded font-bold uppercase tracking-wider hover:bg-slate-200">
              Accept Terms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
