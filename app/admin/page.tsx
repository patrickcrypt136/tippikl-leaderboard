"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/tib/supbase";
import Link from "next/link";

type Submission = {
  id: string;
  ambassador_id: string;
  post_url: string;
  points_value: number;
  status: string;
  created_at: string;
  ambassadors: {
    name: string;
    username: string;
  };
};

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);

  const ADMIN_PASSWORD = "tippikl2024";

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      fetchSubmissions();
    } else {
      alert("Wrong password!");
    }
  }

  async function fetchSubmissions() {
    const { data } = await supabase
      .from("submissions")
      .select("*, ambassadors(name, username)")
      .order("created_at", { ascending: false });
    setSubmissions(data || []);
  }

  async function handleApprove(id: string, ambassadorId: string, points: number) {
    setLoading(true);
    
    const { error: updateError } = await supabase
      .from("submissions")
      .update({ status: "approved" })
      .eq("id", id);

    const { error: pointsError } = await supabase.rpc("add_points", {
      ambassador_id: ambassadorId,
      points_to_add: points,
    });

    if (updateError || pointsError) {
      alert("Error approving submission.");
    }

    fetchSubmissions();
    setLoading(false);
  }

  async function handleReject(id: string) {
    setLoading(true);
    await supabase.from("submissions").update({ status: "rejected" }).eq("id", id);
    fetchSubmissions();
    setLoading(false);
  }

  if (!authed) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
        <div className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-center">Admin Login</h1>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none"
          />
          <button
            onClick={handleLogin}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors">
            Login
          </button>
        </div>
      </main>
    );
  }

  const pending = submissions.filter((s) => s.status === "pending");
  const reviewed = submissions.filter((s) => s.status !== "pending");

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-400 text-sm">Review and approve ambassador submissions</p>
          </div>
          <Link href="/" className="text-blue-400 text-sm hover:underline">
            View Leaderboard →
          </Link>
        </div>

        {/* Pending */}
        <h2 className="text-lg font-semibold mb-4">
          Pending Submissions
          <span className="ml-2 bg-yellow-500 text-black text-xs px-2 py-0.5 rounded-full font-bold">
            {pending.length}
          </span>
        </h2>
        <div className="space-y-4 mb-12">
          {pending.length === 0 && (
            <p className="text-gray-500 text-sm">No pending submissions.</p>
          )}
          {pending.map((sub) => (
            <div key={sub.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <p className="font-semibold">{sub.ambassadors.name}</p>
                  <p className="text-gray-400 text-xs mb-3">@{sub.ambassadors.username}</p>
                  <a href={sub.post_url} target="_blank"
                    className="text-blue-400 text-sm hover:underline break-all">
                    {sub.post_url}
                  </a>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(sub.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleApprove(sub.id, sub.ambassador_id, sub.points_value)}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors">
                    ✓ Approve (+{sub.points_value}pts)
                  </button>
                  <button
                    onClick={() => handleReject(sub.id)}
                    disabled={loading}
                    className="bg-red-900 hover:bg-red-800 disabled:opacity-50 text-red-300 px-4 py-2 rounded-lg text-xs font-medium transition-colors">
                    ✕ Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reviewed */}
        <h2 className="text-lg font-semibold mb-4">Reviewed Submissions</h2>
        <div className="space-y-3">
          {reviewed.length === 0 && (
            <p className="text-gray-500 text-sm">No reviewed submissions yet.</p>
          )}
          {reviewed.map((sub) => (
            <div key={sub.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-sm">{sub.ambassadors.name}</p>
                <a href={sub.post_url} target="_blank"
                  className="text-blue-400 text-xs hover:underline">
                  {sub.post_url.slice(0, 50)}...
                </a>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                sub.status === "approved"
                  ? "bg-green-900 text-green-400"
                  : "bg-red-900 text-red-400"
              }`}>
                {sub.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}