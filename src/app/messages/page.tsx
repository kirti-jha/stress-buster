'use client';

import { useState, useEffect } from 'react';
import ConversationList from '@/components/messages/ConversationList';
import DirectChatBox from '@/components/messages/DirectChatBox';
import { Mail, ShieldCheck, Heart } from 'lucide-react';

export default function MessagesPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [selectedCompanionName, setSelectedCompanionName] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch('/api/dashboard'); // Helper to get user info
      if (res.ok) {
        const data = await res.json();
        setCurrentUserId(data.user.id);
      }
    }
    fetchUser();
  }, []);

  const handleSelect = (id: string, name: string) => {
    setSelectedConversationId(id);
    setSelectedCompanionName(name);
  };

  if (!currentUserId) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        <p>Loading your inbox...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700 pb-10">
      {!selectedConversationId ? (
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-emerald-200">
              <Mail size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Private Messages</h1>
              <p className="text-slate-500">Your direct anonymous support connections.</p>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-4 flex gap-3 text-sm text-emerald-800 border border-emerald-100 italic font-medium">
            <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
            <p>
              Remember: This is a safe space for mutual support. If a conversation makes you uncomfortable, you can block the user at any time.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Active Conversations</h2>
            <ConversationList 
              currentUserId={currentUserId} 
              onSelect={handleSelect} 
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4 h-full">
           <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chatting with</span>
              <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">{selectedCompanionName}</span>
            </div>
            <button className="text-[10px] font-bold text-rose-500 hover:bg-rose-50 px-3 py-1 rounded-lg transition-colors border border-rose-100">
              Block & Report
            </button>
          </div>
          <DirectChatBox 
            conversationId={selectedConversationId} 
            currentUserId={currentUserId}
            onBack={() => {
              setSelectedConversationId(null);
              setSelectedCompanionName(null);
            }} 
          />
          <div className="flex items-center justify-center gap-2 text-slate-300 text-[10px] font-medium py-2">
            <Heart size={10} />
            Always be kind and supportive to each other.
          </div>
        </div>
      )}
    </div>
  );
}
