'use client';

import { useState } from 'react';
import CommunityFeed from '@/components/community/CommunityFeed';
import CreatePost from '@/components/community/CreatePost';
import { Users2, ShieldCheck } from 'lucide-react';

export default function CommunityPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePostCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-700 pb-10">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-emerald-200">
            <Users2 size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Community Support</h1>
            <p className="text-slate-500">
              A shared space for anonymous support. You are not alone.
            </p>
          </div>
        </div>
        
        <div className="bg-slate-900 rounded-2xl p-4 flex gap-3 text-sm text-slate-300 border border-slate-800 shadow-xl">
          <ShieldCheck className="text-emerald-400 shrink-0" size={20} />
          <p>
            <strong>Safe Space Guarantee:</strong> This feed is anonymous. Be kind, be supportive, and avoid medical advice. AI safety filters are active.
          </p>
        </div>
      </div>
      
      <CreatePost onPostCreated={handlePostCreated} />
      
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 px-1 border-l-4 border-primary ml-1">Latest from the Community</h2>
        <CommunityFeed refreshKey={refreshKey} />
      </div>
    </div>
  );
}
