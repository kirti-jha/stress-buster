'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Loader2, Heart, ShieldAlert, Phone } from 'lucide-react';
import { clsx } from 'clsx';

interface Message {
  id: string;
  content: string;
  sender: 'USER' | 'AI';
  createdAt: string;
}

interface CrisisData {
  name: string;
  number: string;
  message: string;
}

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [crisis, setCrisis] = useState<CrisisData | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/chat');
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages');
    }
  };

  const sendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { 
      id: Date.now().toString(), 
      content: input, 
      sender: 'USER' as const, 
      createdAt: new Date().toISOString() 
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: currentInput }),
      });

      const data = await res.json();

      if (data.crisis) {
        setCrisis(data.helpline);
      }

      if (data.response) {
        const aiMessage = { 
          id: (Date.now() + 1).toString(), 
          content: data.response, 
          sender: 'AI' as const, 
          createdAt: new Date().toISOString() 
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (err) {
      console.error('Chat failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] md:h-[600px] bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden glass">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-primary">
            <Heart fill="currentColor" size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Serene Chat</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Online & Listening</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.length === 0 && !loading && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 gap-4 opacity-50">
            <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400">
              <MessageSquare size={32} />
            </div>
            <p className="max-w-[200px] text-sm font-medium">
              Start by saying "Hello" or sharing how you're feeling today.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={clsx(
              "flex flex-col max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
              msg.sender === 'USER' ? "ml-auto items-end" : "items-start"
            )}
          >
            <div className={clsx(
              "px-4 py-3 rounded-2xl text-sm leading-relaxed",
              msg.sender === 'USER' 
                ? "bg-primary text-white rounded-tr-none shadow-md shadow-emerald-200/50" 
                : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/50"
            )}>
              {msg.content}
            </div>
            <span className="text-[10px] text-slate-400 mt-1 px-1">
              {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-2">
            <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-200/50 flex items-center gap-2">
              <Loader2 className="animate-spin text-primary" size={16} />
              <span className="text-sm text-slate-500">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={sendMessage} className="p-4 border-t border-slate-100 bg-slate-50/50 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message here..."
          className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-inner"
        />
        <button 
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-200/50"
        >
          <Send size={20} />
        </button>
      </form>

      {/* Crisis Modal */}
      {crisis && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border-2 border-rose-100 text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
              <ShieldAlert size={40} />
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">You're Not Alone</h2>
              <p className="text-slate-600 leading-relaxed">
                {crisis.message}
              </p>
            </div>
            <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-2">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-widest">Immediate Support (India)</span>
              <div className="flex items-center justify-center gap-3 text-slate-900">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Phone size={20} />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg leading-none">{crisis.number}</div>
                  <div className="text-sm font-medium text-slate-500">{crisis.name} Helpline</div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setCrisis(null)}
              className="w-full py-4 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
            >
              Continue Chatting
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MessageSquare({ size }: { size: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
