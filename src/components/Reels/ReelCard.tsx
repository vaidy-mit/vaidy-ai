import Image from "next/image";
import type { Reel } from "@/data/reels";

export function ReelCard({ reel }: { reel: Reel }) {
  return (
    <a
      href={reel.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,255,159,0.16)]"
      style={{ ["--reel-accent" as string]: reel.accent }}
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-[var(--bg-terminal)]">
        <Image src={reel.thumb} alt={reel.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transform-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
        <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-xs font-bold text-[var(--reel-accent)]">{reel.id}</span>
        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/70 text-white transition-transform group-hover:scale-110 motion-reduce:transform-none" aria-hidden="true">▶</span>
      </div>
      <div className="p-4">
        <span className="inline-block rounded px-2 py-1 text-[11px] uppercase tracking-wide" style={{ color: reel.accent, backgroundColor: "rgba(255,255,255,0.06)" }}>{reel.category}</span>
        <h3 className="mt-3 text-base font-semibold leading-snug text-[var(--text-white)] group-hover:text-[var(--reel-accent)]">{reel.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{reel.takeaway}</p>
        <span className="mt-3 inline-block text-sm text-[var(--reel-accent)]">Watch on Instagram ↗</span>
      </div>
    </a>
  );
}
