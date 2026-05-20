'use client'

import { useState, useEffect } from 'react';
import { formatStandup } from './action';
import {
  Copy,
  Check,
  Loader2,
  Send,
  Sun,
  Moon,
  Sparkles,
  Terminal,
  User,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export default function StandupPage() {
  const [loading, setLoading] = useState(false);
  const [formattedMsg, setFormattedMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Theme state initialized to a safe default. In useEffect we sync with actual class on document
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hasDarkClass = document.documentElement.classList.contains('dark');
    setTheme(hasDarkClass ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(formattedMsg);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get('name') as string,
      yesterday: formData.get('yesterday') as string,
      doing: formData.get('doing') as string,
      blockers: formData.get('blockers') as string,
      tone: formData.get('tone') as string,
    };

    // Validation
    if (!data.name || !data.yesterday || !data.doing || !data.blockers) {
      setError("Please fill in all fields before submitting.");
      setLoading(false);
      return;
    }

    try {
      const result = await formatStandup(data);
      setFormattedMsg(result);
    } catch (err) {
      setError("Something went wrong with the AI formatting. Please check your API key.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 theme-transition relative overflow-hidden flex flex-col font-sans">

      {/* Decorative background glow blobs */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-linear-to-b from-blue-500/5 to-transparent dark:from-blue-600/5 pointer-events-none -z-10" />
      <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[45%] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/5 dark:bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Header Bar */}
      <header className="w-full max-w-2xl mx-auto px-4 pt-6 pb-2 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="bg-linear-to-tr from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 p-2 rounded-xl shadow-lg shadow-blue-500/20 dark:shadow-none flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight bg-linear-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Standup.AI
            </span>
            <span className="text-[9px] uppercase tracking-wider font-semibold bg-blue-100/80 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded-md ml-1.5 align-middle">
              V2
            </span>
          </div>
        </div>

        {/* Premium Theme Toggle Button */}
        {mounted && (
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm dark:shadow-none hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer relative overflow-hidden group select-none"
          >
            <div className="w-4.5 h-4.5 relative flex items-center justify-center">
              {theme === 'dark' ? (
                <Sun className="w-4.5 h-4.5 text-amber-500 animate-in spin-in-90 duration-300" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-600 animate-in spin-in-90 duration-300" />
              )}
            </div>
          </button>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 md:py-12 z-10 flex flex-col justify-start">

        {/* Intro */}
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-linear-to-b from-slate-950 to-slate-800 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
            Team Standup Form
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium">
            Generate AI-formatted Slack updates in seconds.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl shadow-xl dark:shadow-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 md:p-8 space-y-6 theme-transition">

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Your Name
                </label>
                <input
                  name="name"
                  required
                  placeholder="e.g. Alex"
                  className="w-full p-3 border border-slate-300 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-550 focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 outline-hidden transition-all duration-250"
                />
              </div>

              {/* Tone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Tone Style
                </label>
                <select
                  name="tone"
                  className="w-full p-3 border border-slate-300 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 outline-hidden transition-all duration-250 cursor-pointer"
                >
                  <option value="Professional" className="bg-white dark:bg-slate-900">Professional</option>
                  <option value="Casual & Friendly" className="bg-white dark:bg-slate-900">Casual & Friendly</option>
                  <option value="Short & Punchy" className="bg-white dark:bg-slate-900">Short & Punchy</option>
                  <option value="Detailed" className="bg-white dark:bg-slate-900">Detailed</option>
                </select>
              </div>
            </div>

            {/* Yesterday */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                What did you do yesterday?
              </label>
              <textarea
                name="yesterday"
                required
                rows={3}
                placeholder="Fixed the navigation bug and updated docs..."
                className="w-full p-3 border border-slate-300 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-550 focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 outline-hidden transition-all duration-250 resize-none"
              />
            </div>

            {/* Today */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                What are you doing today?
              </label>
              <textarea
                name="doing"
                required
                rows={3}
                placeholder="Implementing the new API endpoints..."
                className="w-full p-3 border border-slate-300 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-550 focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 outline-hidden transition-all duration-250 resize-none"
              />
            </div>

            {/* Blockers */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 dark:text-amber-450" />
                Any blockers?
              </label>
              <textarea
                name="blockers"
                required
                rows={2}
                placeholder="Waiting for PR review on #104 / None"
                className="w-full p-3 border border-slate-300 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-550 focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 outline-hidden transition-all duration-250 resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-250 dark:border-red-900/40 text-red-650 dark:text-red-400 text-sm font-semibold flex items-center gap-2 animate-in fade-in duration-200">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Button */}
            <button
              disabled={loading}
              type="submit"
              className={`w-full font-bold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
  ${theme === 'dark'
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg shadow-blue-900/30"
                  : "bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 hover:border-slate-400 shadow-md shadow-slate-200"
                }
  disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{loading ? "Formatting standup..." : "Generate Standup Message"}</span>
            </button>

          </form>
        </div>

        {/* Output Section */}
        {formattedMsg && (
          <div
            className={`mt-8 rounded-2xl shadow-2xl overflow-hidden border transition-all duration-300 animate-in fade-in slide-in-from-bottom-4
    ${theme === 'dark'
                ? "bg-slate-900 border-slate-800 shadow-black/40"
                : "bg-white border-slate-200 shadow-slate-300/40"
              }`}
          >

            {/* Header */}
            <div
              className={`px-4 py-3.5 flex items-center justify-between border-b transition-all duration-300
      ${theme === 'dark'
                  ? "bg-slate-950 border-slate-800"
                  : "bg-slate-100 border-slate-200"
                }`}
            >

              {/* Left */}
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 opacity-80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 opacity-80" />

                <span
                  className={`text-xs font-semibold ml-2 flex items-center gap-1.5
          ${theme === 'dark'
                      ? "text-slate-400"
                      : "text-slate-600"
                    }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Slack Message Preview
                </span>
              </div>

              {/* Copy Button */}
              <button
                onClick={copyToClipboard}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-200 border active:scale-95 cursor-pointer
        ${theme === 'dark'
                    ? "text-slate-300 hover:text-white border-transparent hover:bg-slate-800 hover:border-slate-700"
                    : "text-slate-700 hover:text-slate-900 border-transparent hover:bg-slate-200 hover:border-slate-300"
                  }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Update</span>
                  </>
                )}
              </button>
            </div>

            {/* Content */}
            <div
              className={`p-5 md:p-6 transition-all duration-300
      ${theme === 'dark'
                  ? "bg-slate-900"
                  : "bg-slate-50"
                }`}
            >
              <pre
                className={`whitespace-pre-wrap font-mono text-sm leading-relaxed p-5 rounded-xl overflow-x-auto border transition-all duration-300
        ${theme === 'dark'
                    ? "bg-slate-950 text-emerald-400 border-slate-800"
                    : "bg-white text-slate-800 border-slate-200 shadow-inner"
                  }`}
              >
                {formattedMsg}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-slate-400 dark:text-slate-600 font-semibold tracking-wide">
        Powered by Next.js & Gemini AI • Standup.AI
      </footer>
    </div>
  );
}