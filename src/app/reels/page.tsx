import type { Metadata } from "next";
import Link from "next/link";
import { publishedReels } from "@/data/reels";
import { ReelCard } from "@/components/Reels/ReelCard";

export const metadata: Metadata = {
  title: "AI, Explained Simply | Vaidy",
  description: "Short visual explanations of agents, evals, tools, and how LLMs work. One clear idea at a time.",
};

export default function ReelsPage() {
  const categories = [...new Set(publishedReels.map((reel) => reel.category))];
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <Link href="/" className="text-sm text-[var(--text-primary)] hover:underline">← vaidy.ai</Link>
        <div className="mt-8 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[var(--accent-purple)]">Short visual lessons</p>
          <h1 className="font-display mt-4 text-4xl font-bold text-[var(--text-white)] md:text-6xl">AI, Explained Simply</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">Agents, evals, tools, and how LLMs work. One clear idea at a time.</p>
          <a href="https://www.instagram.com/ai.simple.reels" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-lg border border-[var(--text-primary)] px-6 py-3 font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]">@ai.simple.reels ↗</a>
        </div>
        {categories.map((category) => (
          <section key={category} className="mt-16 border-t border-[var(--border-color)] pt-10">
            <h2 className="font-display text-2xl font-bold text-[var(--text-white)]">{category}</h2>
            <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {publishedReels.filter((reel) => reel.category === category).map((reel) => <ReelCard key={reel.id} reel={reel} />)}
            </div>
          </section>
        ))}
      </section>
    </main>
  );
}
