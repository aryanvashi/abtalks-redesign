import Link from 'next/link';
import mockData from '@/data/mockData.json';
import { Flame, Trophy, Calendar, ArrowRight, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user, todayTask } = mockData;
  const progressPercent = Math.round((user.completedDays / user.totalDays) * 100);

  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-slate-950 text-white p-4 space-y-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-lg font-bold">Welcome back, {user.name}! 👋</h1>
          <p className="text-xs text-slate-400">{user.track}</p>
        </div>
        <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
          <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
          <span className="text-xs font-bold text-amber-400">{user.currentStreak} Days</span>
        </div>
      </div>

      {/* Progress Metric Card */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400">Challenge Completion</span>
          <span className="font-bold text-amber-400">{progressPercent}%</span>
        </div>
        <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-slate-400 pt-1">
          <span>{user.completedDays} / {user.totalDays} Days Completed</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Trophy className="w-3 h-3 text-amber-400" /> Rank #{user.rank}
          </span>
        </div>
      </div>

      {/* Today's Task Prompt */}
      <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-900/50 border border-amber-500/30 rounded-2xl space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded">
            Day {todayTask.day} Task
          </span>
          <span className="text-xs text-slate-400">Due Tonight</span>
        </div>
        <h2 className="text-base font-bold text-white">{todayTask.title}</h2>
        <p className="text-xs text-slate-400 line-clamp-2">{todayTask.description}</p>
        
        <Link 
          href={`/day/${todayTask.day}`}
          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition"
        >
          Open Day {todayTask.day} Challenge <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Navigation Shortcut back to Landing */}
      <div className="text-center pt-4">
        <Link href="/" className="text-xs text-slate-500 underline">
          Back to Home Page
        </Link>
      </div>
    </main>
  );
}