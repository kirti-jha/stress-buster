'use client';

import { useState, useEffect } from 'react';
import MoodChart from '@/components/dashboard/MoodChart';
import { Sparkles, History, LayoutDashboard, Loader2 } from 'lucide-react';

interface Mood {
  id: string;
  moodType: string;
  createdAt: string;
  note?: string;
}

interface Suggestion {
  id: string;
  content: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [data, setData] = useState<{ moods: Mood[], suggestions: Suggestion[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <LayoutDashboard className="text-primary" />
          Progress Dashboard
        </h1>
        <p className="text-slate-500">
          Visualize your journey and explore personalized wellness suggestions.
        </p>
      </div>

      {/* Mood History Chart */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl glass">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Mood Trend</h3>
            <p className="text-sm text-slate-500">Last 7 days of reflections</p>
          </div>
          <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            7-Day History
          </div>
        </div>
        <MoodChart moods={data?.moods || []} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Personalized Suggestions */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 px-1">
            <Sparkles className="text-amber-400" size={24} />
            Daily Suggestions
          </h3>
          <div className="space-y-4">
            {(!data || !data.suggestions || data.suggestions.length === 0) ? (
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-8 text-center text-slate-400">
                <p className="text-sm">Log your mood to get suggestions.</p>
              </div>
            ) : (
              data.suggestions.map((s) => (
                <div key={s.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                  <div className="prose prose-sm text-slate-600 max-w-none whitespace-pre-line">
                    {s.content}
                  </div>
                  <div className="mt-4 text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                    Recommended on {new Date(s.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Mood Notes */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 px-1">
            <History className="text-blue-500" size={24} />
            Recent Notes
          </h3>
          <div className="space-y-4">
            {(!data || !data.moods || data.moods.filter(m => m.note).length === 0) ? (
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-8 text-center text-slate-400">
                <p className="text-sm">Your reflections will appear here.</p>
              </div>
            ) : (
              data?.moods.filter(m => m.note).reverse().slice(0, 5).map((m) => (
                <div key={m.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {new Date(m.createdAt).toLocaleDateString()}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-xs font-bold text-primary uppercase">
                      {m.moodType}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm italic">"{m.note}"</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
