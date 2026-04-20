import MoodPicker from '@/components/mood/MoodPicker';

export default function MoodPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Mood Tracker</h1>
        <p className="text-slate-500">
          Taking a moment to check in with yourself is a powerful act of self-care.
        </p>
      </div>
      
      <MoodPicker />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="bg-slate-100/50 p-6 rounded-3xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-2">Why track mood?</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Spotting patterns in your emotions can help you understand what triggers certain feelings and what activities help you feel better.
          </p>
        </div>
        <div className="bg-slate-100/50 p-6 rounded-3xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-2">Privacy focus</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your mood data is tied to your anonymous session ID. No one else has access to your personal reflections.
          </p>
        </div>
      </div>
    </div>
  );
}
