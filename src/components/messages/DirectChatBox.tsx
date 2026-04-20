'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, AlertCircle, ShieldAlert, Loader2, ArrowLeft } from 'lucide-react';

interface DirectMessage {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
}

interface Conversation {
  id: string;
  user1Id: string;
  user2Id: string;
  messages: DirectMessage[];
}

export default function DirectChatBox({ 
  conversationId, 
  currentUserId,
  onBack 
}: { 
  conversationId: string; 
  currentUserId: string;
  onBack: () => void;
}) {
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<{ message: string; sub?: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages/${conversationId}`);
      if (res.ok) {
        const data: Conversation = await res.json();
        setMessages(data.messages);
      }
    } catch (err) {
      console.error('Failed to poll messages');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || sending) return;

    setSending(true);
    setError(null);

    try {
      const res = await fetch(`/api/messages/${conversationId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError({ message: data.error, sub: data.message });
      } else {
        setContent('');
        fetchMessages();
      }
    } catch (err) {
      setError({ message: 'Failed to send message' });
    } finally {
      setSending(false);
    }
  };

  if (loading && messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        <Loader2 className="animate-spin text-primary" size={24} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl">
      <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h3 className="font-bold text-slate-900">Private Support Chat</h3>
          <p className="text-[10px] text-primary uppercase font-bold tracking-widest">End-to-End Anonymous</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-sm ${
                msg.senderId === currentUserId
                  ? 'bg-primary text-white rounded-tr-none'
                  : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        {error && (
          <div className="mb-4 bg-rose-50 border border-rose-100 p-3 rounded-xl flex gap-3 text-rose-700 text-xs">
            <ShieldAlert size={16} className="shrink-0" />
            <div>
              <p className="font-bold">{error.message}</p>
              {error.sub && <p className="mt-1 opacity-80">{error.sub}</p>}
            </div>
          </div>
        )}

        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type a supportive message..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
          />
          <button
            type="submit"
            disabled={!content.trim() || sending}
            className="bg-primary text-white p-3 rounded-xl hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100 disabled:opacity-50"
          >
            {sending ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </form>
      </div>
    </div>
  );
}
