import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>SynthFlow AI</span>
        </div>

        <p>© {new Date().getFullYear()} SynthFlow Inc. All rights reserved.</p>

        <div className="flex items-center gap-6">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Privacy</a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">Terms</a>
          <a href="#waitlist" className="hover:text-indigo-600 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
