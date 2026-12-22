// The AI web chat: TribeTravel's standard quote chat (lib/chat.ts) in a clean assistant panel. It answers
// questions and, once the visitor's brief is complete, Tribe creates the client, the enquiry and a draft quote.
// The panel opens from its floating button or from anything that fires CHAT_EVENT.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Loader2, MessageSquare, Send, X } from "lucide-react";
import { sendChat, startChat } from "@/lib/chat";
import { BRAND } from "@/designs/shared";
import { LiveDot } from "@/designs/atlas/parts";
import { CHAT_EVENT, label, muted } from "@/designs/atlas/theme";

type Msg = { from: "ai" | "me"; text: string };

const STARTERS = ["Ideas for a June beach holiday", "What's a good Kruger weekend?", "Plan a family trip for 4"];

function useChat() {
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
      setMsgs((m) => [...m, { from: "ai", text: r.reply }]);
      setDone(r.done);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return { msgs, busy, done, error, ready: !!token, begin, say };
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const chat = useChat();
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => { chat.begin(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" }); }, [chat.msgs, chat.busy]);
  useEffect(() => { if (chat.ready) field.current?.focus(); }, [chat.ready]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  function submit(e: FormEvent) {
    e.preventDefault();
    chat.say(text);
    setText("");
  }

  return (
    <div role="dialog" data-deck-ignore aria-label={`Chat with the ${BRAND.name} assistant`} className="atlas-pop flex h-[min(560px,calc(100svh-10rem))] flex-col overflow-hidden border border-[#0C1B2A]/10 bg-white shadow-[0_40px_90px_-30px_rgba(11,26,40,.6)]">
      <div className="flex items-center gap-3 bg-[#0B1A28] px-5 py-4 text-[#F4F1EA]">
        <span className="flex h-10 w-10 items-center justify-center border border-white/20"><MessageSquare className="h-4 w-4" /></span>
        <div className="flex flex-col">
          <b className="font-['Fraunces',Georgia,serif] text-[18px] font-[400]">{BRAND.name} assistant</b>
          <span className={`flex items-center gap-1.5 ${label} text-white/70`}><LiveDot colour="#D6B97F" /> AI · a consultant prices every quote</span>
        </div>
        <button type="button" onClick={onClose} aria-label="Close the chat" className="ml-auto flex h-11 w-11 items-center justify-center hover:bg-white/10"><X className="h-5 w-5" /></button>
      </div>
      <div ref={scroller} className="flex flex-1 flex-col gap-3 overflow-y-auto bg-[#F4F1EA] px-4 py-5" aria-live="polite">
        {chat.msgs.map((m, i) => (
          <p key={i} className={`atlas-msg max-w-[86%] px-4 py-3 text-[15px] leading-relaxed whitespace-pre-line ${m.from === "ai" ? "self-start bg-white text-[#0C1B2A]" : "self-end bg-[#0C1B2A] text-white"}`}>
            {m.text}
          </p>
        ))}
        {chat.busy && (
          <span className={`flex items-center gap-2 self-start bg-white px-4 py-3 text-sm ${muted}`}><Loader2 className="h-4 w-4 animate-spin" /> Typing…</span>
        )}
        {chat.done && (
          <p className="atlas-msg flex items-start gap-3 border border-[#3C9A96]/40 bg-white px-4 py-3 text-sm text-[#0C1B2A]">
            <Check className="mt-0.5 h-4 w-4 flex-none text-[#2E7D79]" />
            Your request is with us: a consultant has your brief and a draft quote, and will be in touch on WhatsApp or email.
          </p>
        )}
        {chat.error && <p role="alert" className="border border-[#9B2C2C]/30 bg-white px-4 py-3 text-sm text-[#7A2323]">{chat.error}</p>}
        {chat.ready && chat.msgs.length === 1 && !chat.busy && (
          <div className="flex flex-wrap gap-2 pt-1">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => chat.say(s)} className="min-h-11 border border-[#0C1B2A]/15 bg-white px-4 text-[13px] font-semibold text-[#0C1B2A] transition-colors hover:border-[#0C1B2A]">{s}</button>
            ))}
          </div>
        )}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-[#0C1B2A]/10 bg-white p-3">
        <label className="sr-only" htmlFor="atlas-chat-text">Your message</label>
        <input ref={field} id="atlas-chat-text" value={text} onChange={(e) => setText(e.target.value)} disabled={!chat.ready || chat.done} maxLength={1000}
          placeholder={chat.done ? "Your request has been sent" : "Ask anything, or describe your trip…"}
          className="min-h-12 flex-1 border border-[#0C1B2A]/15 bg-white px-4 text-[15px] text-[#0C1B2A] outline-none placeholder:text-[#566676]/70 focus:border-[#1F4E79]" />
        <button type="submit" aria-label="Send" disabled={!chat.ready || chat.busy || chat.done || !text.trim()}
          className="flex h-12 w-12 flex-none items-center justify-center bg-[#0C1B2A] text-white transition disabled:opacity-40">
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

/** The assistant's panel, opened from the header (or any "Ask our assistant" link), under the header on the right.
 *  While it is open the deck's autoplay waits (html.chat-open). */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CHAT_EVENT, show);
    return () => window.removeEventListener(CHAT_EVENT, show);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", open);
    return () => document.documentElement.classList.remove("chat-open");
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed top-[76px] right-[clamp(12px,4.4vw,80px)] z-[75] w-[min(400px,calc(100vw-24px))]">
      <ChatPanel onClose={() => setOpen(false)} />
    </div>
  );
}
