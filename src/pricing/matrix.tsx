// The feature matrix: every package side by side, what it includes and what it costs. A table from laptop width up; on
// a phone or tablet, one package at a time with tabs, so nothing scrolls sideways.
import { useEffect, useRef, useState } from "react";
import { Check, Minus } from "lucide-react";
import { MATRIX, ORDER, PACKAGES, rand, type Package, type PackageId } from "@/pricing/data";
import { eyebrow, h2, muted, soft, wrap } from "@/pricing/theme";

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <span className="inline-flex h-7 w-7 items-center justify-center rounded-none bg-[#E9F0F2] text-[#00728F]" aria-label="Included"><Check className="h-4 w-4" strokeWidth={3} /></span>;
  if (v === false) return <span className="inline-flex h-7 w-7 items-center justify-center text-[#B9C7CC]" aria-label="Not included"><Minus className="h-4 w-4" /></span>;
  return <span className="text-[13px] font-medium text-[#04222F]">{v}</span>;
}

function Price({ p, tribe, dark }: { p: Package; tribe: boolean; dark?: boolean }) {
  const quiet = dark ? "text-[#B9C7CC]" : "text-[#5B6F76]";
  return (
    <div className="flex flex-col gap-1">
      <span className={`text-[13px] font-semibold ${quiet}`}>{p.from ? "from " : ""}once-off{tribe ? ", on TribeTravel" : ""}</span>
      <span className={`text-[26px] font-semibold leading-none tracking-[-0.02em] ${dark ? "text-white" : "text-[#04222F]"}`}>{rand(tribe ? p.tribe : p.other)}</span>
      <span className={`text-[12px] ${quiet}`}>
        {tribe ? <>Not on TribeTravel: <b className={dark ? "text-white" : "text-[#04222F]"}>{rand(p.other)}</b></>
          : <>On TribeTravel: <b className={dark ? "text-[#B9C7CC]" : "text-[#00728F]"}>{rand(p.tribe)}</b></>}
      </span>
    </div>
  );
}

function Head({ p, tribe, onPick }: { p: Package; tribe: boolean; onPick: (id: PackageId) => void }) {
  return (
    <div className={`relative flex h-full flex-col gap-3 rounded-none p-5 ${p.popular ? "bg-[#04222F] text-white" : "bg-[#F3F6F7]"}`}>
      {p.popular && <span className="absolute -top-3 left-5 rounded-none bg-[#00728F] px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-white">MOST CHOSEN</span>}
      <div>
        <div className={`text-[18px] font-semibold ${p.popular ? "text-white" : "text-[#04222F]"}`}>{p.name}</div>
        <p className={`mt-1 text-[13px] leading-snug ${p.popular ? "text-[#B9C7CC]" : soft}`}>{p.tagline}</p>
      </div>
      <Price p={p} tribe={tribe} dark={!!p.popular} />
      <div className="mt-auto flex flex-col gap-2">
        <button type="button" onClick={() => onPick(p.id)}
          className={`min-h-11 whitespace-nowrap rounded-none px-4 text-[14px] font-medium transition ${p.popular ? "bg-[#B9C7CC] text-[#04222F] hover:bg-white" : "bg-[#00728F] text-white hover:bg-[#053B50]"}`}>
          Build my quote
        </button>
        <a href={p.href} className={`text-center text-[13px] font-semibold underline-offset-4 hover:underline ${p.popular ? "text-[#B9C7CC]" : "text-[#00728F]"}`}>{p.id === "move" ? "See what we add" : p.id === "new" ? "Choose from 10 designs" : `See the ${p.design} design`}</a>
      </div>
      <p className={`border-t pt-3 text-[12px] ${p.popular ? "border-white/15 text-[#B9C7CC]" : `border-[#D6E1E4] ${muted}`}`}>
        Typical market price <b className={p.popular ? "text-white" : "text-[#04222F]"}>{p.market}</b>
      </p>
    </div>
  );
}

/** The slim package names that stay at the top of the screen once the big package cards scroll away. */
function StuckHead({ p, tribe }: { p: Package; tribe: boolean }) {
  return (
    <div className={`flex h-full flex-col items-center justify-center rounded-none px-2 py-2 shadow-[0_10px_24px_-14px_rgba(4,34,47,.45)] ${p.popular ? "bg-[#04222F] text-white" : "bg-white text-[#04222F] ring-1 ring-[#D6E1E4]"}`}>
      <span className="text-[15px] font-semibold leading-tight">{p.name}</span>
      <span className={`text-[12px] font-semibold ${p.popular ? "text-[#B9C7CC]" : "text-[#5B6F76]"}`}>{p.from ? "from " : ""}{rand(tribe ? p.tribe : p.other)}</span>
    </div>
  );
}

export function Matrix({ tribe, onPick }: { tribe: boolean; onPick: (id: PackageId) => void }) {
  const [focus, setFocus] = useState<PackageId>("pro");
  const fi = ORDER.indexOf(focus);
  const fp = PACKAGES[fi]!;
  // The slim names show only once the package cards have scrolled off the top
  const heads = useRef<HTMLTableRowElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = heads.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e!.isIntersecting && e!.boundingClientRect.top < 0), { rootMargin: "-170px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="compare" className={`${wrap} flex scroll-mt-28 flex-col gap-8`}>
      <div className="flex flex-col gap-3">
        <span className={eyebrow}>Compare the packages</span>
        <h2 className={h2}>What's in each package.</h2>
        <p className={`max-w-[60ch] text-[16px] ${soft}`}>Move to Tribe keeps the website you have; every other package is a new site and includes everything in the one before it. Every package comes with the AI Concierge.</p>
      </div>

      {/* Phone and tablet: one package at a time */}
      <div className="flex flex-col gap-4 lg:hidden">
        <div role="tablist" aria-label="Package" className="sticky top-[72px] z-20 -mx-1 grid grid-cols-3 gap-2 bg-[#F3F6F7] px-1 py-2 sm:grid-cols-5">
          {PACKAGES.map((p) => (
            <button key={p.id} type="button" role="tab" aria-selected={focus === p.id} onClick={() => setFocus(p.id)}
              className={`min-h-11 rounded-none px-3 text-[13px] font-medium transition ${focus === p.id ? "bg-[#04222F] text-white" : "bg-[#F3F6F7] text-[#04222F]"}`}>
              {p.name}
            </button>
          ))}
        </div>
        <Head p={fp} tribe={tribe} onPick={onPick} />
        {MATRIX.map((g) => (
          <div key={g.title} className="flex flex-col">
            <div className="py-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#00728F]">{g.title}</div>
            {g.rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-4 border-t border-[#D6E1E4] py-3">
                <div className="min-w-0"><div className="text-[14px] font-semibold text-[#04222F]">{r.label}</div><div className={`text-[12px] ${muted}`}>{r.hint}</div></div>
                <div className="shrink-0"><Cell v={r.cells[fi]!} /></div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Laptop and up: the full table */}
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-separate border-spacing-x-2">
          <caption className="sr-only">Features and prices of each website package</caption>
          <colgroup><col className="w-[22%]" /><col /><col /><col /><col /><col /></colgroup>
          <thead>
            <tr ref={heads}>
              <th scope="col" className="align-bottom"><span className="sr-only">Feature</span>
                <div className="flex flex-col gap-2 pb-2 text-left text-[13px] font-medium text-[#5B6F76]">Prices are once-off. AI tokens are R300 a month on every package; other monthly costs are in the quote builder.</div>
              </th>
              {PACKAGES.map((p) => <th key={p.id} scope="col" className="pt-4 align-top font-normal"><Head p={p} tribe={tribe} onPick={onPick} /></th>)}
            </tr>
            {/* No height of its own: it floats over the rows while the table scrolls */}
            <tr aria-hidden="true">
              <td className="sticky top-[84px] z-20 h-0 p-0" />
              {PACKAGES.map((p) => (
                <td key={p.id} className="sticky top-[84px] z-20 h-0 p-0">
                  <div className={`absolute inset-x-0 top-0 h-[58px] transition-opacity duration-200 ${stuck ? "opacity-100" : "pointer-events-none opacity-0"}`}><StuckHead p={p} tribe={tribe} /></div>
                </td>
              ))}
            </tr>
          </thead>
          {MATRIX.map((g) => (
            <tbody key={g.title}>
              <tr><th colSpan={6} scope="colgroup" className="pt-8 pb-2 text-left text-[12px] font-medium uppercase tracking-[0.12em] text-[#00728F]">{g.title}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="group">
                  <th scope="row" className="border-t border-[#D6E1E4] py-3 pr-4 text-left align-middle font-normal group-hover:bg-[#F3F6F7]">
                    <div className="text-[14px] font-semibold text-[#04222F]">{r.label}</div>
                    <div className={`text-[12px] ${muted}`}>{r.hint}</div>
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={`border-t border-[#D6E1E4] py-3 text-center align-middle group-hover:bg-[#F3F6F7] ${PACKAGES[i]!.popular ? "bg-[#E9F0F2]/60" : ""}`}><Cell v={c} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
