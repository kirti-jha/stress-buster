'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Clock, User, ArrowRight } from 'lucide-react';

interface Conversation {
  id: string;
  user1: { id: string; displayName: string };
  user2: { id: string; displayName: string };
  messages: { content: string; createdAt: string }[];
  updatedAt: string;
}

export default function ConversationList({ 
  currentUserId, 
  onSelect 
}: { 
  currentUserId: string;
  onSelect: (id: string, name: string) => void;
}) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConversations();
    const interval = setInterval(fetchConversations, 10000); // Poll every 10 seconds for inbox
    return () => clearInterval(interval);
  }, []);

  const fetchConversations = async () => {
    try {
      const res = await fetch('/api/messages/conversations');
      if (res.ok) {
        setConversations(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch inbox');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-slate-100 rounded-3xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {conversations.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400">
          <MessageSquare className="mx-auto mb-4 opacity-20" size={48} />
          <p className="text-sm font-medium">Your inbox is empty.</p>
          <p className="text-xs mt-1">Start a private chat from the Community Circle.</p>
        </div>
      ) : (
        conversations.map((conv) => {
          const otherUser = conv.user1.id === currentUserId ? conv.user2 : conv.user1;
          const lastMsg = conv.messages[0];

          return (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id, otherUser.displayName)}
              className="w-full bg-white p-4 rounded-3xl border border-slate-200 hover:border-primary/30 hover:shadow-lg hover:shadow-emerald-50 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <User size={24} />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{otherUser.displayName}</h4>
                  <p className="text-xs text-slate-500 line-clamp-1 max-w-[180px] font-medium">
                    {lastMsg ? lastMsg.content : 'No messages yet...'}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-2 text-slate-400">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                  <Clock size={10} />
                  {new Date(conv.updatedAt).toLocaleDateString()}
                </div>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform text-primary opacity-0 group-hover:opacity-100" />
              </div>
            </button>
          );
        })
      )}
    </div>
  );
}
