import Link from 'next/link';
import { Shield, Sparkles, Heart, ArrowRight } from 'lucide-react';
import CommunityPreview from '@/components/community/CommunityPreview';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 py-8 animate-in fade-in duration-700">
      {/* Main Content Area */}
      <div className="lg:col-span-3 flex flex-col gap-16">
        {/* Hero Section */}
        <section className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          <div className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2 animate-bounce w-fit">
            <Sparkles size={16} />
            <span>Your safe space is ready</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-2xl">
            Quiet your mind, <span className="text-primary italic">find your peace.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            SereneMind offers anonymous emotional support and simple tools to help you navigate your feelings, one step at a time.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-4">
            <Link href="/chat" className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200/50 flex items-center gap-2">
              Talk to Someone <ArrowRight size={20} />
            </Link>
            <Link href="/mood" className="bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-primary hover:text-primary transition-all">
              Track My Mood
            </Link>
          </div>
        </section>

        {/* Philosophy Quotes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-[2.5rem] border border-slate-100 flex flex-col justify-center gap-2 relative overflow-hidden group">
            <span className="text-primary/10 absolute -right-4 -bottom-4 font-serif text-8xl italic select-none group-hover:scale-110 transition-transform duration-700">“</span>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight">
              “Speak freely. <br/>No names. <span className="text-primary italic">No judgment.</span>”
            </h3>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Our Promise</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50/30 to-white p-8 rounded-[2.5rem] border border-emerald-100/50 flex flex-col justify-center gap-2 relative overflow-hidden group">
            <span className="text-emerald-500/10 absolute -right-4 -bottom-4 font-serif text-8xl italic select-none group-hover:scale-110 transition-transform duration-700">“</span>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight">
              “Talk without fear. <br/><span className="text-emerald-600 italic">Feel</span> without filters.”
            </h3>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400/70">Our Philosophy</p>
          </div>
        </section>

        {/* Features */}
        <section className="grid md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<Shield className="text-blue-500" size={28} />}
            title="Fully Anonymous"
            description="Speak your truth without fear. No accounts required."
          />
          <FeatureCard 
            icon={<Heart className="text-rose-500" size={28} />}
            title="AI Support"
            description="Our empathetic AI is trained to listen and guide."
          />
          <FeatureCard 
            icon={<Shield className="text-emerald-500" size={28} />}
            title="Safe Space"
            description="Built-in safety checks for difficult times."
          />
        </section>

        {/* Safety Note */}
        <section className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold">Privacy is our priority.</h2>
              <p className="text-slate-400 text-lg">
                We do not store personally identifiable information. Your sessions are yours alone.
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-1">100%</div>
              <div className="text-sm text-slate-300 uppercase tracking-widest">Confidential</div>
            </div>
          </div>
          {/* Background blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
        </section>
      </div>

      {/* Side Rail - Community Buzz */}
      <div className="lg:col-span-1">
        <div className="hidden lg:block">
          <CommunityPreview />
        </div>
        
        <div className="lg:hidden mt-8">
          <CommunityPreview />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
      <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
