import Link from 'next/link';
import { Flame, Code2, Award, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-slate-950 text-white p-4 flex flex-col justify-between">
      {/* Header */}
      <header className="flex justify-between items-center py-4 border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-lg text-amber-500">
          <Flame className="w-6 h-6 fill-amber-500" />
          <span>ABTalks</span>
        </div>
        <Link 
          href="/dashboard" 
          className="text-xs bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-full border border-slate-700"
        >
          Student Login
        </Link>
      </header>

      {/* Hero Section */}
      <section className="my-8 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
          <Flame className="w-3.5 h-3.5 fill-amber-400" /> 60-Day Coding Challenge
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight">
          Build consistency. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            Get hired in public.
          </span>
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          Commit code to GitHub daily. Share your proof of work on LinkedIn. Become visible to top recruiters.
        </p>
      </section>

      {/* Trust & Proof Cards */}
      <section className="space-y-3">
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
          <Code2 className="w-5 h-5 text-amber-400" />
          <span className="text-xs text-slate-300">1,200+ Active Students Building Today</span>
        </div>
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
          <Award className="w-5 h-5 text-amber-400" />
          <span className="text-xs text-slate-300">Daily GitHub & LinkedIn Streak Verification</span>
        </div>
      </section>

      {/* CTA Button */}
      <div className="mt-8 mb-4">
        <Link 
          href="/dashboard"
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 text-sm"
        >
          Start Challenge <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}