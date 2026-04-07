import { supabase } from "@/tib/supbase";
import Link from "next/link";

type Ambassador = {
  id: string;
  name: string;
  username: string;
  points: number;
};

async function getAmbassadors(): Promise<Ambassador[]> {
  const { data } = await supabase
    .from("ambassadors")
    .select("*")
    .order("points", { ascending: false });
  return data || [];
}

export default async function Home() {
  const ambassadors = await getAmbassadors();

  return (
    <main className="min-h-screen" style={{ background: "#0d0d1a", color: "#f0f0ff" }}>
      {/* Nav */}
      <nav className="px-6 py-4 flex justify-between items-center sticky top-0 z-10"
        style={{ background: "rgba(13,13,26,0.9)", borderBottom: "1px solid #1e1e3a", backdropFilter: "blur(10px)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm"
            style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
            T
          </div>
          <span className="font-bold text-lg tracking-tight">Tippikl</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: "#1e1e3a", color: "#7c3aed" }}>
            Ambassadors
          </span>
        </div>
        <div className="flex gap-3">
          <Link href="/submit"
            className="px-4 py-2 text-sm font-medium rounded-lg transition-all"
            style={{ background: "#1e1e3a", color: "#a78bfa" }}>
            Submit Post
          </Link>
          <Link href="/join"
            className="px-4 py-2 text-sm font-medium rounded-lg transition-all text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
            Join Program
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-medium mb-6"
            style={{ background: "#1e1e3a", color: "#a78bfa", border: "1px solid #2e2e5a" }}>
            🏆 Season 1 — Live Now
          </div>
          <h1 className="text-5xl font-black mb-4 tracking-tight">
            Ambassador <br />
            <span style={{ background: "linear-gradient(135deg, #7c3aed, #60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Leaderboard
            </span>
          </h1>
          <p className="text-lg" style={{ color: "#6b7280" }}>
            Post about Tippikl on X to earn points and climb the ranks.
          </p>
        </div>

        {/* Point system */}
        <div className="grid grid-cols-4 gap-3 mb-12">
          {[
            { type: "Post", points: 1, icon: "✍️" },
            { type: "Thread", points: 2, icon: "🧵" },
            { type: "Video", points: 3, icon: "🎥" },
            { type: "Article", points: 3, icon: "📝" },
          ].map((item) => (
            <div key={item.type} className="text-center p-3 rounded-xl"
              style={{ background: "#111128", border: "1px solid #1e1e3a" }}>
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="font-black text-lg" style={{ color: "#a78bfa" }}>+{item.points}</div>
              <div className="text-xs" style={{ color: "#6b7280" }}>{item.type}</div>
            </div>
          ))}
        </div>

        {/* Top 3 Podium */}
        {ambassadors.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-10">
            {/* 2nd */}
            <div className="flex flex-col items-center pt-8">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black mb-2"
                style={{ background: "#1e1e3a", border: "3px solid #6b7280" }}>
                {ambassadors[1].name.charAt(0)}
              </div>
              <p className="font-semibold text-sm text-center truncate w-full px-2">{ambassadors[1].name}</p>
              <p className="text-xs mb-2" style={{ color: "#6b7280" }}>@{ambassadors[1].username}</p>
              <p className="font-bold text-sm" style={{ color: "#9ca3af" }}>{ambassadors[1].points} pts</p>
              <div className="mt-3 w-full h-20 rounded-t-xl flex items-center justify-center text-2xl font-black"
                style={{ background: "linear-gradient(180deg, #374151, #1f2937)" }}>2</div>
            </div>

            {/* 1st */}
            <div className="flex flex-col items-center">
              <div className="text-3xl mb-1">👑</div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mb-2"
                style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)", border: "3px solid #a78bfa" }}>
                {ambassadors[0].name.charAt(0)}
              </div>
              <p className="font-semibold text-center truncate w-full px-2">{ambassadors[0].name}</p>
              <p className="text-xs mb-2" style={{ color: "#6b7280" }}>@{ambassadors[0].username}</p>
              <p className="font-bold" style={{ color: "#a78bfa" }}>{ambassadors[0].points} pts</p>
              <div className="mt-3 w-full h-28 rounded-t-xl flex items-center justify-center text-2xl font-black"
                style={{ background: "linear-gradient(180deg, #7c3aed, #4f46e5)" }}>1</div>
            </div>

            {/* 3rd */}
            <div className="flex flex-col items-center pt-12">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black mb-2"
                style={{ background: "#1e1e3a", border: "3px solid #92400e" }}>
                {ambassadors[2].name.charAt(0)}
              </div>
              <p className="font-semibold text-sm text-center truncate w-full px-2">{ambassadors[2].name}</p>
              <p className="text-xs mb-2" style={{ color: "#6b7280" }}>@{ambassadors[2].username}</p>
              <p className="font-bold text-sm" style={{ color: "#f59e0b" }}>{ambassadors[2].points} pts</p>
              <div className="mt-3 w-full h-14 rounded-t-xl flex items-center justify-center text-2xl font-black"
                style={{ background: "linear-gradient(180deg, #92400e, #78350f)" }}>3</div>
            </div>
          </div>
        )}

        {/* Full List */}
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #1e1e3a" }}>
          <div className="px-6 py-3 flex justify-between text-xs font-bold uppercase tracking-widest"
            style={{ background: "#111128", color: "#4b5563" }}>
            <span>Ambassador</span>
            <span>Points</span>
          </div>
          {ambassadors.length === 0 && (
            <div className="px-6 py-16 text-center" style={{ color: "#4b5563" }}>
              No ambassadors yet. Be the first to join!
            </div>
          )}
          {ambassadors.map((ambassador, index) => (
            <div key={ambassador.id}
              className="px-6 py-4 flex items-center justify-between transition-colors"
              style={{
                background: index % 2 === 0 ? "#0d0d1a" : "#111128",
                borderTop: "1px solid #1e1e3a"
              }}>
              <div className="flex items-center gap-4">
                <span className="text-xl font-black w-8 text-center"
                  style={{
                    color: index === 0 ? "#a78bfa" : index === 1 ? "#9ca3af" : index === 2 ? "#f59e0b" : "#374151"
                  }}>
                  {index + 1}
                </span>
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #7c3aed22, #4f46e522)", border: "1px solid #7c3aed44" }}>
                  {ambassador.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{ambassador.name}</p>
                  <p className="text-xs" style={{ color: "#4b5563" }}>@{ambassador.username}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black" style={{ color: "#a78bfa" }}>{ambassador.points}</p>
                <p className="text-xs" style={{ color: "#4b5563" }}>pts</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center p-8 rounded-2xl" style={{ background: "#111128", border: "1px solid #1e1e3a" }}>
          <h3 className="text-2xl font-black mb-2">Ready to climb the ranks?</h3>
          <p className="mb-6" style={{ color: "#6b7280" }}>Join the Tippikl ambassador program and earn points for every post.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/join"
              className="px-6 py-3 text-sm font-medium rounded-lg text-white transition-all"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              Join Now
            </Link>
            <Link href="/submit"
              className="px-6 py-3 text-sm font-medium rounded-lg transition-all"
              style={{ background: "#1e1e3a", color: "#a78bfa" }}>
              Submit a Post
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}