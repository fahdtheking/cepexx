"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    type: 'EXPORTER',
    industry: 'Agroalimentaire',
    description: '',
    website: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrg = async () => {
    try {
      const res = await axios.post('http://localhost:8081/api/organizations/register', formData);
      setStep(2);
      // In real app, organization ID would be updated in user context
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;
    // Mock upload
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-16 h-1 mx-2 ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {step === 1 && "Company Details"}
            {step === 2 && "Document Upload"}
            {step === 3 && "Request Meeting"}
          </h1>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Organization Name</label>
              <input name="name" onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Industry</label>
              <select name="industry" onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2">
                <option>Agroalimentaire</option>
                <option>Textile</option>
                <option>Industrie mécanique</option>
                <option>TIC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <textarea name="description" onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2" rows={3} />
            </div>
            <button onClick={handleSubmitOrg} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Continue</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Please upload your Trade License or Company Registration.</p>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center">
              <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="cursor-pointer text-blue-600 hover:text-blue-500">
                {file ? file.name : "Click to upload file"}
              </label>
            </div>
            <button onClick={handleFileUpload} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Upload and Continue</button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-6">
            <div className="bg-green-50 text-green-700 p-4 rounded-md">
              Your documents have been submitted successfully.
            </div>
            <p className="text-slate-600">The final step is a short verification meeting with a CEPEX officer.</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              Request Meeting & Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
