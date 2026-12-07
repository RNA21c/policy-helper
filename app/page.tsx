'use client';
import { useState } from 'react';

const SAMPLE_POLICY = `SECTION 1: SITE HARDWARE & MOBILE DEVICES
1.1 Company iPads and laptops used on construction sites must remain in ruggedized cases at all times.
1.2 Lost or damaged hardware must be reported to the IT Service Desk within 4 hours via helpdesk@company.co.uk.

SECTION 2: DATA & CLOUD STORAGE
2.1 All project drawings and Revit files must be saved exclusively to the approved SharePoint project site, never to local C: drives.
2.2 Public AI tools must not be used with client contracts or personal data unless accessed via approved enterprise accounts.`;

export default function Home() {
  const [docText, setDocText] = useState(SAMPLE_POLICY);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');

    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documentText: docText, question }),
    });

    const data = await res.json();
    setAnswer(data.answer || data.error);
    setLoading(false);
  };

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Internal Policy &amp; Spec Assistant (Demo)</h1>
      <p className="text-sm text-gray-400">
        Built with Next.js &amp; Claude API — answers strictly from company documentation.
      </p>

      <div>
        <label className="block font-medium mb-1">Company Policy / Spec Text</label>
        <textarea
          rows={8}
          className="w-full border border-gray-700 rounded p-3 text-sm font-mono bg-zinc-900 text-gray-100"
          value={docText}
          onChange={(e) => setDocText(e.target.value)}
        />
      </div>

      <form onSubmit={handleAsk} className="flex gap-2">
        <input
          type="text"
          placeholder="e.g., Where should Revit files be saved?"
          className="flex-1 border border-gray-700 rounded p-2.5 text-sm bg-zinc-900 text-gray-100"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded text-sm font-medium disabled:opacity-50"
        >
          {loading ? 'Checking...' : 'Ask Claude'}
        </button>
      </form>

      {answer && (
        <div className="p-4 bg-zinc-900 border border-gray-700 rounded space-y-1">
          <p className="text-xs font-semibold uppercase text-blue-400">Response</p>
          <p className="text-sm text-gray-100 whitespace-pre-wrap">{answer}</p>
        </div>
      )}
    </main>
  );
}
