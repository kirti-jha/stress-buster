import Link from 'next/link';
import { Heart, MessageSquare, LineChart, Home, Smile, Users2, Mail } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 md:top-0 md:bottom-auto md:border-b md:border-t-0 z-50 glass">
      <div className="max-w-7xl mx-auto flex justify-around md:justify-between items-center">
        <Link href="/" className="hidden md:flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <Heart fill="currentColor" size={24} />
          <span>SereneMind</span>
        </Link>
        
        <div className="flex items-center gap-6 md:gap-8">
          <NavLink href="/" icon={<Home size={22} />} label="Home" />
          <NavLink href="/chat" icon={<MessageSquare size={22} />} label="Chat" />
          <NavLink href="/community" icon={<Users2 size={22} />} label="Circle" />
          <NavLink href="/messages" icon={<Mail size={22} />} label="Inbox" />
          <NavLink href="/mood" icon={<Smile size={22} />} label="Track" />
          <NavLink href="/dashboard" icon={<LineChart size={22} />} label="Stats" />
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary transition-colors group">
      <div className="group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-[10px] md:text-xs font-medium uppercase tracking-wider">{label}</span>
    </Link>
  );
}
