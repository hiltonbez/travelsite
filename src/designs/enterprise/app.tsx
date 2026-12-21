// The site as an installable app, with "your quote is ready" alerts, shown on a phone whose screens move through a
// trip (quote, itinerary, payment, concierge) while the slide is on screen.
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Bell, Check, Download } from "lucide-react";
import mauritius1 from "@/assets/places/mauritius-1.jpg";
import { alertsSupported, turnOnAlerts } from "@/lib/agency-extras";
import { useSlide } from "@/site-kit/deck";
import { BRAND } from "@/designs/shared";
import { Eyebrow, Mask } from "@/designs/enterprise/parts";
import { OPEN_EVENT, brass, btn, h2, input, label, serif, soft } from "@/designs/enterprise/theme";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function useInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const keep = (e: Event) => { e.preventDefault(); setPrompt(e as InstallPrompt); };
    const done = () => { setInstalled(true); setPrompt(null); };
    window.addEventListener("beforeinstallprompt", keep);
    window.addEventListener("appinstalled", done);
    return () => { window.removeEventListener("beforeinstallprompt", keep); window.removeEventListener("appinstalled", done); };
  }, []);

  async function install() {
    if (!prompt) return;
    await prompt.prompt();
    const r = await prompt.userChoice;
    if (r.outcome === "accepted") setInstalled(true);
    setPrompt(null);
  }

  return { canInstall: !!prompt, installed, ios, install };
}

/** "Your quote is ready" alerts: the browser subscribes through the app's service worker, matched to quotes by email. */
function TripAlerts() {
  const [state, setState] = useState<"idle" | "busy" | "on" | "unsupported">("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!alertsSupported()) setState("unsupported");
    else if (Notification.permission === "granted") {
      navigator.serviceWorker.ready.then((r) => r.pushManager.getSubscription()).then((sub) => sub && setState("on")).catch(() => {});
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    setError("");
    try {
      await turnOnAlerts(String(new FormData(e.currentTarget).get("email") || "").trim());
      setState("on");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  if (state === "unsupported") {
    return <p className={`text-[13px] ${soft}`}>Trip alerts work once the app is on the home screen (on iPhone, iOS 16.4 or later).</p>;
  }
  if (state === "on") {
    return <span className={`flex items-center gap-2 text-[14px] font-semibold ${brass}`}><Bell className="h-4 w-4" strokeWidth={1.5} /> Trip alerts are on for this device</span>;
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <span className={`${label} ${soft}`}>Alert me when my quote is ready</span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end max-[860px]:flex-row max-[860px]:items-end">
        <input name="email" type="email" required autoComplete="email" placeholder="The email you enquired with" aria-label="Email" className={`${input} flex-1 max-[860px]:min-w-0`} />
        <button type="submit" disabled={state === "busy"} className={`${btn} whitespace-nowrap`}>{state === "busy" ? "Turning on…" : "Turn on alerts"}</button>
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-[#E8D9B8]">{error}</p>}
    </form>
  );
}

function Screen({ on, children }: { on: boolean; children: ReactNode }) {
  return <div aria-hidden={!on} className={`ent-screen flex flex-col ${on ? "is-on" : ""}`}>{children}</div>;
}

/** The phone: four screens of a trip, one after another while the slide is on screen. */
function Phone() {
  const { active } = useSlide();
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAt(0);
    const t = setInterval(() => setAt((a) => (a + 1) % 4), 3200);
    return () => clearInterval(t);
  }, [active]);
  const row = "flex items-center justify-between border-b border-[#ECE6DA]/10 py-2.5 text-[12px]";
  return (
    <div className="relative h-[min(560px,62vh)] w-[min(276px,30vh)] min-w-[220px] rounded-[42px] border border-[#ECE6DA]/20 bg-[#05070A] p-[9px] shadow-[0_60px_120px_-40px_rgba(0,0,0,.95),inset_0_0_0_1px_rgba(214,192,154,.12)]">
      <div className="absolute top-[18px] left-1/2 z-20 h-[18px] w-[84px] -translate-x-1/2 rounded-full bg-[#05070A]" aria-hidden="true" />
      <div className="relative h-full overflow-hidden rounded-[34px] bg-[#0C1016] text-[#ECE6DA]">
        <Screen on={at === 0}>
          <div className="relative h-[58%]">
            <img src={mauritius1} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,16,22,.1)_30%,#0C1016)]" />
            <div className="absolute inset-x-3 top-10 flex items-start gap-2 bg-[#ECE6DA]/90 p-3 text-[#0C1016] backdrop-blur">
              <Bell className="mt-0.5 h-3.5 w-3.5 flex-none" strokeWidth={1.6} />
              <span className="text-[11px] leading-snug"><b>{BRAND.name}</b> · now<br />Your Mauritius quote is ready.</span>
            </div>
            <span className={`absolute bottom-3 left-4 ${serif} text-[28px] leading-none`}>Mauritius<br /><i className="text-[#D6C09A]">April 2027</i></span>
          </div>
          <div className="flex flex-col px-4 pt-2">
            <div className={row}><span className={soft}>Quote</span><b>Q-1042</b></div>
            <div className={row}><span className={soft}>Nights</span><b>7 · half board</b></div>
            <div className={row}><span className={soft}>From</span><b>R39,200 pp</b></div>
          </div>
        </Screen>
        <Screen on={at === 1}>
          <div className="flex flex-col gap-1 px-5 pt-14">
            <span className={`text-[9.5px] font-semibold uppercase tracking-[0.24em] max-[860px]:text-[10.5px] ${brass}`}>Itinerary</span>
            <span className={`${serif} text-[30px] leading-none`}>Seven days</span>
          </div>
          <ol className="mt-4 flex flex-col px-5">
            {["Arrive · sunset at Le Morne", "Lagoon day", "Chamarel and the rum route", "Île aux Cerfs by catamaran", "A day with nothing planned"].map((d, i) => (
              <li key={d} className="flex gap-3 border-b border-[#ECE6DA]/10 py-2.5 text-[12px]"><span className={`tabular-nums ${brass}`}>{String(i + 1).padStart(2, "0")}</span>{d}</li>
            ))}
          </ol>
        </Screen>
        <Screen on={at === 2}>
          <div className="flex flex-col gap-1 px-5 pt-14">
            <span className={`text-[9.5px] font-semibold uppercase tracking-[0.24em] max-[860px]:text-[10.5px] ${brass}`}>Deposit</span>
            <span className={`${serif} text-[40px] leading-none tabular-nums`}>R19,600</span>
            <span className={`text-[11px] ${soft}`}>25% of R78,400 · balance due 45 days out</span>
          </div>
          <div className="mt-6 flex flex-col gap-2 px-5">
            {["Card", "Instant EFT", "QR code"].map((m, i) => (
              <span key={m} className={`flex min-h-10 items-center justify-between border px-3 text-[12px] ${i === 0 ? "border-[#D6C09A] text-[#D6C09A]" : "border-[#ECE6DA]/15"}`}>{m}{i === 0 && <Check className="h-3.5 w-3.5" />}</span>
            ))}
            <span className="mt-2 flex min-h-10 items-center justify-center bg-[#ECE6DA] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0C1016]">Pay securely</span>
          </div>
        </Screen>
        <Screen on={at === 3}>
          <div className="flex flex-col gap-1 px-5 pt-14">
            <span className={`text-[9.5px] font-semibold uppercase tracking-[0.24em] max-[860px]:text-[10.5px] ${brass}`}>Concierge</span>
            <span className={`${serif} text-[30px] leading-none`}>At any hour</span>
          </div>
          <div className="mt-5 flex flex-col gap-2.5 px-4 text-[11.5px] leading-snug">
            <p className="self-end bg-[#ECE6DA] px-3 py-2 text-[#0C1016]">Can we add a night in Grand Baie?</p>
            <p className="max-w-[88%] border-l border-[#B8996A]/60 bg-[#ECE6DA]/[.05] px-3 py-2">Of course. I've asked Thandi to add it; the updated quote will be here by morning.</p>
            <p className={`text-[10px] max-[860px]:text-[10.5px] ${soft}`}>AI assistant · a consultant confirms every change</p>
          </div>
        </Screen>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <span key={i} className={`h-[3px] transition-all duration-700 ${i === at ? "w-6 bg-[#D6C09A]" : "w-3 bg-[#ECE6DA]/25"}`} />)}
        </div>
      </div>
    </div>
  );
}

export function InstallApp({ n = "08" }: { n?: string }) {
  const app = useInstall();
  return (
    <div className="grid grid-cols-1 min-h-full items-center gap-[clamp(28px,6vw,110px)] lg:grid-cols-[1.1fr_.9fr] max-[860px]:gap-5">
      <div className="flex flex-col gap-6 max-[860px]:gap-4">
        <Eyebrow n={n}>The {BRAND.name} app</Eyebrow>
        <Mask className={h2} lines={["The whole trip,", <em key="e" className="text-[#D6C09A]">in a pocket.</em>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[46ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>
          Added to the home screen, the site opens like an app, works on a weak signal and keeps the quote, the itinerary and the concierge a tap away.
        </p>
        <div data-b="" style={{ ["--i" as string]: 3 }}>
          {app.installed ? (
            <span className={`flex items-center gap-2 text-[14px] font-semibold ${brass}`}><Check className="h-4 w-4" /> Installed on this device</span>
          ) : app.canInstall ? (
            <button type="button" onClick={app.install} className={btn}><Download className="h-4 w-4" strokeWidth={1.5} /> Install the app</button>
          ) : (
            <p className="max-w-[46ch] border-l border-[#B8996A] pl-4 text-[14px] leading-relaxed">
              {app.ios
                ? <>On iPhone: tap <b>Share</b>, then <b>Add to Home Screen</b>.</>
                : <>On a phone: open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>.</>}
            </p>
          )}
        </div>
        <div data-b="" style={{ ["--i" as string]: 4 }} className="max-w-[560px]"><TripAlerts /></div>
        <button data-b="" style={{ ["--i" as string]: 5 }} type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
          className={`self-start text-[12px] font-semibold uppercase tracking-[0.18em] underline-offset-[6px] hover:underline max-[860px]:hidden ${brass}`}>
          Or ask the concierge now
        </button>
      </div>
      <div data-b="" style={{ ["--i" as string]: 2 }} className="ent-app-phone flex justify-center"><Phone /></div>
    </div>
  );
}
