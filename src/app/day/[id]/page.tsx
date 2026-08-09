"use client";

import { useState, use } from "react";
import Link from "next/link";
import mockData from "@/data/mockData.json";
import { ArrowLeft, CheckCircle2, Code2, Share2, Send } from "lucide-react";

export default function DayPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const dayId = resolvedParams.id;

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (githubUrl && linkedinUrl) {
      setIsSubmitted(true);
    }
  };

  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-slate-950 text-white p-4 space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <Link href="/dashboard" className="p-1 text-slate-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
          Challenge Day {dayId}
        </span>
        <div className="w-5" />
      </div>

      {/* Task Details Card */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
        <h1 className="text-lg font-bold">{mockData.todayTask.title}</h1>
        <p className="text-xs text-slate-300 leading-relaxed">
          {mockData.todayTask.description}
        </p>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase">
            Deliverables:
          </span>
          {mockData.todayTask.deliverables.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-2 text-xs text-slate-300"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Proof of Work Submission Form */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Submit Proof of Work
        </h2>

        {isSubmitted ? (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center space-y-1">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
            <p className="text-xs font-bold text-emerald-400">
              Day {dayId} Verified!
            </p>
            <p className="text-[10px] text-slate-400">
              Your streak has been updated.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                <Code2 className="w-3.5 h-3.5" /> GitHub Commit / Repo URL
              </label>
              <input
                type="url"
                required
                placeholder="https://github.com/user/repo/commit/..."
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                <Share2 className="w-3.5 h-3.5 text-blue-400" /> LinkedIn Post
                URL
              </label>
              <input
                type="url"
                required
                placeholder="https://linkedin.com/posts/..."
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition mt-2"
            >
              <Send className="w-3.5 h-3.5" /> Submit Work
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
