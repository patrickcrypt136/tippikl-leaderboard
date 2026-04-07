"use client";

import { useState } from "react";
import { supabase } from "@/tib/supbase";
import Link from "next/link";

export default function JoinPage() {
  const [form, setForm] = useState({ name: "", username: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleJoin() {
    if (!form.name || !form.username) return;
    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.from("ambassadors").insert([
      { name: form.name, username: form.username.toLowerCase().replace(/\s/g, "") },
    ]);

    if (error) {
      setStatus("error");
      setErrorMsg(error.message.includes("unique") ? "Username already taken." : "Something went wrong.");
    } else {
      setStatus("success");
      setForm({ name: "", username: "" });
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "#0d0d1a", color: "#f0f0ff" }}>
      <div className="w-full max-w-md">
        {/* Nav */}
        <div className="text-center mb-10">
          <Link href="/" className="text-sm transition-colors" style={{ color: "#7c3aed" }}>
            ← Back to Leaderboard
          </Link>
          <div className="mt-6 flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-white"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              T
            </div>
          </div>
          <h1 className="text-4xl font-black mb-3">Join the Program</h1>
          <p style={{ color: "#6b7280" }}>
            Sign up as a Tippikl ambassador and earn points by posting about Tippikl on X.
          </p>
        </div>

        {/* Point guide */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { type: "Post", points: 1, icon: "✍️" },
            { type: "Thread", points: 2, icon: "🧵" },
            { type: "Video", points: 3, icon: "🎥" },
            { type: "Article", points: 3, icon: "📝" },
          ].map((item) => (
            <div key={item.type} className="text-center p-3 rounded-xl"
              style={{ background: "#111128", border: "1px solid #1e1e3a" }}>
              <div className="text-xl mb-1">{item.icon}</div>
              <div className="font-black" style={{ color: "#a78bfa" }}>+{item.points}</div>
              <div className="text-xs" style={{ color: "#6b7280" }}>{item.type}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-8 flex flex-col gap-4"
          style={{ background: "#111128", border: "1px solid #1e1e3a" }}>
          <input
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg px-4 py-3 text-sm focus:outline-none"
            style={{ background: "#0d0d1a", border: "1px solid #1e1e3a", color: "#f0f0ff" }}
          />
          <div>
            <input
              type="text"
              placeholder="Username (e.g. patrickcrypt)"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none"
              style={{ background: "#0d0d1a", border: "1px solid #1e1e3a", color: "#f0f0ff" }}
            />
            <p className="text-xs mt-1" style={{ color: "#4b5563" }}>
              This will be your public username on the leaderboard.
            </p>
          </div>

          {status === "error" && <p className="text-red-400 text-sm">{errorMsg}</p>}

          {status === "success" ? (
            <div className="text-center py-4">
              <div className="text-4xl mb-3">🎉</div>
              <p className="font-bold mb-2" style={{ color: "#a78bfa" }}>You're in!</p>
              <p className="text-sm mb-6" style={{ color: "#6b7280" }}>
                Start posting about Tippikl and submit your posts to earn points.
              </p>
              <Link href="/submit"
                className="inline-block px-6 py-3 text-sm font-medium rounded-lg text-white"
                style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
                Submit a Post →
              </Link>
            </div>
          ) : (
            <button
              onClick={handleJoin}
              disabled={status === "loading"}
              className="py-3 text-sm font-bold rounded-lg text-white transition-all disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              {status === "loading" ? "Joining..." : "Join Now →"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}