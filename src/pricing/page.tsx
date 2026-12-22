// The Packages & pricing page (/packages, in AiFundi Web Studio's look): every package's features and price, a quote
// builder and the request form. TribeTravel prices are for paying subscribers; everyone else sees the higher price.
import { useEffect, useState } from "react";
import { ArrowDown, BadgeCheck, Info } from "lucide-react";
import { AI_TOKENS, CARE_PLANS, PACKAGES, rand, type PackageId } from "@/pricing/data";
import { Builder } from "@/pricing/builder";
import { Matrix } from "@/pricing/matrix";
import { START, type Choice } from "@/pricing/quote";
import { RequestForm } from "@/pricing/request";
import { font, ghost, gutter, muted, wrap } from "@/pricing/theme";

/** "On TribeTravel" or not: switches every price on the page. */
function TribeSwitch({ tribe, onChange }: { tribe: boolean; onChange: (v: boolean) => void }) {
  return (
    <div role="radiogroup" aria-label="Are you on TribeTravel?" className="inline-flex shadow-[inset_0_0_0_1px_rgba(255,255,255,.35)]">
      {[[false, "Business or other agency"], [true, "TribeTravel agency"]].map(([v, text]) => (
        <button key={String(v)} type="button" role="radio" aria-checked={tribe === v} onClick={() => onChange(v as boolean)}
          className={`min-h-12 px-4 text-[15px] font-medium transition-colors duration-300 sm:px-5 ${tribe === v ? "bg-white text-[#04222F]" : "text-white/80 hover:text-white"}`}>
          {text as string}
        </button>
      ))}
    </div>
  );
}

export function PricingPage() {
  const [choice, setChoice] = useState<Choice>(START);
  // "Price it" links elsewhere (the Work page) open /packages?pkg=enterprise#builder with that package chosen.
  useEffect(() => {
    const pkg = new URLSearchParams(window.location.search).get("pkg");
    if (PACKAGES.some((p) => p.id === pkg)) setChoice((c) => ({ ...c, pkg: pkg as PackageId }));
  }, []);
  const pick = (pkg: PackageId) => {
    setChoice({ ...choice, pkg });
    document.getElementById("builder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const site = PACKAGES.find((p) => p.id === "new")!;

  return (
    <div className={`${font} min-h-screen bg-[#F3F6F7] text-[#04222F] [color-scheme:light]`}>
      {/* Hero */}
      <header className={`relative overflow-hidden bg-[#04222F] ${gutter} pt-16 pb-28 text-white sm:pt-24`}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15" />
        <div className={`${wrap} relative grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end`}>
          <div className="flex flex-col gap-7">
            <span className="text-[15px] font-medium text-white/70">(Packages) Pricing and quote builder</span>
            <h1 className="max-w-[14ch] text-[clamp(40px,5.4vw,88px)] font-medium leading-[1] tracking-[-0.04em] [text-wrap:balance]">
              Price your website in two minutes.
            </h1>
            <p className="max-w-[56ch] text-[clamp(17px,1.3vw,20px)] leading-[1.45] text-white/80">
              Five packages, from connecting the site you already have to a full platform with client logins. Every one includes the AI Concierge. Compare them, build your quote and send it to us; we make it official within a working day.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <TribeSwitch tribe={choice.tribe} onChange={(tribe) => setChoice({ ...choice, tribe })} />
              <a href="#builder" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white underline decoration-1 underline-offset-[6px] hover:text-[#B9C7CC]">Jump to the quote builder <ArrowDown className="h-4 w-4" /></a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-8 border-t border-white/20 lg:grid-cols-1">
            {[
              ["Once-off, from", rand(Math.min(...PACKAGES.map((p) => (choice.tribe ? p.tribe : p.other))))],
              ["Care plan, from", `${rand(CARE_PLANS[0]!.monthly)}/month`],
              ["AI Concierge", `${rand(AI_TOKENS.monthly)}/month`],
              ["Payment", "50% / 50%"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 border-b border-white/15 py-4">
                <dt className="text-[13px] text-white/60">{k}</dt>
                <dd className="text-[clamp(22px,2vw,30px)] font-medium tracking-[-0.02em] tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Who the prices are for */}
      <div className={`${gutter} -mt-12 relative`}>
        <div className={`${wrap} grid gap-4 bg-white p-5 shadow-[0_30px_60px_-40px_rgba(4,34,47,.5)] ring-1 ring-[#D6E1E4] sm:grid-cols-[auto_1fr] sm:items-center sm:p-6`}>
          <span className={`flex h-12 w-12 items-center justify-center rounded-none ${choice.tribe ? "bg-[#E9F0F2] text-[#00728F]" : "bg-[#E9F0F2] text-[#04222F]"}`}>
            {choice.tribe ? <BadgeCheck className="h-6 w-6" /> : <Info className="h-6 w-6" />}
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-[15px] font-semibold text-[#04222F]">
              {choice.tribe ? "These prices are only for agencies on a paid TribeTravel subscription." : "You're seeing our standard prices, for businesses and agencies not on TribeTravel."}
            </p>
            <p className={`text-[14px] ${muted}`}>
              {choice.tribe
                ? <>Agencies outside TribeTravel pay more, because TribeTravel's CRM, quotes, supplier connections and AI do much of the work behind each site. A New Website, for example, is {rand(site.tribe)} on TribeTravel and {rand(site.other)} without it. Every site also takes a monthly care plan, plus R300 a month for the AI Concierge's tokens.</>
                : <>Travel agencies on TribeTravel pay less: a New Website is {rand(site.tribe)} instead of {rand(site.other)}. Every site also takes a monthly care plan, plus R300 a month for the AI Concierge's tokens.</>}
            </p>
          </div>
        </div>
      </div>

      <main className={`${gutter} flex flex-col gap-24 py-20`}>
        <Matrix tribe={choice.tribe} onPick={pick} />
        <Builder choice={choice} setChoice={setChoice} />
        <RequestForm choice={choice} setChoice={setChoice} />
      </main>

      <footer className={`${gutter} border-t border-[#D6E1E4] bg-white py-8`}>
        <div className={`${wrap} flex flex-col gap-3 text-[13px] sm:flex-row sm:items-center sm:justify-between ${muted}`}>
          <span>AiFundi Web Studio. Websites for South African businesses and travel agencies, built and hosted by AiFundi. All prices in rand; once-off prices are 50% to start and 50% at go-live.</span>
          <a href="/designs/studio" className={`${ghost} min-h-10 px-5 text-[13px]`}>See our work</a>
        </div>
      </footer>
    </div>
  );
}
