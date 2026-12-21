// Live supplier packages (Beachcomber: live rates, book online; Thompsons: live packages, enquire), straight from
// TribeTravel, four at a time on one slide.
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import resort1 from "@/assets/resort-1.jpg";
import resort2 from "@/assets/resort-2.jpg";
import resort3 from "@/assets/resort-3.jpg";
import resort4 from "@/assets/resort-4.jpg";
import resort5 from "@/assets/resort-5.jpg";
import resort6 from "@/assets/resort-6.jpg";
import resort7 from "@/assets/resort-7.jpg";
import { BookingDialog } from "@/components/packages";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useEnquiry } from "@/lib/enquiry";
import { listPackages, rand, type Package } from "@/lib/packages";
import { getHoliday, listHolidays, type Holiday, type HolidayFull } from "@/lib/thompsons";
import { BotTrap, FormStatus, media } from "@/designs/shared";
import { Consent, Eyebrow, LiveDot, Mask, SwipeHint } from "@/designs/enterprise/parts";
import { PACKAGE_EVENT, brass, btn, h2, inputBox, label, serif, soft } from "@/designs/enterprise/theme";

/** Beach and resort photos (Unsplash) for Beachcomber hotels that come without a photo of their own. */
const RESORTS = [resort1, resort2, resort3, resort4, resort5, resort6, resort7];

/** Each package's photo. When suppliers send one photo for several hotels, the first keeps it and the rest get a
 *  resort photo each, so the cards don't all look alike. */
function variedPhotos(images: string[]) {
  let next = 0;
  return images.map((img, i) => (img && images.indexOf(img) === i ? img : RESORTS[next++ % RESORTS.length]));
}

type Card = { key: string; open: () => void; image: string | undefined; alt: string; tag: string; live: boolean; where: string; name: string; detail: string; price: string; action: string };

const PER = 4;

export function LiveSuppliers({ n = "02", initial = "beachcomber", title = ["Live rates.", <em key="e" className="text-[#D6C09A]">Confirmed online.</em>] }: { n?: string; initial?: "beachcomber" | "thompsons"; title?: ReactNode[] }) {
  const [tab, setTab] = useState<"beachcomber" | "thompsons">(initial);
  // null while loading; "error" when TribeTravel couldn't be reached (not the same as nothing to show)
  const [packages, setPackages] = useState<Package[] | "error" | null>(null);
  const [minDays, setMinDays] = useState(10);
  const [holidays, setHolidays] = useState<Holiday[] | "error" | null>(null);
  const [book, setBook] = useState<Package | null>(null);
  const [holiday, setHoliday] = useState<Holiday | null>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    listPackages().then((r) => { setPackages(r.packages); setMinDays(r.min_days_ahead || 10); }).catch(() => setPackages("error"));
    listHolidays().then(setHolidays).catch(() => setHolidays("error"));
  }, []);
  // A package card in the concierge chat opens the same dialog as its card here.
  useEffect(() => {
    const open = (e: Event) => {
      const { kind, id } = (e as CustomEvent<{ kind: string; id: string }>).detail || {};
      if (kind === "beachcomber" && Array.isArray(packages)) {
        const p = packages.find((x) => x.id === id);
        if (p) { setTab("beachcomber"); setBook(p); }
      } else if (kind === "thompsons" && Array.isArray(holidays)) {
        const h = holidays.find((x) => x.id === id);
        if (h) { setTab("thompsons"); setHoliday(h); }
      }
    };
    window.addEventListener(PACKAGE_EVENT, open);
    return () => window.removeEventListener(PACKAGE_EVENT, open);
  }, [packages, holidays]);
  useEffect(() => setPage(0), [tab]);

  const photos = variedPhotos(Array.isArray(packages) ? packages.map((p) => p.image) : []);
  const unreachable = "Live rates couldn't be loaded just now. Please try again in a moment, or ask the concierge.";
  const list = tab === "beachcomber" ? packages : holidays;
  const cards: Card[] | null = !Array.isArray(list) ? null : tab === "beachcomber"
    ? (packages as Package[]).map((p, i) => ({
      key: p.id, open: () => setBook(p), image: photos[i], alt: p.hotel, tag: "Live rate", live: true, where: `${p.star} · ${p.location}`, name: p.hotel,
      detail: `${p.nights} nights · ${p.board}`, price: `From ${rand(p.from_pp, p.currency)} pp`, action: "Check dates",
    }))
    : (holidays as Holiday[]).map((h, i) => ({
      key: h.id, open: () => setHoliday(h), image: h.image || [media.safari, media.islands, media.cities, media.cruises][i % 4], alt: h.name,
      tag: h.hot_deal ? "Featured" : "Live package", live: false, where: h.destination, name: h.name, detail: `${h.nights} nights${h.board ? ` · ${h.board}` : ""}`,
      price: h.from_pp ? `From ${rand(h.from_pp, h.currency)} pp` : "Price on request", action: "Enquire",
    }));
  const pages = cards ? Math.max(1, Math.ceil(cards.length / PER)) : 1;
  const shown = cards ? cards.slice(page * PER, page * PER + PER) : [];

  const tabs: [typeof tab, string, string][] = [
    ["beachcomber", "Beachcomber", "Live rates · book online"],
    ["thompsons", "Thompsons Holidays", "Live packages · enquire"],
  ];

  return (
    <div className="flex min-h-full flex-col gap-[clamp(20px,4vh,40px)] max-[860px]:gap-4">
      <div className="flex flex-wrap items-end justify-between gap-8 max-[860px]:gap-4">
        <div className="flex max-w-[640px] flex-col gap-5 max-[860px]:gap-4">
          <Eyebrow n={n}>Live from our suppliers</Eyebrow>
          <Mask className={h2} lines={title} />
          <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[52ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>
            Rooms and prices come straight from the suppliers' systems through TribeTravel. Choose your dates, see what is free and confirm in a few steps.
          </p>
        </div>
        <div data-b="" style={{ ["--i" as string]: 3 }} role="tablist" aria-label="Supplier" className="flex border border-[#ECE6DA]/14">
          {tabs.map(([key, name, line]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
              className={`flex min-h-14 flex-col items-start justify-center px-5 py-2 text-left transition-colors duration-500 ${tab === key ? "bg-[#ECE6DA] text-[#0C1016]" : "hover:bg-[#ECE6DA]/[.05]"}`}>
              <span className="text-[13px] font-semibold">{name}</span>
              <span className={`text-[11px] tracking-[0.04em] ${tab === key ? "text-[#0C1016]/65" : soft}`}>{line}</span>
            </button>
          ))}
        </div>
      </div>

      <div data-b="" style={{ ["--i" as string]: 4 }} className="flex flex-1 flex-col gap-5">
        {list === null ? <CardSkeletons /> : list === "error" ? <Empty text={unreachable} /> : cards && cards.length === 0 ? (
          <Empty text={tab === "beachcomber"
            ? "Online booking isn't switched on for this site yet. In TribeTravel, turn on Website packages and the Beachcomber rates appear here, live."
            : "Connect the Thompsons Holidays login in TribeTravel and the Thompsons packages appear here, live, with their per-person prices."} />
        ) : (
          <>
            <div key={`${tab}-${page}`} className="ent-swipe grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {shown.map((c, i) => <TicketCard key={c.key} c={c} i={i} />)}
            </div>
            <SwipeHint />
          </>
        )}
        {cards && cards.length > PER && (
          <div className="flex items-center justify-between gap-4">
            <span className={`text-[12px] tracking-[0.08em] tabular-nums ${soft}`}>{String(page + 1).padStart(2, "0")} / {String(pages).padStart(2, "0")} · {cards.length} packages</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous packages" disabled={page === 0} onClick={() => setPage((p) => p - 1)}
                className="flex h-11 w-11 items-center justify-center border border-[#ECE6DA]/25 transition-colors hover:border-[#D6C09A] disabled:opacity-30"><ArrowLeft className="h-4 w-4" strokeWidth={1.5} /></button>
              <button type="button" aria-label="More packages" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}
                className="flex h-11 w-11 items-center justify-center border border-[#ECE6DA]/25 transition-colors hover:border-[#D6C09A] disabled:opacity-30"><ArrowRight className="h-4 w-4" strokeWidth={1.5} /></button>
            </div>
          </div>
        )}
      </div>

      <BookingDialog pkg={book} minDays={minDays} onClose={() => setBook(null)} className="ent-dialog" />
      <HolidayDialog holiday={holiday} onClose={() => setHoliday(null)} />
    </div>
  );
}

/** A package: the photo, then the facts under a hairline. */
function TicketCard({ c, i }: { c: Card; i: number }) {
  return (
    <button type="button" onClick={c.open} style={{ animationDelay: `${i * 90}ms` }}
      className="d-rise ent-zoom group flex flex-col border border-[#ECE6DA]/12 bg-[#0E131B] text-left transition-colors duration-500 hover:border-[#B8996A]/60">
      <span className="relative block aspect-[16/11] overflow-hidden max-[860px]:aspect-auto max-[860px]:h-[22svh]">
        <img src={c.image} alt={c.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <span className={`absolute top-3 left-3 flex items-center gap-2 bg-[#080B10]/75 px-2.5 py-1.5 ${label} !text-[9.5px] max-[860px]:!text-[10.5px] text-[#ECE6DA] backdrop-blur`}>
          {c.live && <LiveDot />}{c.tag}
        </span>
      </span>
      <span className="flex flex-1 flex-col gap-1.5 p-5">
        <span className={`text-[11px] tracking-[0.08em] uppercase ${soft}`}>{c.where}</span>
        <span className={`${serif} text-[24px] leading-[1.05]`}>{c.name}</span>
        <span className={`text-[13px] ${soft}`}>{c.detail}</span>
        <span className="mt-auto flex items-center justify-between gap-2 border-t border-[#ECE6DA]/10 pt-3">
          <span className="text-[13.5px] font-semibold tabular-nums">{c.price}</span>
          <span className={`flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase ${brass}`}>{c.action} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" /></span>
        </span>
      </span>
    </button>
  );
}

function CardSkeletons() {
  return (
    <div className="ent-swipe grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading live packages">
      {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[4/5] animate-pulse bg-[#ECE6DA]/[.05]" />)}
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className={`border border-dashed border-[#ECE6DA]/20 p-8 text-center text-[15px] ${soft}`}>{text}</p>;
}

/** One Thompsons holiday in full, and "ask about it" straight into Tribe's enquiries. */
function HolidayDialog({ holiday, onClose }: { holiday: Holiday | null; onClose: () => void }) {
  const [full, setFull] = useState<HolidayFull | null>(null);
  const { status, onSubmit, sending } = useEnquiry(() => ({ destination: holiday ? `${holiday.name} (${holiday.nights} nights, ${holiday.destination})` : "" }));

  useEffect(() => {
    setFull(null);
    if (holiday) getHoliday(holiday.id).then(setFull).catch(() => setFull(null));
  }, [holiday]);

  return (
    <Dialog open={!!holiday} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="ent-dialog max-h-[100svh] max-w-2xl overflow-y-auto p-0 sm:max-h-[90vh]">
        {holiday && (
          <div>
            <div className="relative h-52 overflow-hidden">
              <img src={holiday.image || media.safari} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(8,11,16,.92))]" />
              <div className="absolute inset-x-6 bottom-5">
                <DialogTitle className={`${serif} text-4xl leading-none`}>{holiday.name}</DialogTitle>
                <DialogDescription className={`mt-2 ${label} text-[#ECE6DA]/80`}>{holiday.destination} · {holiday.nights} nights{holiday.from_pp ? ` · from ${rand(holiday.from_pp, holiday.currency)} pp` : ""}</DialogDescription>
              </div>
            </div>
            <div className="grid gap-5 p-6">
              {holiday.strapline && <p className={`text-[15px] leading-relaxed ${soft}`}>{holiday.strapline}</p>}
              {holiday.inclusions.length > 0 && <p className={`text-sm ${soft}`}><b className="text-[#ECE6DA]">Includes:</b> {holiday.inclusions.join(" · ")}</p>}
              {full?.days?.length ? (
                <ol className="grid gap-2 border-l border-[#B8996A] pl-4">
                  {full.days.slice(0, 8).map((d, i) => (
                    <li key={i} className="text-sm"><b className="tabular-nums">Day {i + 1}</b> <span className={soft}>{d.items.join(" · ")}</span></li>
                  ))}
                </ol>
              ) : null}
              <form onSubmit={onSubmit} className="grid gap-3 border border-[#ECE6DA]/12 p-5">
                <b className={`${serif} text-2xl`}>Ask about this holiday</b>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="grid gap-1 text-[13px] font-semibold">Name<input name="name" required autoComplete="name" className={inputBox} /></label>
                  <label className="grid gap-1 text-[13px] font-semibold">Email<input type="email" name="email" required autoComplete="email" className={inputBox} /></label>
                </div>
                <label className="grid gap-1 text-[13px] font-semibold">When would you like to go?<input name="travel_dates" placeholder="April 2027, 2 adults" className={inputBox} /></label>
                <Consent />
                <BotTrap />
                <button type="submit" disabled={sending} className={btn}>{sending ? "Sending…" : "Send to my consultant"}</button>
                <FormStatus status={status} className="text-center font-semibold" />
              </form>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
