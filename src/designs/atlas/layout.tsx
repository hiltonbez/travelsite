// The frame every Atlas page shares: a slide deck (src/site-kit/deck.tsx) under a slim header that follows each
// slide's tone, the menu, the assistant, and the small AiFundi badge. Pages link to each other with plain links
// because each one is its own prerendered page (scripts/snapshot.mjs). The newsletter and the footer row sit on
// the last slide of the pages that end with them.
import { useState, type ReactNode } from "react";
import { ArrowRight, Menu, MessageSquare, X } from "lucide-react";
import { useEnquiry } from "@/lib/enquiry";
import { BRAND, BotTrap, WhatsAppIcon, contact, mailto, tel } from "@/designs/shared";
import { Deck } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatLauncher } from "@/designs/atlas/chat";
import { openChat } from "@/designs/atlas/hooks";
import { Consent } from "@/designs/atlas/parts";
import { BASE, MENU, display, label, mono } from "@/designs/atlas/theme";

export function AtlasDeck({ current, children, autoplay = false, label: name = "Sun-Set Travel" }: { current: string; children: ReactNode; autoplay?: boolean; label?: string }) {
  return (
    <>
      <Deck className="atlas-deck" autoplay={autoplay} label={name} theme={{ accent: "#C29A55", font: "'Manrope', system-ui, sans-serif" }} header={<Header current={current} />}>
        {children}
      </Deck>
      <ChatLauncher />
      <DemoBadge name="Atlas" />
    </>
  );
}

/** A meridian and a parallel inside a ring: the agency's mark, beside its name. */
function Logo() {
  return (
    <a href={BASE} className={`flex min-h-11 items-center gap-2.5 whitespace-nowrap`}>
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7 flex-none" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="16" cy="16" r="14.5" />
        <ellipse cx="16" cy="16" rx="6.5" ry="14.5" />
        <path d="M1.5 16h29" />
        <circle cx="22.5" cy="9.5" r="2.4" fill="#C29A55" stroke="none" />
      </svg>
      <span className={`${display} text-[20px] tracking-[-0.02em]`}>{BRAND.name}</span>
    </a>
  );
}

function Header({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const here = (href: string) => href === current || (href !== BASE && current.startsWith(href));
  return (
    <>
      <header className="atlas-head atl-headbar fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-[clamp(20px,4.4vw,80px)] py-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {MENU.slice(0, 6).map(([href, text]) => (
            <a key={href} href={href} aria-current={here(href) ? "page" : undefined}
              className="flex min-h-11 items-center text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap opacity-85 transition-opacity hover:opacity-100">
              {text}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={openChat} className="flex min-h-11 items-center gap-2 px-3 text-[13px] font-semibold max-md:hidden">
            <MessageSquare className="h-4 w-4" aria-hidden="true" /> Ask our assistant
          </button>
          <a href={`${BASE}/contact`} className="atlas-cta flex min-h-11 items-center gap-2 px-5 text-[13px] font-semibold whitespace-nowrap max-sm:hidden">Plan my trip <ArrowRight className="h-4 w-4" /></a>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open the menu" aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center xl:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" data-deck-ignore className="atlas-pop fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[#0B1A28] px-[clamp(20px,4.4vw,80px)] py-4 text-[#F4F1EA]">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close the menu" className="flex h-11 w-11 items-center justify-center">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Main" className="mt-10 flex flex-col">
            {[[BASE, "Home"] as [string, string], ...MENU].map(([href, text], i) => (
              <a key={href} href={href} onClick={() => setOpen(false)} aria-current={here(href) ? "page" : undefined}
                className={`flex min-h-14 items-baseline justify-between border-b border-white/10 py-2 ${display} text-[30px] ${here(href) ? "italic text-[#D6B97F]" : ""}`}>
                {text}<span className={`${mono} text-xs text-white/50`}>{String(i).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${BASE}/contact`} className="flex min-h-12 items-center gap-2 bg-[#F4F1EA] px-6 font-semibold text-[#0C1B2A]">Plan my trip <ArrowRight className="h-4 w-4" /></a>
            <button type="button" onClick={() => { setOpen(false); openChat(); }} className="flex min-h-12 items-center gap-2 border border-white/30 px-6 font-semibold">Ask our assistant</button>
          </div>
          <p className={`mt-auto pt-8 ${mono} text-sm text-white/60`}>{contact.phoneDisplay} · {contact.email}</p>
        </div>
      )}
    </>
  );
}

/** Newsletter sign-up into TribeTravel. Until Tribe has a newsletter endpoint it arrives as an enquiry, marked as a
 *  sign-up with the reader's interests, so the agency can add them to its list. Made for a dark slide. */
export function Newsletter() {
  const [interests, setInterests] = useState<string[]>([]);
  const { status, onSubmit, sending } = useEnquiry(() => ({
    name: "Newsletter sign-up",
    message: `Newsletter sign-up. Interests: ${interests.join(", ") || "anything"}.`,
  }));
  const toggle = (x: string) => setInterests((v) => (v.includes(x) ? v.filter((y) => y !== x) : [...v, x]));

  if (status.kind === "sent") {
    return <p role="status" className={`${display} text-2xl`}>You're on the list. The next trip letter is on its way.</p>;
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="What would you like to hear about?">
        {["Islands", "Safari", "Cruises", "Europe", "Group departures"].map((x) => (
          <button key={x} type="button" aria-pressed={interests.includes(x)} onClick={() => toggle(x)}
            className={`atl-chip min-h-10 border px-4 text-[13px] font-semibold transition-colors ${interests.includes(x) ? "border-[#D6B97F] bg-[#D6B97F] text-[#0C1B2A]" : "border-white/25 hover:border-white/60"}`}>
            {x}
          </button>
        ))}
      </div>
      <div className="atl-gap-s flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-1 flex-col gap-1">
          <span className={`${label} text-white/60`}>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com"
            className="min-h-12 border-0 border-b border-white/30 bg-transparent text-[17px] text-white outline-none placeholder:text-white/40 focus:border-[#D6B97F]" />
        </label>
        <button type="submit" disabled={sending} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#F4F1EA] px-6 text-[14px] font-semibold text-[#0C1B2A] transition-colors hover:bg-[#D6B97F] disabled:opacity-60">
          {sending ? "Signing up…" : <>Send me trip ideas <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
      <div className="[&_*]:!text-white/60 [&_a]:!text-[#D6B97F]"><Consent /></div>
      <BotTrap />
      {status.kind === "error" && <p role="alert" className="text-sm font-semibold text-[#F2B8A0]">{status.message}</p>}
    </form>
  );
}

/** The footer row on a page's last slide: where to find us, and the small print. Made for a dark slide. */
export function FooterRow() {
  const link = "flex min-h-11 items-center hover:text-white";
  return (
    <div data-b="" style={{ ["--i" as string]: 8 }} className="atl-foot mt-10 flex flex-col gap-4 border-t border-white/12 pt-5 text-[13px] text-white/60 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-x-6">
        <a href={tel} className={link}>{contact.phoneDisplay}</a>
        <a href={mailto} className={link}>{contact.email}</a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer" className={`${link} gap-2`}><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
        <a href={`${BASE}/privacy`} className={link}>Privacy (POPIA)</a>
      </div>
      <span className={`atl-sp-hide ${label} text-white/45`}>{BRAND.name} · a TribeTravel website</span>
    </div>
  );
}
