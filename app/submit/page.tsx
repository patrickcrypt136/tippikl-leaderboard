"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/tib/supbase";
import Link from "next/link";

type Ambassador = {
  id: string;
  name: string;
  username: string;
};

const POST_TYPES = [
  { label: "Post", value: "post", points: 1, description: "A regular X/Twitter post" },
  { label: "Thread", value: "thread", points: 2, description: "A thread about Tippikl" },
  { label: "Video", value: "video", points: 3, description: "A video post or reel" },
  { label: "Article", value: "article", points: 3, description: "A blog post or article" },
];

export default function SubmitPage() {
  const [ambassadors, setAmbassadors] = useState<Ambassador[]>([]);
  const [form, setForm] = useState({
    ambassador_id: "",
    post_url: "",
    post_type: "post",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    fetchAmbassadors();
  }, []);

  async function fetchAmbassadors() {
    const { data } = await supabase
      .from("ambassadors")
      .select("id, name, username")
      .order("name");
    setAmbassadors(data || []);
  }

  const selectedType = POST_TYPES.find((t) => t.value === form.post_type)!;

  async function handleSubmit() {
    if (!form.ambassador_id || !form.post_url) return;
    setStatus("loading");

    const { error } = await supabase.from("submissions").insert([
      {
        ambassador_id: form.ambassador_id,
        post_url: form.post_url,
        points_value: selectedType.points,
        status: "pending",
      },
    ]);

    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      setForm({ ambassador_id: "", post_url: "", post_type: "post" });
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="text-blue-400 text-sm hover:underline">
            ← Back to Leaderboard
          </Link>
          <h1 className="text-4xl font-bold mt-6 mb-3">Submit a Post</h1>
          <p className="text-gray-400">Share your Tippikl content to earn points.</p>
        </div>

        {/* Point values */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {POST_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => setForm({ ...form, post_type: type.value })}
              className="flex flex-col items-center p-3 rounded-xl border transition-all"
              style={{
                background: form.post_type === type.value ? "#1d4ed8" : "#111827",
                borderColor: form.post_type === type.value ? "#3b82f6" : "#374151",
              }}>
              <span className="text-lg font-black" style={{ color: form.post_type === type.value ? "#fff" : "#60a5fa" }}>
                +{type.points}
              </span>
              <span className="text-xs font-medium mt-1" style={{ color: form.post_type === type.value ? "#fff" : "#9ca3af" }}>
                {type.label}
              </span>
            </button>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col gap-4">
          <p className="text-xs text-gray-400 -mt-2 mb-2">
            Selected: <span className="text-blue-400 font-medium">{selectedType.label}</span> — {selectedType.description} (+{selectedType.points} point{selectedType.points > 1 ? "s" : ""})
          </p>

          <div>
            <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Your Username</label>
            <select
              value={form.ambassador_id}
              onChange={(e) => setForm({ ...form, ambassador_id: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 focus:outline-none focus:border-gray-500">
              <option value="">Select your username</option>
              {ambassadors.map((a) => (
                <option key={a.id} value={a.id}>@{a.username} — {a.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase tracking-widest mb-2 block">Post URL</label>
            <input
              type="url"
              placeholder="https://x.com/yourpost..."
              value={form.post_url}
              onChange={(e) => setForm({ ...form, post_url: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500"
            />
          </div>

          {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Try again.</p>}
          {status === "success" && (
            <div className="text-center py-4">
              <p className="text-green-400 font-medium mb-2">Submitted! 🎉</p>
              <p className="text-gray-400 text-sm">Your post is under review. Points will be added once approved.</p>
            </div>
          )}

          {status !== "success" && (
            <button
              onClick={handleSubmit}
              disabled={status === "loading"}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors">
              {status === "loading" ? "Submitting..." : `Submit for +${selectedType.points} point${selectedType.points > 1 ? "s" : ""}`}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}