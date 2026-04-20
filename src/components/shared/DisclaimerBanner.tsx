import { AlertCircle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border-y border-amber-200 py-2 px-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-amber-800 text-sm md:text-base font-medium">
        <AlertCircle size={18} className="shrink-0" />
        <p className="text-center">
          SereneMind is for emotional support only and is **not a substitute for professional mental health care**.
        </p>
      </div>
    </div>
  );
}
