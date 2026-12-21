// Workflow automation as an animated flow: a lead arrives, the AI chat qualifies it, a quote goes out, WhatsApp and
// email fire, a reminder follows if it goes quiet, the booking is confirmed and the supplier is told. The steps
// light up in turn while their slide is showing, with a pulse running along each connector, and the messages each
// step sends appear beside it. Example data (one sample enquiry), labelled as such. With reduced motion every step
// shows lit.
import { useEffect, useState, type ReactNode } from "react";
import { Bell, Building2, CheckCircle2, FileText, Inbox, Mail, MessageCircle, MessagesSquare, Send } from "lucide-react";
import { BRAND } from "@/designs/shared";
import { reducedMotion, useOnStage } from "@/designs/atlas/hooks";
import { display, label, mono } from "@/designs/atlas/theme";
import { SwipeHint } from "@/designs/atlas/parts";

export const STEPS = [
  { icon: Inbox, title: "Lead arrives", text: "Quote form: Zanzibar, 2 adults, June", time: "09:14" },
  { icon: MessagesSquare, title: "AI chat qualifies", text: "Budget, dates and travellers, in 4 messages", time: "09:16" },
  { icon: FileText, title: "Quote goes out", text: "Q-1061 from live Thompsons rates, checked by Thandi", time: "11:02" },
  { icon: Send, title: "WhatsApp + email", text: "The client gets both, with a link to accept", time: "11:02" },
  { icon: Bell, title: "Reminder if quiet", text: "Not opened in 3 days? Thandi gets a nudge", time: "Day 3", branch: true },
  { icon: CheckCircle2, title: "Booking confirmed", text: "Accepted online; 2 seats held on 3 July", time: "Day 4" },
  { icon: Building2, title: "Supplier notified", text: "Thompsons gets the booking and the names", time: "Day 4" },
] as const;

/** Which step the flow has reached: it starts when its slide arrives and loops, pausing on the finished run. */
export function useSteps() {
  const on = useOnStage(700);
  const [step, setStep] = useState<number>(STEPS.length);           // prerendered and reduced motion: all lit
  useEffect(() => {
    if (!on || reducedMotion()) return;
    let at = 0;
    setStep(0);
    const id = window.setInterval(() => {
      if (document.hidden) return;
      at = at >= STEPS.length + 2 ? 0 : at + 1;           // hold the finished run for two beats, then start again
      setStep(Math.min(at, STEPS.length));
    }, 1400);
    return () => clearInterval(id);
  }, [on]);
  return step;
}

/** The flow. On a night slide (`dark`) the lit steps glow brass; on paper they turn ink. */
export function FlowDiagram({ step, dark = false }: { step: number; dark?: boolean }) {
  const litBg = dark ? "#D6B97F" : "#0C1B2A", litFg = dark ? "#0C1B2A" : "#FFFFFF";
  return (
    <ol className="atl-flow flex flex-col min-[1100px]:flex-row min-[1100px]:items-stretch">
      {STEPS.map((s, i) => {
        const Icon = s.icon, lit = i <= step, active = i === step;
        return (
          <li key={s.title} className="flex flex-col min-[1100px]:min-w-0 min-[1100px]:flex-1 min-[1100px]:flex-row min-[1100px]:items-center">
            {i > 0 && (
              <span aria-hidden="true" data-lit={lit} className="atlas-link">
                <span className="fill" style={{ background: litBg }} />
                {active && <span className="pulse" style={{ background: litBg }} />}
              </span>
            )}
            <div className={`atl-flow-step flex flex-1 items-start gap-3.5 py-1.5 transition-opacity duration-700 min-[1100px]:flex-col min-[1100px]:items-start min-[1100px]:gap-4 min-[1100px]:py-0 ${lit ? "opacity-100" : "opacity-45"}`}>
              <span className={`atl-flow-ic relative flex h-11 w-11 flex-none items-center justify-center border transition-colors duration-700 ${"branch" in s ? "border-dashed" : ""}`}
                style={{ background: lit ? litBg : "transparent", color: lit ? litFg : "currentColor", borderColor: lit ? litBg : dark ? "rgb(255 255 255 / .25)" : "rgb(12 27 42 / .2)" }}>
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                {active && <span className="atlas-ring absolute inset-0" style={{ color: litBg }} />}
              </span>
              <span className="flex min-w-0 flex-col gap-1 min-[1100px]:pr-2">
                <span className={`${mono} text-[11px] opacity-60`}>{s.time}{"branch" in s ? " · only if quiet" : ""}</span>
                <b className="text-[15px] leading-tight font-semibold">{s.title}</b>
                <span className="atl-ph-hide text-[13px] leading-snug opacity-70">{s.text}</span>
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** What the flow sent, appearing as the steps light up (the Automation page's second slide). */
export function SentMessages({ step }: { step: number }) {
  const sent = (i: number) => step >= i;
  return (
    <>
    <div className="atl-swipe atl-swipe-sent grid grid-cols-1 gap-4 md:grid-cols-2" aria-label="What the flow sent">
      <Sent on={sent(3)} icon={MessageCircle} channel="WhatsApp to Naledi · 11:02" colour="#3C9A96">
        Hi Naledi, it's Thandi from {BRAND.name}. Your Zanzibar quote <b>Q-1061</b> is ready: 8 nights, flights and transfers. Tap to view and accept.
      </Sent>
      <Sent on={sent(3)} icon={Mail} channel="Email to Naledi · 11:02" colour="#7F9BBE">
        <b>Your quote is ready: Zanzibar, July 2027</b><br />Day by day, with prices and photos, and a button to accept.
      </Sent>
      <Sent on={sent(4)} icon={Bell} channel="Reminder to Thandi · day 3" colour="#C29A55">
        Naledi hasn't opened Q-1061 in 3 days. Her last message: “Can we add Stone Town?”
      </Sent>
      <Sent on={sent(6)} icon={Building2} channel="Email to Thompsons · day 4" colour="#0C1B2A">
        <b>New booking:</b> Zanzibar & Stone Town, 3 July 2027, 2 adults. Names and passport details attached.
      </Sent>
    </div>
    <SwipeHint />
    </>
  );
}

function Sent({ on, icon: Icon, channel, colour, children }: { on: boolean; icon: typeof Bell; channel: string; colour: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-2 border-l-2 bg-white p-5 text-[15px] leading-relaxed shadow-[0_24px_50px_-40px_rgba(11,26,40,.5)] transition-[opacity,translate] duration-700 ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-30"}`} style={{ borderColor: colour }}>
      <span className={`flex items-center gap-2 ${mono} text-[11px] text-[#566676]`}><Icon className="h-4 w-4" strokeWidth={1.6} /> {channel}</span>
      <p>{children}</p>
    </div>
  );
}

/** The rules behind the flow, as the agency writes them in TribeTravel. Example rules. For a night slide. */
export function Rules() {
  const rules: [string, string][] = [
    ["When a quote isn't opened in 3 days", "remind the consultant on WhatsApp, with a suggested follow-up"],
    ["When a quote isn't sent in 4 hours", "alert a second consultant"],
    ["When a group departure has 3 seats left", "show “Almost full” on the website and tell the waiting list"],
    ["When a booking is confirmed", "email the supplier the booking and the travellers' names"],
    ["Seven days before departure", "send documents, transfer times and the WhatsApp number for help"],
  ];
  return (
    <ul className="flex flex-col border-t border-white/12">
      {rules.map(([when, then], i) => (
        <li key={when} data-b="" style={{ ["--i" as string]: 3 + i }} className="atl-rule grid grid-cols-1 gap-1 border-b border-white/12 py-4 md:grid-cols-[3rem_1fr_1.1fr] md:items-baseline md:gap-6">
          <span className={`atl-ph-hide ${label} text-[#D6B97F]`}>0{i + 1}</span>
          <b className={`${display} text-[21px] leading-snug`}>{when}</b>
          <span className="text-[15px] text-white/70">→ {then}</span>
        </li>
      ))}
    </ul>
  );
}
