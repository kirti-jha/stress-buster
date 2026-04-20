'use client';

import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Clock, Loader2 } from 'lucide-react';

interface CommunityPost {
  id: string;
  userId: string;
  content: string;
  createdAt: string;
  user: { displayName: string };
  _count: { reactions: number };
}

export default function CommunityFeed({ refreshKey }: { refreshKey: number }) {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [refreshKey]);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/community');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error('Failed to fetch feed');
    } finally {
      setLoading(false);
    }
  };

  const handleReact = async (postId: string) => {
    try {
      const res = await fetch('/api/community/react', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      });
      if (res.ok) {
        // Optimistic update
        setPosts(prev => prev.map(p => 
          p.id === postId 
            ? { ...p, _count: { reactions: p._count.reactions + 1 } } 
            : p
        ));
      }
    } catch (err) {
      console.error('Reaction failed');
    }
  };

  const handleStartChat = async (targetUserId: string) => {
    try {
      const res = await fetch('/api/messages/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId }),
      });
      if (res.ok) {
        window.location.href = '/messages'; // Redirect to inbox
      }
    } catch (err) {
      console.error('Failed to start chat');
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center gap-4 text-slate-400">
        <Loader2 className="animate-spin text-primary" size={32} />
        <p className="text-sm font-medium">Gathering community thoughts...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-100 text-slate-400">
          <p>Be the first to share something with the community.</p>
        </div>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all group animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {post.user.displayName[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{post.user.displayName}</h4>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
                    <Clock size={10} />
                    {new Date(post.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-slate-700 leading-relaxed text-sm mb-6 whitespace-pre-line">
              {post.content}
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
              <button 
                onClick={() => handleReact(post.id)}
                className="flex items-center gap-1.5 text-slate-400 hover:text-rose-500 transition-colors group/heart"
              >
                <Heart size={18} className="group-hover/heart:fill-rose-500 transition-colors" />
                <span className="text-xs font-bold">{post._count.reactions}</span>
              </button>
              <button 
                onClick={() => handleStartChat(post.userId)}
                className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-colors group/chat"
              >
                <MessageCircle size={18} className="group-hover/chat:text-primary transition-colors" />
                <span className="text-xs font-bold">Chat Privately</span>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
