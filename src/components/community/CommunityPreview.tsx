'use client';

import { useState, useEffect } from 'react';
import { Users2, ArrowRight, Heart, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface CommunityPost {
  id: string;
  content: string;
  user: { displayName: string };
  _count: { reactions: number };
}

export default function CommunityPreview() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPreview() {
      try {
        const res = await fetch('/api/community');
        if (res.ok) {
          const data = await res.json();
          setPosts(data.slice(0, 3)); // Just show top 3
        }
      } catch (err) {
        console.error('Preview fetch failed');
      } finally {
        setLoading(false);
      }
    }
    fetchPreview();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-6 border border-slate-100 flex flex-col items-center justify-center min-h-[300px] text-slate-400">
        <Loader2 className="animate-spin text-primary mb-2" size={24} />
        <p className="text-xs font-medium uppercase tracking-widest">Gathering Circle...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl flex flex-col gap-6 sticky top-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users2 className="text-primary" size={20} />
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-tighter">Community Circle</h3>
        </div>
        <Link href="/community" className="text-primary hover:text-emerald-700 transition-colors">
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <p className="text-slate-400 text-sm italic">Be the first to share your light...</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="group cursor-default">
              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-2 font-medium">
                "{post.content}"
              </p>
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-primary/60">— {post.user.displayName}</span>
                <span className="flex items-center gap-1 text-rose-400">
                  <Heart size={10} fill="currentColor" /> {post._count.reactions}
                </span>
              </div>
              <div className="h-px bg-slate-50 mt-4 group-last:hidden" />
            </div>
          ))
        )}
      </div>

      <Link 
        href="/community" 
        className="w-full bg-slate-50 text-slate-600 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-center hover:bg-primary hover:text-white transition-all border border-slate-100"
      >
        Join the conversation
      </Link>
    </div>
  );
}
