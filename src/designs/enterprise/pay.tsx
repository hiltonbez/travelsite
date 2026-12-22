// Accept and pay: the client accepts a quote and pays the deposit online (Paystack on a live site). On the sample it
// is a demo: no card details are asked for and no payment is taken. Sits on an ivory slide.
import { useState } from "react";
import { Check, CreditCard, Landmark, Lock, QrCode } from "lucide-react";
import { Example, Eyebrow, Mask } from "@/designs/enterprise/parts";
import { brassOnLight, btnOnLight, h2, label, serif, softOnLight } from "@/designs/enterprise/theme";

const LINES: [string, string][] = [
  ["Paradis Beachcomber, 7 nights, half board", "R61,200"],
  ["Return flights JNB → MRU, 2 adults", "R14,800"],
  ["Private transfers", "R2,400"],
];

export function AcceptAndPay({ n = "06" }: { n?: string }) {
  const [step, setStep] = useState<"invoice" | "checkout" | "paid">("invoice");
  return (
    <div className="grid grid-cols-1 min-h-full items-center gap-[clamp(28px,6vw,110px)] text-[#161B22] lg:grid-cols-[.9fr_1.1fr] max-[860px]:gap-5">
      <div className="flex flex-col gap-6 max-[860px]:gap-4">
        <Eyebrow n={n} light>Accept and pay</Eyebrow>
        <Mask className={h2} lines={["Say yes.", <em key="e" className="text-[#7E6440]">Settle the deposit.</em>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[46ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${softOnLight}`}>
          Clients accept their quote online and pay by card, instant EFT or QR code. The payment is matched to the booking, posted to the books, and the consultant hears about it at once.
        </p>
        <ul data-b="" style={{ ["--i" as string]: 3 }} className={`ent-sp-hide flex flex-wrap gap-x-8 gap-y-2 text-[12px] font-semibold uppercase tracking-[0.16em] ${brassOnLight}`}>
          <li>Paystack</li><li>Card · EFT · QR</li><li>Reconciled to the books</li>
        </ul>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }} className="ent-pay-card relative bg-white p-[clamp(22px,3vw,44px)] max-[860px]:p-[18px] shadow-[0_50px_90px_-50px_rgba(22,27,34,.55)]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#161B22]/10 pb-5 max-[860px]:gap-2 max-[860px]:pb-3">
          <div className="flex flex-col gap-1">
            <span className={`${serif} text-[28px] leading-none`}>Invoice INV-2207</span>
            <span className={`ent-sp-hide text-[12.5px] ${softOnLight}`}>Quote Q-1052 · Lerato &amp; Sipho Mokoena · Mauritius, April 2027</span>
          </div>
          <Example light>Demo</Example>
        </div>
        <ul className="flex flex-col py-4 text-[14px] max-[860px]:py-2 max-[860px]:text-[13.5px]">
          {LINES.map(([k, v]) => (
            <li key={k} className="flex justify-between gap-4 border-b border-[#161B22]/[.07] py-2.5 max-[860px]:py-2"><span className={softOnLight}>{k}</span><span className="tabular-nums">{v}</span></li>
          ))}
          <li className="flex justify-between gap-4 pt-3"><b className="font-semibold">Total</b><b className="font-semibold tabular-nums">R78,400</b></li>
          <li className="flex items-baseline justify-between gap-4 pt-1"><span className={`${label} ${brassOnLight}`}>Deposit due now · 25%</span><b className={`${serif} text-[34px] tabular-nums`}>R19,600</b></li>
        </ul>

        {step === "invoice" && (
          <button type="button" onClick={() => setStep("checkout")} className={`${btnOnLight} w-full`}>Accept and pay the deposit</button>
        )}
        {step === "checkout" && (
          <div className="d-slide flex flex-col gap-3 border border-[#161B22]/12 p-4">
            <span className={`flex items-center gap-2 text-[13px] ${softOnLight}`}><Lock className="h-4 w-4" strokeWidth={1.5} /> Secure checkout by Paystack</span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {([[CreditCard, "Card"], [Landmark, "Instant EFT"], [QrCode, "QR code"]] as const).map(([Icon, name]) => (
                <button key={name} type="button" onClick={() => setStep("paid")}
                  className="flex min-h-12 items-center justify-center gap-2 border border-[#161B22]/20 text-[13.5px] font-semibold transition-colors hover:border-[#7E6440] hover:text-[#7E6440]">
                  <Icon className="h-4 w-4" strokeWidth={1.5} /> {name}
                </button>
              ))}
            </div>
            <p className={`text-[12px] ${softOnLight}`}>A demo: choose a method to see what happens next. No card details are asked for and no money moves.</p>
          </div>
        )}
        {step === "paid" && (
          <div role="status" className="d-slide flex items-start gap-3 border border-[#7E6440]/40 bg-[#F1ECE3] p-4 text-[13.5px]">
            <Check className={`mt-0.5 h-5 w-5 flex-none ${brassOnLight}`} strokeWidth={1.5} />
            <span><b>Deposit paid (demo).</b> The booking is confirmed, a receipt is on its way by email and WhatsApp, and Thandi has been told. The balance is due 45 days before departure.</span>
          </div>
        )}
      </div>
    </div>
  );
}
