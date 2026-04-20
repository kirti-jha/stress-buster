import ChatBox from '@/components/chat/ChatBox';

export default function ChatPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Emotional Support Chat</h1>
        <p className="text-slate-500">
          Share your thoughts anonymously. Our AI companion is here to listen and support you.
        </p>
      </div>
      
      <ChatBox />
      
      <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex gap-3 text-sm text-blue-700">
        <span className="text-lg">💡</span>
        <p>
          <strong>Tip:</strong> Try describing how you feel in one word, or tell a story about your day. There is no right or wrong way to talk.
        </p>
      </div>
    </div>
  );
}
