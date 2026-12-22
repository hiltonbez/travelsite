// The AiFundi badge on every sample site (instead of AiFundi's full header, which would steal the top of a full-screen
// deck). It says which package the site shows and what that costs, so nobody mistakes a sample for a template:
// on a visitor's first visit to a design (per browser session) it opens as a card ("This is the Enterprise package,
// R60,000 on TribeTravel", what it includes, Price it); closed, it stays a pill with the package and price.
// Shows on the demo agency's site only (SHOW_DESIGNS). The package comes from DESIGNS by the design's name.
import { useEffect, useState } from "react";
import { DESIGNS, SHOW_DESIGNS } from "@/lib/designs";
import { PACKAGES, rand, type Package } from "@/pricing/data";
import { SHOWCASE, type Feature } from "@/lib/showcase";

function packageOf(name: string): Package | undefined {
  const d = DESIGNS.find((x) => x.name === name);
  if (!d) return undefined;
  return d.collection ? PACKAGES.find((p) => p.id === "new") : PACKAGES.find((p) => p.href === d.path);
}

const font = "[font-family:'Instrument_Sans',Arial,sans-serif]";

export function DemoBadge({ name, tone = "dark" }: { name: string; tone?: "dark" | "light" }) {
  const p = packageOf(name);
  const key = `aifundi-badge:${name}`;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!p) return;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch { /* private mode: open it anyway */ }
    const t = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(t);
  }, [key, p]);
  // The feature whose slide is on screen ("Enterprise feature: Online deposits"), from the deck's address.
  const show = p ? SHOWCASE[p.id] : undefined;
  const [here, setHere] = useState<Feature | null>(null);
  useEffect(() => {
    if (!show) return;
    const look = () => setHere(location.pathname.replace(/\/$/, "") === show.home ? show.features.find((f) => location.hash === `#${f.slide}`) ?? null : null);
    look();
    document.addEventListener("deck:slide", look);
    return () => document.removeEventListener("deck:slide", look);
  }, [show]);
  // On phones the pill would cover the bottom of every slide, so it shrinks to a small price tag ("R60k"), opening
  // out for a few seconds on arrival and whenever a feature's slide comes up.
  const [wide, setWide] = useState(true);
  useEffect(() => {
    setWide(true);
    const t = window.setTimeout(() => setWide(false), 4000);
    return () => window.clearTimeout(t);
  }, [here]);
  if (!SHOW_DESIGNS) return null;

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(key, "seen"); } catch { /* ignore */ }
  };
  const dark = tone === "dark";
  const priceIt = p ? `/packages?pkg=${p.id}#builder` : "/packages";
  const from = p?.from ? "from " : "";
  const phoneHide = wide ? "" : "max-[860px]:hidden";
  /** On the design's home deck a feature link moves the deck (it handles "#id" links); elsewhere it loads the home. */
  const featureHref = (f: Feature) =>
    show && typeof location !== "undefined" && location.pathname.replace(/\/$/, "") === show.home ? `#${f.slide}` : `${show?.home}#${f.slide}`;

  return (
    <>
      {open && p ? (
        <div data-deck-ignore role="dialog" aria-modal="false" aria-labelledby="aifundi-badge-title"
          className={`fixed z-[71] left-3 right-3 bottom-[118px] min-[861px]:left-auto min-[861px]:right-[14px] min-[861px]:bottom-[130px] min-[861px]:w-[400px] max-h-[calc(100svh-150px)] min-[861px]:max-h-[calc(100svh-150px)] overflow-auto bg-[#04222F] text-white p-5 min-[861px]:p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)] ring-1 ring-white/15 text-left ${font}`}>
          <button type="button" onClick={close} aria-label="Close and explore the site"
            className="absolute right-2 top-2 h-11 w-11 text-[22px] leading-none text-white/70 hover:text-white">×</button>
          <p className="text-[12px] font-semibold uppercase tracking-[.14em] text-[#6FC3D6]">AiFundi sample site</p>
          <h2 id="aifundi-badge-title" className="mt-2 pr-8 text-[24px] font-medium leading-[1.1] tracking-[-0.02em] text-white">
            This is the {p.name} package.
          </h2>
          <p className="mt-3 text-[15px] text-white/90">
            <b className="text-[30px] font-medium tracking-[-0.03em] text-white tabular-nums">{from}{rand(p.tribe)}</b> on TribeTravel
          </p>
          <p className="mt-1 text-[13px] text-white/65">
            {from}{rand(p.other)} for other businesses{p.monthly ? ` · plus ${rand(p.monthly)} a month to run` : ""}
          </p>
          {show ? (
            <>
              <p className="mt-4 text-[13px] leading-[1.45] text-white/70">
                Every package from {rand(PACKAGES[0]!.tribe)} has the AI concierge, enquiry forms into Tribe and live supplier pricing. What {p.name} adds, on this site:
              </p>
              <ul className="mt-2 flex flex-col border-t border-white/15">
                {show.features.map((f) => (
                  <li key={f.label} className="border-b border-white/15">
                    <a href={featureHref(f)} onClick={close} className="group flex min-h-11 items-center justify-between gap-3 py-2 !text-white !no-underline">
                      <span className="flex flex-col">
                        <span className="text-[14px] font-medium">{f.label}</span>
                        <span className="text-[12px] text-white/60 max-[860px]:hidden">{f.what}</span>
                      </span>
                      <span aria-hidden="true" className="text-[#6FC3D6] transition-transform group-hover:translate-x-1">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-3 text-[14px] leading-[1.45] text-white/85">{p.summary}</p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={close} className="min-h-11 bg-white px-4 text-[14px] font-medium !text-[#04222F] hover:bg-[#E9F0F2]">Explore the site</button>
            <a href={priceIt} className="inline-flex min-h-11 items-center px-4 text-[14px] font-medium !text-white !no-underline ring-1 ring-inset ring-white/40 hover:ring-white">Price it</a>
            <a href="/designs/studio" className="inline-flex min-h-11 items-center px-2 text-[14px] font-medium !text-white/80 underline underline-offset-4 hover:!text-white">All packages</a>
          </div>
        </div>
      ) : null}
      <div
        data-deck-ignore
        className={`fixed bottom-[70px] right-[8px] min-[861px]:bottom-[78px] min-[861px]:right-[14px] z-[70] flex items-center gap-1 rounded-full border px-1.5 py-1 text-[13px] font-semibold shadow-[0_10px_30px_-12px_rgba(4,34,47,.5)] backdrop-blur ${font} ${
          dark ? "border-white/15 bg-[#04222F]/85 text-white" : "border-[#04222F]/10 bg-white/90 text-[#04222F]"
        }`}
      >
        <a href="/designs/studio" className={`${phoneHide} rounded-full px-2.5 py-1.5 !no-underline opacity-80 hover:opacity-100 ${dark ? "!text-white" : "!text-[#04222F]"}`} aria-label={`Sample design ${name}: back to all designs`}>
          ←<span className="sr-only"> All designs</span>
        </a>
        {p ? (
          <button type="button" onClick={() => (open ? close() : setOpen(true))} aria-expanded={open}
            className={`min-h-[40px] rounded-full px-2.5 py-1.5 ${dark ? "text-white" : "text-[#04222F]"} hover:opacity-100`}>
            <span className={phoneHide}>
              {here ? <><span className={dark ? "text-[#6FC3D6]" : "text-[#00728F]"}>★</span> {p.name} feature: {here.label}</> : <>{p.name} package · {from}{rand(p.tribe)}</>}
            </span>
            {wide ? null : (
              <span className="min-[861px]:hidden" aria-label={`${p.name} package, ${from}${rand(p.tribe)}: what it includes`}>
                {here ? "★ " : ""}{from ? "from " : ""}R{p.tribe / 1000}k
              </span>
            )}
          </button>
        ) : (
          <span className="px-1.5">{name}</span>
        )}
        <a href={priceIt} className={`${phoneHide} whitespace-nowrap rounded-full px-3 py-1.5 !no-underline ${dark ? "!bg-white !text-[#04222F]" : "!bg-[#04222F] !text-white"}`}>
          Price it
        </a>
      </div>
    </>
  );
}
