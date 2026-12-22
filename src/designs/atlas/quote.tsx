// The quote request, in three short steps: where, when and who, then how to reach you. One form underneath, so
// the request lands in the agency's TribeTravel Enquiries inbox exactly as before. Afterwards it shows the
// WhatsApp and email the visitor will get (examples of the agency's notifications).
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Mail, MessageCircle } from "lucide-react";
import { useEnquiry } from "@/lib/enquiry";
import { BRAND, BotTrap, FormStatus, monthWords } from "@/designs/shared";
import { DESTINATIONS } from "@/designs/atlas/content";
import { Consent } from "@/designs/atlas/parts";
import { btn, display, input, label, mono, muted } from "@/designs/atlas/theme";

const ELSEWHERE = "Somewhere else";
const WHO = ["2 adults", "A family", "Just me", "A group (6+)"];
const STEPS = ["Where to", "When and who", "Your details"];

const pill = (on: boolean) =>
  `atl-pill flex min-h-11 items-center gap-2 border px-4 text-[14px] font-semibold transition-colors ${on ? "border-[#0C1B2A] bg-[#0C1B2A] text-white" : "border-[#0C1B2A]/15 bg-white hover:border-[#0C1B2A]/50"}`;

export function QuoteForm({ place }: { place?: string | undefined }) {
  const [step, setStep] = useState(place ? 1 : 0);
  const [where, setWhere] = useState(place ?? DESTINATIONS[0]!.name);
  const [who, setWho] = useState(WHO[0]!);
  const formRef = useRef<HTMLFormElement>(null);
  const { status, onSubmit, sending } = useEnquiry((fd) => ({
    destination: where === ELSEWHERE ? String(fd.get("elsewhere") || ELSEWHERE) : where,
    travel_dates: monthWords(String(fd.get("travel_dates") ?? "")),
    travellers: who,
  }));

  function submit(e: FormEvent<HTMLFormElement>) {
    if (step < 2) { e.preventDefault(); setStep(step + 1); return; }
    if (!e.currentTarget.reportValidity()) { e.preventDefault(); return; }
    onSubmit(e);
  }

  if (status.kind === "sent") return <WhatHappensNow where={where === ELSEWHERE ? "trip" : where} />;

  return (
    <form id="quote" ref={formRef} noValidate onSubmit={submit} className="atl-quote flex flex-col gap-6 border border-[#0C1B2A]/10 bg-white p-6 sm:p-8">
      <ol className="grid grid-cols-3 gap-2" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2">
            <span className="h-px bg-[#0C1B2A]/12"><span className="block h-px origin-left bg-[#0C1B2A] transition-transform duration-700" style={{ transform: `scaleX(${i <= step ? 1 : 0})` }} /></span>
            <button type="button" disabled={i > step} onClick={() => setStep(i)} className={`flex items-center gap-2 text-left ${label} ${i === step ? "text-[#0C1B2A]" : muted} disabled:cursor-default`}>
              {i < step ? <Check className="h-3 w-3" aria-hidden="true" /> : <span>0{i + 1}</span>}<span className="max-sm:hidden">{s}</span>
            </button>
          </li>
        ))}
      </ol>

      {/* Step 1: where */}
      <fieldset hidden={step !== 0} className="flex flex-col gap-4">
        <legend className={`atl-legend ${display} mb-4 text-[26px] leading-tight`}>Where would you like to go?</legend>
        <div className="atl-pills flex flex-wrap gap-2">
          {[...DESTINATIONS.map((d) => d.name), ELSEWHERE].map((n) => (
            <button key={n} type="button" aria-pressed={where === n} onClick={() => setWhere(n)} className={pill(where === n)}>{n}</button>
          ))}
        </div>
        {where === ELSEWHERE && <input name="elsewhere" placeholder="Tell us where" aria-label="Where would you like to go?" className={input} />}
      </fieldset>

      {/* Step 2: when and who */}
      <fieldset hidden={step !== 1} className="flex flex-col gap-5">
        <legend className={`atl-legend ${display} mb-4 text-[26px] leading-tight`}>When, and who's going?</legend>
        <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Month</span><input type="month" name="travel_dates" className={input} /></label>
        <div className="flex flex-col gap-2">
          <span className={`${label} ${muted}`}>Travellers</span>
          <div className="atl-pills flex flex-wrap gap-2" role="group" aria-label="Who's going">
            {WHO.map((w) => <button key={w} type="button" aria-pressed={who === w} onClick={() => setWho(w)} className={pill(who === w)}>{w}</button>)}
          </div>
        </div>
      </fieldset>

      {/* Step 3: details */}
      <fieldset hidden={step !== 2} className="flex flex-col gap-4">
        <legend className={`atl-legend ${display} mb-4 text-[26px] leading-tight`}>Where should we send your quote?</legend>
        <div className="atl-two grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Your name</span><input name="name" required autoComplete="name" className={input} /></label>
          <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Email</span><input name="email" type="email" required autoComplete="email" className={input} /></label>
          <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Mobile (optional)</span><input name="phone" type="tel" autoComplete="tel" className={input} /></label>
          <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Anything else? (optional)</span><input name="message" placeholder="Budget, occasion, must-haves" className={input} /></label>
        </div>
        <Consent />
        <BotTrap />
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-[#0C1B2A]/8 pt-5">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="flex min-h-12 items-center gap-2 px-2 text-[14px] font-semibold text-[#566676] hover:text-[#0C1B2A]">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
        <button type="submit" disabled={sending} className={`${btn} min-h-12 px-7`}>
          {step < 2 ? <>Next: {STEPS[step + 1]!.toLowerCase()} <ArrowRight className="h-4 w-4" /></> : sending ? "Sending…" : <>Send my request <ArrowRight className="h-4 w-4" /></>}
        </button>
        <span className={`atl-sp-hide text-[13px] ${muted}`}>{step < 2 ? `${where}${step > 0 ? ` · ${who}` : ""}` : "Free, no obligation. A real person prices every quote."}</span>
      </div>
      <FormStatus status={status} className="font-semibold text-[#9B2C2C]" />
    </form>
  );
}

/** After sending: the WhatsApp and email updates on their way (examples of the agency's notifications). */
function WhatHappensNow({ where }: { where: string }) {
  return (
    <div role="status" className="atlas-pop flex flex-col gap-5 border border-[#0C1B2A]/10 bg-white p-6 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center bg-[#0C1B2A] text-white"><Check className="h-5 w-5" /></span>
      <b className={`${display} text-[30px] leading-tight`}>Your request is with a consultant.</b>
      <p className={muted}>Here's what arrives next (examples of the messages our system sends):</p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 border-l-2 border-[#3C9A96] bg-[#F4F1EA] p-4 text-sm">
          <span className={`flex items-center gap-2 ${mono} text-[11px] ${muted}`}><MessageCircle className="h-4 w-4" /> WhatsApp · example</span>
          <p>Hi! It's Thandi from {BRAND.name}. Your {where} quote is ready: flights, transfers and a day-by-day plan. Tap to view and accept.</p>
        </div>
        <div className="flex flex-col gap-1 border-l-2 border-[#C29A55] bg-[#F4F1EA] p-4 text-sm">
          <span className={`flex items-center gap-2 ${mono} text-[11px] ${muted}`}><Mail className="h-4 w-4" /> Email · example</span>
          <b className="font-semibold">Your quote is ready: {where}</b>
          <span className={muted}>Day by day, with prices and photos, and a button to accept.</span>
        </div>
      </div>
    </div>
  );
}
