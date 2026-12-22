// The client's own account. Sign in and register are TribeTravel's pages on the agency's address
// (<slug>.tribetravel.io/my-trips), so passwords and passports never pass through this site.
import { ArrowRight } from "lucide-react";
import { ACCOUNT_URL, SIGN_IN_URL } from "@/lib/site-content";
import { Eyebrow, Mask } from "@/designs/enterprise/parts";
import { brass, btn, ghost, h2, serif, soft } from "@/designs/enterprise/theme";

const WHAT: [string, string][] = [
  ["Quotes", "Every quote, its status and the full day-by-day detail."],
  ["Payments", "What is still due, and when, with a button to pay it."],
  ["Messages", "The whole conversation with your consultant, in one thread."],
  ["Documents", "Vouchers, e-tickets and the final itinerary, ready to download."],
  ["Passports", "Uploaded once, stored encrypted, opened only by your consultant."],
];

export function YourAccount({ n = "07" }: { n?: string }) {
  return (
    <div className="grid grid-cols-1 min-h-full items-center gap-[clamp(28px,6vw,110px)] lg:grid-cols-[1fr_1fr] max-[860px]:gap-5">
      <div className="flex flex-col gap-6 max-[860px]:gap-4">
        <Eyebrow n={n}>Client accounts</Eyebrow>
        <Mask className={h2} lines={["Every trip,", <em key="e" className="text-[#D6C09A]">in one place.</em>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[46ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>
          Clients open an account with a name, email and mobile number. A link sets the password, and from then on quotes, payments and papers live here.
        </p>
        <div data-b="" style={{ ["--i" as string]: 3 }} className="flex flex-wrap gap-3">
          <a href={SIGN_IN_URL} className={`${btn} max-[860px]:px-4`}>Sign in <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></a>
          <a href={`${ACCOUNT_URL}/register`} className={`${ghost} max-[860px]:px-4`}>Create an account</a>
        </div>
        <p data-b="" style={{ ["--i" as string]: 4 }} className={`text-[13px] max-[860px]:hidden ${soft}`}>Travelled with us before? Use the email we have on file and past trips appear straight away.</p>
      </div>
      <ol className="flex flex-col">
        {WHAT.map(([title, text], i) => (
          <li key={title} data-b="" style={{ ["--i" as string]: 2 + i }} className="group grid grid-cols-[48px_1fr] items-baseline gap-4 border-t border-[#ECE6DA]/12 py-[clamp(12px,2.2vh,20px)] last:border-b max-[860px]:py-2">
            <span className={`text-[12px] font-semibold tabular-nums tracking-[0.16em] ${brass}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
              <b className={`${serif} w-[160px] flex-none text-[28px] max-[860px]:text-[24px] leading-none font-medium transition-colors duration-500 group-hover:text-[#D6C09A]`}>{title}</b>
              <span className={`ent-sp-hide text-[14px] leading-relaxed ${soft} max-[860px]:text-[13px] max-[860px]:leading-snug`}>{text}</span>
            </span>
          </li>
        ))}
        <li data-b="" style={{ ["--i" as string]: 8 }} className={`pt-4 text-[11px] uppercase tracking-[0.2em] max-[860px]:pt-2 ${soft}`}>Secure sign-in by TribeTravel</li>
      </ol>
    </div>
  );
}
