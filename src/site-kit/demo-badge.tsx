// The small AiFundi mark on every sample site (instead of AiFundi's full header, which would steal the top of a
// full-screen deck): back to the designs, and price this one. Shows on the demo agency's site only (SHOW_DESIGNS).
import { SHOW_DESIGNS } from "@/lib/designs";

export function DemoBadge({ name, tone = "dark" }: { name: string; tone?: "dark" | "light" }) {
  if (!SHOW_DESIGNS) return null;
  const dark = tone === "dark";
  return (
    <div
      data-deck-ignore
      className={`fixed bottom-[70px] right-[12px] min-[861px]:bottom-[10px] min-[861px]:right-[14px] z-[70] flex items-center gap-1 rounded-full border px-1.5 py-1 text-[12px] font-semibold shadow-[0_10px_30px_-12px_rgba(4,34,47,.5)] backdrop-blur [font-family:'Instrument_Sans',Arial,sans-serif] ${
        dark ? "border-white/15 bg-[#04222F]/85 text-white" : "border-[#04222F]/10 bg-white/90 text-[#04222F]"
      }`}
    >
      <a href="/designs/studio" className={`rounded-full px-2.5 py-1.5 !no-underline opacity-80 hover:opacity-100 ${dark ? "!text-white" : "!text-[#04222F]"}`} aria-label={`Sample design ${name}: back to all designs`}>
        ← {name}
      </a>
      <a href="/packages" className={`rounded-full px-3 py-1.5 !no-underline ${dark ? "!bg-white !text-[#04222F]" : "!bg-[#04222F] !text-white"}`}>
        Price it
      </a>
    </div>
  );
}
