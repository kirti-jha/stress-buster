'use client';

import { useState } from 'react';
import { Smile, Frown, Meh, Annoyed, CloudRain, Send, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

const MOODS = [
  { id: 'happy', icon: <Smile size={32} />, label: 'Happy', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'sad', icon: <CloudRain size={32} />, label: 'Sad', color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'anxious', icon: <Meh size={32} />, label: 'Anxious', color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 'angry', icon: <Annoyed size={32} />, label: 'Angry', color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 'neutral', icon: <Meh size={32} />, label: 'Neutral', color: 'text-slate-500', bg: 'bg-slate-50' },
];

export default function MoodPicker() {
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!selected || loading) return;

    setLoading(true);
    try {
      const res = await fetch('/api/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moodType: selected, note }),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setSelected(null);
          setNote('');
        }, 3000);
      }
    } catch (err) {
      console.error('Mood log failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white rounded-3xl p-12 border border-emerald-100 shadow-xl text-center flex flex-col items-center gap-4 animate-in zoom-in-95 duration-500 glass">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Recorded!</h2>
        <p className="text-slate-600">
          Your mood has been saved. We've updated your stats and prepared some suggestions for you in the dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl flex flex-col gap-8 glass">
      <div className="space-y-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">How are you feeling right now?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setSelected(mood.id)}
              className={clsx(
                "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all group",
                selected === mood.id 
                  ? `${mood.bg} border-primary shadow-lg scale-110` 
                  : "bg-white border-slate-100 hover:border-slate-300"
              )}
            >
              <div className={clsx(
                "transition-transform group-hover:scale-110 duration-300",
                selected === mood.id ? mood.color : "text-slate-300 group-hover:text-slate-400"
              )}>
                {mood.icon}
              </div>
              <span className={clsx(
                "text-xs font-bold uppercase tracking-wider",
                selected === mood.id ? mood.color : "text-slate-400"
              )}>
                {mood.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Optional Note</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything you want to add? (e.g., 'Busy day at work', 'Feeling better after a walk')"
          rows={3}
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-inner resize-none"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!selected || loading}
        className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? <span className="animate-spin">🌀</span> : <Send size={20} />}
        Save My Mood
      </button>
    </div>
  );
}
