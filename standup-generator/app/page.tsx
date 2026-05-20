'use client'

import { useState } from 'react';
import { formatStandup } from './action';
import { Copy, Check, Loader2, Send } from 'lucide-react';

export default function StandupPage() {
  const [loading, setLoading] = useState(false);
  const [formattedMsg, setFormattedMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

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
    <main className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Team Standup Form
          </h1>

          <p className="text-slate-600 mt-3 text-lg">
            Generate AI-formatted Slack updates in seconds.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Your Name
              </label>

              <input
                name="name"
                required
                placeholder="e.g. Alex"
                className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>

            {/* Tone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tone
              </label>

              <select
                name="tone"
                className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="Professional">Professional</option>
                <option value="Casual & Friendly">Casual & Friendly</option>
                <option value="Short & Punchy">Short & Punchy</option>
                <option value="Detailed">Detailed</option>
              </select>
            </div>

            {/* Yesterday */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                What did you do yesterday?
              </label>

              <textarea
                name="yesterday"
                required
                rows={3}
                placeholder="Fixed the navigation bug and updated docs..."
                className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
              />
            </div>

            {/* Today */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                What are you doing today?
              </label>

              <textarea
                name="doing"
                required
                rows={3}
                placeholder="Implementing the new API endpoints..."
                className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
              />
            </div>

            {/* Blockers */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Any blockers?
              </label>

              <textarea
                name="blockers"
                required
                rows={2}
                placeholder="Waiting for PR review on #104 / None"
                className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm font-medium">
                {error}
              </p>
            )}

            {/* Button */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5" />
              ) : (
                <Send className="w-4 h-4" />
              )}

              {loading ? "Formatting..." : "Generate Standup Message"}
            </button>

          </form>
        </div>

        {/* Output Section */}
        {formattedMsg && (
          <div className="bg-slate-900 rounded-2xl p-6 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-3">

              <h2 className="text-slate-200 font-semibold">
                Slack Message Preview
              </h2>

              <button
                onClick={copyToClipboard}
                className="text-slate-400 hover:text-white flex items-center gap-2 text-sm transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}

                {copied ? "Copied!" : "Copy to Clipboard"}
              </button>
            </div>

            <pre className="text-blue-100 whitespace-pre-wrap font-sans leading-relaxed text-sm md:text-base">
              {formattedMsg}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}