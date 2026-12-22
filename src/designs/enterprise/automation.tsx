// Automation: one enquiry flowing website → concierge → CRM → quote → payment, as a calm pipeline that lights up
// stage by stage while its slide is on screen. Times and names are example data.
import { useEffect, useState } from "react";
import { CreditCard, FileText, Globe, MessageSquare, Users } from "lucide-react";
import { useSlide } from "@/site-kit/deck";
import { Example, Eyebrow, Mask } from "@/designs/enterprise/parts";
import { brass, h2, label, serif, soft } from "@/designs/enterprise/theme";

const FLOW = [
  { icon: Globe, name: "Website", time: "09:14", title: "An enquiry arrives", text: "Mauritius, April 2027, two adults, from the enquiry form on the home page." },
  { icon: MessageSquare, name: "Concierge", time: "09:14", title: "The brief is completed", text: "The AI concierge asks about budget, board and dates, and says it is an AI." },
  { icon: Users, name: "CRM", time: "09:15", title: "A client is created", text: "Filed in TribeTravel with the full brief, and synced to HubSpot. Nobody retypes a thing." },
  { icon: FileText, name: "Quote", time: "11:02", title: "The quote goes out", text: "A draft from live Beachcomber rates; Thandi checks it, prices it and sends it." },
  { icon: CreditCard, name: "Payment", time: "14:25", title: "Accepted and paid", text: "R19,600 deposit by card. Receipt sent, invoice posted to the books." },
];

export function Automation({ n = "05" }: { n?: string }) {
  const { active } = useSlide();
  const [step, setStep] = useState(FLOW.length - 1);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(-1);
    let i = -1;
    const t = setInterval(() => {
      i = i >= FLOW.length + 1 ? 0 : i + 1;   // hold on the last stage for a beat, then run again
      setStep(Math.min(i, FLOW.length - 1));
    }, 2000);
    return () => clearInterval(t);
  }, [active]);
  const cur = FLOW[Math.max(0, step)]!;

  return (
    <div className="flex min-h-full flex-col justify-center gap-[clamp(28px,6vh,64px)] max-[860px]:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="flex max-w-[700px] flex-col gap-5">
          <Eyebrow n={n}>Automation</Eyebrow>
          <Mask className={h2} lines={["One message.", <em key="e" className="text-[#D6C09A]">The rest runs itself.</em>]} />
        </div>
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`ent-sp-hide max-w-[40ch] text-[15.5px] leading-relaxed ${soft}`}>
          Every enquiry runs through TribeTravel, from the first message to the deposit, so nothing waits on a spreadsheet.
        </p>
      </div>

      <div data-b="" style={{ ["--i" as string]: 3 }} className="relative">
        <ol className="relative grid grid-cols-5 gap-0">
          {FLOW.map(({ icon: Icon, name, time }, i) => {
            const lit = i <= step;
            return (
              <li key={name} className="relative flex flex-col items-center gap-4 text-center">
                {i < FLOW.length - 1 && (
                  <span aria-hidden="true" className="absolute top-[24px] left-[calc(50%+28px)] right-[calc(-50%+28px)] md:top-[34px] md:left-[calc(50%+40px)] md:right-[calc(-50%+40px)] h-px overflow-hidden bg-[#ECE6DA]/12">
                    <span className="absolute inset-y-0 left-0 bg-[#B8996A] transition-[width] duration-[1600ms] ease-[cubic-bezier(.6,0,.2,1)]" style={{ width: i < step ? "100%" : "0%" }} />
                    {i === step - 1 && <span className="ent-travel" />}
                  </span>
                )}
                <span className={`relative flex h-12 w-12 items-center md:h-[68px] md:w-[68px] justify-center border transition-all duration-700 ${lit ? "border-[#D6C09A] bg-[#D6C09A]/[.08] text-[#D6C09A]" : "border-[#ECE6DA]/16 text-[#A39F95]"}`}>
                  <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.25} />
                  {i === step && <span aria-hidden="true" className="ent-pulse absolute inset-0 border border-[#D6C09A]/60" />}
                </span>
                <span className="flex flex-col gap-1">
                  <b className={`text-[10.5px] font-semibold uppercase tracking-[0.04em] transition-colors md:text-[13px] md:tracking-[0.18em] duration-700 ${lit ? "text-[#ECE6DA]" : soft}`}>{name}</b>
                  <span className={`text-[12px] tabular-nums ${soft}`}>{time}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div data-b="" style={{ ["--i" as string]: 4 }} className="grid grid-cols-1 items-start gap-6 border-t border-[#ECE6DA]/10 pt-6 md:grid-cols-[1fr_1.4fr_auto]">
        <span className={`${label} ${brass} tabular-nums`} aria-live="polite">{String(Math.max(0, step) + 1).padStart(2, "0")} · {cur.name} · {cur.time}</span>
        <div key={cur.name} className="d-slide flex flex-col gap-1.5">
          <b className={`${serif} text-[30px] leading-tight font-medium`}>{cur.title}</b>
          <p className={`text-[14.5px] leading-relaxed ${soft}`}>{cur.text}</p>
        </div>
        <Example>Example enquiry</Example>
      </div>
    </div>
  );
}
