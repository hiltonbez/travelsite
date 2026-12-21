// Small pieces every Enterprise page shares: the section label, the live mark, masked headlines, counters that tick
// up when their slide arrives, and the POPIA consent line.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSlide } from "@/site-kit/deck";
import { BRAND } from "@/designs/shared";
import { brass, brassOnLight, label, soft, softOnLight } from "@/designs/enterprise/theme";

/** "01 — Live booking": the label each slide opens with, with a brass rule. */
export function Eyebrow({ n, children, light = false }: { n?: string | undefined; children: ReactNode; light?: boolean }) {
  return (
    <span data-b="" style={{ ["--i" as string]: 0 }} className={`flex items-center gap-4 ${label} ${light ? brassOnLight : brass}`}>
      {n && <span className="tabular-nums">{n}</span>}
      <span aria-hidden="true" className={`h-px w-10 ${light ? "bg-[#7E6440]" : "bg-[#B8996A]"}`} />
      <span>{children}</span>
    </span>
  );
}

/** A headline whose lines rise out of their masks, one after another, when the slide builds. */
export function Mask({ lines, as: Tag = "h2", className = "", start = 0 }: { lines: ReactNode[]; as?: "h1" | "h2" | "h3"; className?: string; start?: number }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="ent-mask">
          <span style={{ ["--i" as string]: start + i }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** A small steady mark for live data (no blinking, no glow). */
export function LiveDot({ light = false }: { light?: boolean }) {
  return (
    <span className="relative inline-flex h-2 w-2" aria-hidden="true">
      <span className={`ent-pulse absolute inset-0 rounded-full ${light ? "bg-[#7E6440]" : "bg-[#D6C09A]"}`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${light ? "bg-[#7E6440]" : "bg-[#D6C09A]"}`} />
    </span>
  );
}

/** A number that counts up from zero when its slide comes on screen. `to` is the number, `format` how to show it. */
export function Counter({ to, format = (n) => Math.round(n).toLocaleString("en-ZA"), ms = 1800 }: { to: number; format?: (n: number) => string; ms?: number }) {
  const { active } = useSlide();
  const [n, setN] = useState(to);
  const raf = useRef(0);
  useEffect(() => {
    if (!active) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    const t0 = performance.now() + 500;
    setN(0);
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      setN(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active, to, ms]);
  return <span className="tabular-nums">{format(n)}</span>;
}

/** A film that plays only while its slide is on screen (the poster stands in before and after). */
export function Film({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const { active } = useSlide();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    else v.pause();
  }, [active]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" className={className} />;
}

/** POPIA: consent before details are saved. */
export function Consent({ light = false }: { light?: boolean }) {
  return (
    <label className={`flex items-start gap-3 text-[12.5px] leading-relaxed ${light ? softOnLight : soft}`}>
      <input type="checkbox" required className={`mt-0.5 h-4 w-4 flex-none ${light ? "accent-[#7E6440]" : "accent-[#B8996A]"}`} />
      I agree that {BRAND.name} may use my details to plan and quote my trip (POPIA). We never share them with anyone else.
    </label>
  );
}

/** "Example data" — every illustrative figure on the site says so. */
export function Example({ light = false, children = "Example data" }: { light?: boolean; children?: ReactNode }) {
  return <span className={`border px-2.5 py-1 ${label} !text-[9.5px] max-[860px]:!text-[10.5px] ${light ? "border-[#161B22]/20 text-[#5D6068]" : "border-[#ECE6DA]/20 text-[#A39F95]"}`}>{children}</span>;
}

/** Phones only: the hint under a row of cards that scrolls sideways (see .ent-swipe in enterprise.css). */
export function SwipeHint({ light = false }: { light?: boolean }) {
  return <p aria-hidden="true" className={`hidden text-[11px] font-semibold uppercase tracking-[0.2em] max-[860px]:block ${light ? "text-[#5D6068]" : "text-[#A39F95]"}`}>Swipe for more →</p>;
}
