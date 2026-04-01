"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch (err) {
      setError("Failed to get response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-400 mb-2">📐 Ai Sat Act</h1>
          <p className="text-gray-400">AI-powered educational tool</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Describe what you need</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:border-zinc-500 focus:outline-none"
              rows={5}
              placeholder="Enter your question or topic..."
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-600 hover:bg-zinc-700 disabled:bg-zinc-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
        {error && <div className="text-red-400 mb-4">{error}</div>}
        {output && (
          <div className="bg-gray-900 border border-zinc-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-zinc-300 mb-4">Output</h2>
            <div className="prose prose-invert prose-zinc max-w-none">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
