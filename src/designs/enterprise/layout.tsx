// The frame every Enterprise page shares: a full-screen deck (src/site-kit/deck.tsx) with the office's header over
// it, the concierge panel, the AiFundi demo badge, and the pieces pages close with (the colophon and the newsletter).
// Pages link to each other with plain links because each one is its own prerendered page (scripts/snapshot.mjs).
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { ACCOUNT_URL, SIGN_IN_URL } from "@/lib/site-content";
import { useEnquiry } from "@/lib/enquiry";
import { Deck } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { BRAND, BotTrap, contact, mailto, tel } from "@/designs/shared";
import { ConciergeLauncher } from "@/designs/enterprise/concierge";
import { Consent } from "@/designs/enterprise/parts";
import { BASE, C, MENU, OPEN_EVENT, brass, btn, input, label, serif, soft } from "@/designs/enterprise/theme";
import "@/designs/enterprise/enterprise.css";

/** A link to a slide of the home page: in-page on the home page (the deck opens it), a page link elsewhere. */
export const homeSlide = (current: string, id: string) => (current === BASE ? `#${id}` : `${BASE}#${id}`);

/** `enquire`: the page ends on an enquiry slide (id "enquire"), so "Plan a journey" opens it in place. */
export function EnterpriseDeck({ current, autoplay = false, enquire = true, children }: { current: string; autoplay?: boolean; enquire?: boolean; children: ReactNode }) {
  useEffect(() => {
    // The installable app (public/designs/enterprise.webmanifest): the service worker keeps pages for offline use.
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/designs/enterprise-sw.js", { scope: BASE }).catch(() => {});
    }
  }, []);

  return (
    <>
      <Deck
        className="ent-root [color-scheme:dark]"
        theme={{ bg: C.deep, fg: C.paper, accent: C.brassLight, font: "'Instrument Sans', system-ui, sans-serif" }}
        autoplay={autoplay}
        header={<Header current={current} cta={enquire ? "#enquire" : homeSlide(current, "enquire")} />}
        label={`${BRAND.name}`}
      >
        {children}
      </Deck>
      <ConciergeLauncher />
      <DemoBadge name="Enterprise" />
    </>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <a href={BASE} className={`flex flex-col leading-none ${className}`} aria-label={`${BRAND.name}, home`}>
      <span className={`${serif} text-[25px] tracking-[0.02em] whitespace-nowrap`}>Sun-Set <i className="font-normal">Travel</i></span>
      <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.42em] opacity-70 max-[860px]:text-[10.5px] max-[860px]:tracking-[0.34em]">Private travel office</span>
    </a>
  );
}

function Header({ current, cta }: { current: string; cta: string }) {
  const [open, setOpen] = useState(false);
  const href = (h: string) => (current === BASE && h.startsWith(`${BASE}#`) ? h.slice(BASE.length) : h);
  const here = (h: string) => h === current || (h !== BASE && !h.includes("#") && current.startsWith(h));
  return (
    <>
      <header className="ent-head pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-[clamp(20px,5vw,88px)] pt-[clamp(16px,3vh,30px)]">
        <Wordmark className="pointer-events-auto" />
        <nav aria-label="Main" className="pointer-events-auto hidden items-center gap-[clamp(18px,2vw,32px)] whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.2em] min-[1400px]:flex">
          {MENU.map(([h, text]) => (
            <a key={h} href={href(h)} aria-current={here(h) ? "page" : undefined} className={`ent-navlink ${here(h) ? "is-here" : ""}`}>{text}</a>
          ))}
        </nav>
        <div className="pointer-events-auto flex items-center gap-5">
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
            className="ent-navlink hidden text-[12px] font-semibold uppercase tracking-[0.2em] md:block">Concierge</button>
          <a href={SIGN_IN_URL} className="ent-navlink hidden whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.2em] md:block">Sign in</a>
          <a href={cta} className="ent-cta hidden min-h-11 items-center whitespace-nowrap px-5 text-[11.5px] font-semibold uppercase tracking-[0.2em] sm:inline-flex">Plan a journey</a>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open the menu" aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center border border-current/30 min-[1400px]:hidden">
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="d-slide fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[#080B10] px-[clamp(20px,5vw,88px)] py-6 text-[#ECE6DA]">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close the menu" className="flex h-11 w-11 items-center justify-center border border-[#ECE6DA]/30">
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Main" className="mt-10 flex flex-col">
            {[[BASE, "Home"] as [string, string], ...MENU].map(([h, text], i) => (
              <a key={h} href={href(h)} onClick={() => setOpen(false)} className={`flex items-baseline gap-5 border-b border-[#ECE6DA]/10 py-4 ${serif} text-[32px] hover:text-[#D6C09A]`}>
                <span className={`${label} ${brass} tabular-nums`}>{String(i + 1).padStart(2, "0")}</span>{text}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setOpen(false); window.dispatchEvent(new Event(OPEN_EVENT)); }} className={btn}>Ask the concierge</button>
            <a href={SIGN_IN_URL} className="inline-flex min-h-12 items-center border border-[#ECE6DA]/35 px-6 text-[12px] font-semibold uppercase tracking-[0.18em]">Sign in</a>
            <a href={`${ACCOUNT_URL}/register`} className="inline-flex min-h-12 items-center border border-[#ECE6DA]/35 px-6 text-[12px] font-semibold uppercase tracking-[0.18em]">Create an account</a>
          </div>
          <p className={`mt-auto pt-10 text-sm ${soft}`}>{contact.phoneDisplay} · {contact.email}</p>
        </div>
      )}
    </>
  );
}

/** Newsletter sign-up into TribeTravel. Until Tribe has a newsletter endpoint it arrives as an enquiry, marked as a
 *  sign-up with the reader's interests, so the agency can add them to its list. */
export function Newsletter({ id = "newsletter-email", compact = false }: { id?: string; compact?: boolean }) {
  const [interests, setInterests] = useState<string[]>([]);
  const { status, onSubmit, sending } = useEnquiry(() => ({
    name: "Newsletter sign-up",
    message: `Newsletter sign-up. Interests: ${interests.join(", ") || "anything"}.`,
  }));
  const toggle = (x: string) => setInterests((v) => (v.includes(x) ? v.filter((y) => y !== x) : [...v, x]));

  if (status.kind === "sent") {
    return <p role="status" className={`${serif} text-2xl`}>Thank you. The next letter goes out at the start of the month.</p>;
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 max-[860px]:gap-3">
      <div className={`flex flex-wrap gap-x-5 gap-y-2 ${compact ? "[@media(max-height:820px)]:hidden max-[860px]:hidden" : ""}`} role="group" aria-label="What would you like to hear about?">
        {["Islands", "Safari", "Cruises", "Europe", "Late availability"].map((x) => (
          <button key={x} type="button" aria-pressed={interests.includes(x)} onClick={() => toggle(x)}
            className={`flex min-h-9 items-center gap-2 text-[13px] transition-colors ${interests.includes(x) ? "text-[#D6C09A]" : `${soft} hover:text-[#ECE6DA]`}`}>
            <span aria-hidden="true" className={`h-2.5 w-2.5 border ${interests.includes(x) ? "border-[#D6C09A] bg-[#D6C09A]" : "border-current"}`} />{x}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end max-[860px]:flex-row max-[860px]:items-end">
        <label className="sr-only" htmlFor={id}>Email</label>
        <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email address" className={`${input} flex-1 max-[860px]:min-w-0`} />
        <button type="submit" disabled={sending} className={btn}>{sending ? "Signing up…" : "Subscribe"}</button>
      </div>
      <Consent />
      <BotTrap />
      {status.kind === "error" && <p role="alert" className="text-sm font-semibold text-[#E8D9B8]">{status.message}</p>}
    </form>
  );
}

/** The closing strip of a page's last slide: where else to go, how to reach us, the small print. */
export function Colophon({ current }: { current: string }) {
  // Phones: only one row of links stays (the header's menu has the rest), so the last slide still fits the screen.
  const col = `flex flex-col gap-2.5 text-[13px] [@media(min-width:1024px)_and_(max-height:860px)]:hidden max-[860px]:hidden ${soft}`;
  const foot = "hover:text-[#D6C09A] max-[860px]:inline-flex max-[860px]:min-h-11 max-[860px]:items-center";
  const head = `${label} mb-1 text-[#ECE6DA]`;
  return (
    <footer className="mt-auto grid gap-x-8 gap-y-6 border-t border-[#ECE6DA]/12 pt-7 max-[860px]:gap-y-0 max-[860px]:pt-1 [@media(min-width:1024px)_and_(max-height:860px)]:gap-y-2 [@media(min-width:1024px)_and_(max-height:860px)]:pt-4 text-[#ECE6DA] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div className="flex flex-col gap-3 max-[860px]:hidden">
        <Wordmark />
        <p className={`max-w-[34ch] text-[13px] leading-relaxed [@media(min-width:1024px)_and_(max-height:860px)]:hidden ${soft}`}>Tailor-made travel from Johannesburg. Live rates, a concierge at any hour and a consultant who has been there.</p>
      </div>
      <div className={col}>
        <b className={head}>Explore</b>
        {MENU.slice(0, 4).map(([h, t]) => <a key={h} href={current === BASE && h.startsWith(`${BASE}#`) ? h.slice(BASE.length) : h} className="hover:text-[#D6C09A]">{t}</a>)}
      </div>
      <div className={col}>
        <b className={head}>The office</b>
        <a href={`${BASE}/about`} className="hover:text-[#D6C09A]">About us</a>
        <a href={homeSlide(current, "agency")} className="hover:text-[#D6C09A]">What your agency sees</a>
        <a href={SIGN_IN_URL} className="hover:text-[#D6C09A]">Client sign-in</a>
        <a href={`${BASE}/privacy`} className="hover:text-[#D6C09A]">Privacy (POPIA)</a>
      </div>
      <div className={col}>
        <b className={head}>Talk to us</b>
        <a href={tel} className="hover:text-[#D6C09A]">{contact.phoneDisplay}</a>
        <a href={mailto} className="break-all hover:text-[#D6C09A]">{contact.email}</a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="hover:text-[#D6C09A]">WhatsApp</a>
      </div>
      <nav aria-label="Footer" className={`hidden flex-wrap items-center gap-x-6 gap-y-1 text-[13px] lg:col-span-3 [@media(min-width:1024px)_and_(max-height:860px)]:flex max-[860px]:flex max-[860px]:gap-x-5 max-[860px]:gap-y-0 ${soft}`}>
        <a href={`${BASE}/about`} className={foot}>About us</a>
        <a href={homeSlide(current, "agency")} className={`${foot} max-[860px]:!hidden`}>What your agency sees</a>
        <a href={SIGN_IN_URL} className={foot}>Client sign-in</a>
        <a href={`${BASE}/privacy`} className={foot}>Privacy (POPIA)</a>
      </nav>
      <p className={`text-[11px] tracking-[0.08em] ${soft} sm:col-span-2 lg:col-span-4 max-[860px]:hidden`}>© {BRAND.name} · A sample website by AiFundi, running on TribeTravel. Figures marked as examples are illustrative.</p>
    </footer>
  );
}
