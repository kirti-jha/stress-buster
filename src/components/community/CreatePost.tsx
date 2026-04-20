'use client';

import { useState } from 'react';
import { Send, Sparkles, AlertCircle } from 'lucide-react';

export default function CreatePost({ onPostCreated }: { onPostCreated: () => void }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; sub?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError({ message: data.error, sub: data.message });
      } else {
        setContent('');
        onPostCreated();
      }
    } catch (err) {
      setError({ message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-primary" size={20} />
        <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Share a thought or encouragement</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="vulnerability is strength... share what's on your mind."
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none min-h-[100px]"
        />
        
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex gap-3 text-rose-700 text-sm animate-in shake duration-300">
            <AlertCircle className="shrink-0" size={18} />
            <div>
              <p className="font-bold">{error.message}</p>
              {error.sub && <p className="mt-1 opacity-80">{error.sub}</p>}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <p className="text-[10px] text-slate-400 font-medium">
            Your post will be shared anonymously as your pseudonym.
          </p>
          <button
            type="submit"
            disabled={!content.trim() || loading}
            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Posting...' : <><Send size={16} /> Post Anonymously</>}
          </button>
        </div>
      </form>
    </div>
  );
}
