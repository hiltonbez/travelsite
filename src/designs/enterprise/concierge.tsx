// The AI concierge, talking to TribeTravel's chat API: inline on its slide, and as a panel that opens from the
// header (or anywhere that fires OPEN_EVENT).
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, CalendarCheck, Check, Loader2, MessageCircle, X } from "lucide-react";
import { sendChat, startChat, type ChatCall, type ChatCard, type ChatHandover } from "@/lib/chat";
import { rand } from "@/lib/packages";
import { BRAND } from "@/designs/shared";
import { LiveDot } from "@/designs/enterprise/parts";
import { OPEN_EVENT, PACKAGE_EVENT, brass, inputBox, serif, soft } from "@/designs/enterprise/theme";

/** A message, with what the AI Concierge may attach: package cards, a booked call, the WhatsApp handover. */
type Msg = { from: "ai" | "me"; text: string; cards?: ChatCard[]; call?: ChatCall; handover?: ChatHandover };

const STARTERS = ["What's on special in Mauritius?", "A honeymoon in Mauritius", "Book a call with a consultant", "Can I talk to a person?"];

function useConcierge() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function begin() {
    if (token || busy) return;
    setBusy(true);
    setError("");
    try {
      const r = await startChat();
      setToken(r.token);
      setMsgs([{ from: "ai", text: r.reply }]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function say(text: string) {
    const t = text.trim();
    if (!t || busy || done || !token) return;
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setBusy(true);
    setError("");
    try {
      const r = await sendChat(token, t);
      setMsgs((m) => [...m, { from: "ai", text: r.reply, ...(r.cards ? { cards: r.cards } : {}), ...(r.call ? { call: r.call } : {}), ...(r.handover ? { handover: r.handover } : {}) }]);
      setDone(r.done);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const handedOver = msgs.some((m) => m.handover);
  return { msgs, busy, done, handedOver, error, ready: !!token, begin, say };
}

export function ChatWindow({ onClose, className = "" }: { onClose?: () => void; className?: string }) {
  const chat = useConcierge();
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => { chat.begin(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" }); }, [chat.msgs, chat.busy]);

  function submit(e: FormEvent) {
    e.preventDefault();
    chat.say(text);
    setText("");
  }

  return (
    <div data-deck-ignore className={`flex flex-col overflow-hidden border border-[#ECE6DA]/14 bg-[#0E131B]/95 shadow-[0_60px_120px_-40px_rgba(0,0,0,.9)] backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-4 border-b border-[#ECE6DA]/10 px-6 py-4">
        <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center border border-[#B8996A]/50 ${serif} text-xl ${brass}`}>S</span>
        <div className="flex flex-col gap-1">
          <b className="text-[14px] font-semibold">{BRAND.name} concierge</b>
          <span className={`flex items-center gap-2 text-[11px] tracking-[0.06em] ${soft}`}><LiveDot /> AI assistant · a consultant confirms every price</span>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close the chat" className="ml-auto flex h-10 w-10 items-center justify-center hover:text-[#D6C09A]"><X className="h-5 w-5" strokeWidth={1.5} /></button>
        )}
      </div>
      <div ref={scroller} className="ent-scroll flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-6" aria-live="polite">
        {chat.msgs.map((m, i) => (
          <div key={i} className={`flex flex-col gap-2 ${m.from === "ai" ? "items-start" : "items-end"}`}>
            <p className={`d-slide max-w-[88%] px-4 py-3 text-[14.5px] leading-relaxed whitespace-pre-line ${m.from === "ai" ? "border-l border-[#B8996A]/60 bg-[#ECE6DA]/[.04]" : "bg-[#ECE6DA] text-[#0C1016]"}`}>
              {m.text}
            </p>
            {m.cards && <PackageCards cards={m.cards} />}
            {m.call && (
              <div className="d-slide flex max-w-[88%] items-start gap-3 border border-[#B8996A]/40 px-4 py-3 text-sm">
                <CalendarCheck className={`mt-0.5 h-4 w-4 flex-none ${brass}`} />
                <span>Call booked for <b>{m.call.label}</b> ({m.call.minutes} minutes). It's in TribeTravel's calendar and a confirmation is on its way.</span>
              </div>
            )}
            {m.handover && (m.handover.whatsapp_url ? (
              <a href={m.handover.whatsapp_url} target="_blank" rel="noopener noreferrer"
                className="d-slide flex min-h-11 items-center gap-2 border border-[#ECE6DA]/30 px-5 text-[13px] font-semibold hover:border-[#D6C09A]">
                <MessageCircle className="h-4 w-4" /> Continue on WhatsApp <span className={`text-xs font-normal ${soft}`}>ref {m.handover.ref}</span>
              </a>
            ) : (
              <span className={`text-xs ${soft}`}>Reference {m.handover.ref}</span>
            ))}
          </div>
        ))}
        {chat.busy && (
          <span className={`flex items-center gap-2 self-start px-1 text-[13px] ${soft}`}><Loader2 className="h-4 w-4 animate-spin" /> Writing…</span>
        )}
        {chat.done && (
          <div className="d-slide flex items-start gap-3 border border-[#B8996A]/40 px-4 py-3 text-sm">
            <Check className={`mt-0.5 h-4 w-4 flex-none ${brass}`} />
            <span>{chat.handedOver
              ? "You're with a consultant now: the chat so far is in TribeTravel with a new client and enquiry, and they'll carry on with you on WhatsApp."
              : "Your request is in TribeTravel: a new client, an enquiry and a draft quote for your consultant to price and send."}</span>
          </div>
        )}
        {chat.error && <p role="alert" className="border border-[#ECE6DA]/20 px-4 py-3 text-sm">{chat.error}</p>}
        {chat.ready && chat.msgs.length === 1 && !chat.busy && (
          <div className="flex flex-col items-start gap-1 pt-1">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => chat.say(s)} className={`group flex min-h-9 items-center gap-2 text-[13.5px] ${brass} hover:text-[#ECE6DA]`}>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />{s}
              </button>
            ))}
          </div>
        )}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-[#ECE6DA]/10 p-3">
        <label className="sr-only" htmlFor={onClose ? "chat-text-pop" : "chat-text"}>Your message</label>
        <input id={onClose ? "chat-text-pop" : "chat-text"} value={text} onChange={(e) => setText(e.target.value)} disabled={!chat.ready || chat.done} maxLength={1000}
          placeholder={chat.done ? "Your request has been sent" : "Ask anything, or describe the trip you have in mind"}
          className={`${inputBox} flex-1 border-transparent bg-transparent`} />
        <button type="submit" aria-label="Send" disabled={!chat.ready || chat.busy || chat.done || !text.trim()} className="flex h-12 w-12 flex-none items-center justify-center bg-[#ECE6DA] text-[#0C1016] transition-colors hover:bg-[#D6C09A] disabled:opacity-30">
          <ArrowUp className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </form>
    </div>
  );
}

/** Live packages the concierge found, as small cards; a tap opens the package's dialog on the live slide. */
function PackageCards({ cards }: { cards: ChatCard[] }) {
  return (
    <div className="d-slide flex w-full gap-3 overflow-x-auto pb-1">
      {cards.map((c) => (
        <button key={`${c.kind}-${c.id}`} type="button" onClick={() => window.dispatchEvent(new CustomEvent(PACKAGE_EVENT, { detail: { kind: c.kind, id: c.id } }))}
          className="flex w-[190px] flex-none flex-col overflow-hidden border border-[#ECE6DA]/12 bg-[#080B10] text-left transition-colors hover:border-[#D6C09A]">
          {c.image ? <img src={c.image} alt="" loading="lazy" className="h-24 w-full object-cover" />
            : <span className="h-24 w-full bg-[#121822]" />}
          <span className="flex flex-col gap-1 p-3">
            <span className={`text-[11px] ${soft}`}>{c.place}{c.nights ? ` · ${c.nights} nights` : ""}</span>
            <b className="text-[13px] leading-snug font-semibold">{c.title}</b>
            <span className={`text-[12.5px] ${brass}`}>{c.from_pp ? `From ${rand(c.from_pp, c.currency)} pp` : "Ask for a price"}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/** The concierge as a panel over any slide. Opens on OPEN_EVENT; while open, the deck's autoplay waits. */
export function ConciergeLauncher() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", open);
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  if (!open) return null;
  return (
    <div role="dialog" aria-label="Concierge" className="d-slide fixed top-[clamp(72px,10vh,104px)] right-[clamp(12px,3vw,56px)] bottom-[84px] z-[75] flex w-[min(420px,calc(100vw-24px))]">
      <ChatWindow onClose={() => setOpen(false)} className="w-full" />
    </div>
  );
}

