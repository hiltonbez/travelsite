// The Enterprise site's pages, each one a full-screen deck: home (every feature of the package, slide by slide),
// destinations (and one page per destination), gallery, about, the journal (and one page per post), contact and
// privacy. Each is prerendered on its own (scripts/snapshot.mjs PAGES).
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Loader2, Mail, Phone } from "lucide-react";
import { getPost, listPosts, type Post, type PostItem } from "@/lib/blog";
import { Slide } from "@/site-kit/deck";
import { BRAND, WhatsAppIcon, contact, mailto, tel } from "@/designs/shared";
import { YourAccount } from "@/designs/enterprise/account";
import { BehindTheScenes } from "@/designs/enterprise/agency";
import { InstallApp } from "@/designs/enterprise/app";
import { Automation } from "@/designs/enterprise/automation";
import { BookCall } from "@/designs/enterprise/call";
import { ChatWindow } from "@/designs/enterprise/concierge";
import { ARTICLES, DESTINATIONS, GALLERY, article, destination, type Article, type Destination } from "@/designs/enterprise/content";
import { Enquire, Figures, Hero, RouteMap } from "@/designs/enterprise/home-parts";
import { Colophon, EnterpriseDeck, Newsletter } from "@/designs/enterprise/layout";
import { LiveSuppliers } from "@/designs/enterprise/live";
import { Example, Eyebrow, Mask, SwipeHint } from "@/designs/enterprise/parts";
import { AcceptAndPay } from "@/designs/enterprise/pay";
import {
  BASE, brass, brassOnLight, btn, btnOnLight, ghost, h1, h2, h3, label, pad, serif, soft, softOnLight,
} from "@/designs/enterprise/theme";

const privatePool = "/images/studio/private-pool.jpg";

const date = (iso: string) => new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

/** A slide's frame: the header's room above, the gutter either side. `light` is the ivory paper. */
function Frame({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={`relative flex min-h-full flex-col ${pad} ${light ? "bg-[#F1ECE3] text-[#161B22]" : "bg-[#0C1016]"} ${className}`}>
      {children}
    </div>
  );
}

/** A full-bleed photograph behind a slide, pushing in slowly, darkened for the words. */
function Backdrop({ src, strength = "strong" }: { src: string; strength?: "strong" | "soft" }) {
  return (
    <>
      <div className="absolute inset-0 overflow-hidden"><img src={src} alt="" className="ent-kb absolute inset-0 h-full w-full object-cover" /></div>
      <div aria-hidden="true" className={`absolute inset-0 ${strength === "strong" ? "bg-[linear-gradient(90deg,rgba(8,11,16,.9),rgba(8,11,16,.55)_55%,rgba(8,11,16,.25))]" : "bg-[linear-gradient(90deg,rgba(8,11,16,.75),rgba(8,11,16,.2))]"}`} />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,11,16,.85),transparent_50%)]" />
    </>
  );
}

/** "Home / Destinations": where you are. */
function Crumb({ children }: { children: ReactNode }) {
  return (
    <p data-b="" style={{ ["--i" as string]: 0 }} className={`${label} text-[#ECE6DA]/70`}>
      <a href={BASE} className="hover:text-[#D6C09A]">Home</a> <span className={brass}>/</span> {children}
    </p>
  );
}

/** An inner page's opening slide: a photograph, where you are, the title and a line of intro. */
function TitleSlide({ crumb, lines, intro, image, children }: { crumb: ReactNode; lines: ReactNode[]; intro?: string; image: string; children?: ReactNode }) {
  return (
    <div className="relative h-full min-h-[560px] overflow-hidden">
      <Backdrop src={image} />
      <div className="relative flex h-full flex-col justify-end gap-6 px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)]">
        <Crumb>{crumb}</Crumb>
        <Mask as="h1" className={`${h1} max-w-[14ch]`} lines={lines} />
        {intro && <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[54ch] text-[clamp(15px,1.2vw,18px)] leading-relaxed text-[#ECE6DA]/80">{intro}</p>}
        {children}
        <span className="ent-rule opacity-60" />
      </div>
    </div>
  );
}

/** The last slide of a page: the enquiry and the colophon under it. A function, not a component: the deck reads its
 *  slides' names from its direct children, so each must be a <Slide> element. */
function enquireSlide(current: string, n?: string, place?: string) {
  return (
    <Slide name="Plan a journey" id="enquire">
      <Frame className="bg-[#080B10]"><Enquire n={n} place={place}><Colophon current={current} /></Enquire></Frame>
    </Slide>
  );
}

// ------------------------------------------------------------------ home
export function EnterpriseHome() {
  return (
    <EnterpriseDeck current={BASE} autoplay>
      <Slide name="Arrival"><Hero enquire="#enquire" /></Slide>
      <Slide name="Where we go" id="destinations"><Frame><RouteMap /></Frame></Slide>
      <Slide name="Live booking" id="live"><Frame className="bg-[#080B10]"><LiveSuppliers /></Frame></Slide>
      <Slide name="AI concierge" id="concierge"><ConciergeSlide /></Slide>
      <Slide name="A call with a consultant" id="call"><Frame><BookCall /></Frame></Slide>
      <Slide name="Automation" id="automation"><Frame className="bg-[#080B10]"><Automation /></Frame></Slide>
      <Slide name="Accept and pay" id="pay" tone="light"><Frame light><AcceptAndPay /></Frame></Slide>
      <Slide name="Client accounts" id="account"><Frame><YourAccount /></Frame></Slide>
      <Slide name="The app" id="app"><Frame className="bg-[#080B10]"><InstallApp /></Frame></Slide>
      <Slide name="The agency's side" id="agency"><Frame className="lg:h-full max-[860px]:h-full"><BehindTheScenes /></Frame></Slide>
      <Slide name="The journal" id="journal"><Frame className="bg-[#080B10]"><JournalPreview /></Frame></Slide>
      {enquireSlide(BASE, "11")}
    </EnterpriseDeck>
  );
}

function ConciergeSlide() {
  const [on, setOn] = useState(false);
  return (
    <div className="relative min-h-full overflow-hidden bg-[#080B10]">
      <div className="absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block">
        <img src={privatePool} alt="" className="ent-kb absolute inset-0 h-full w-full object-cover opacity-45" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#080B10,rgba(8,11,16,.3)_40%,rgba(8,11,16,.6))]" />
      </div>
      <div className={`relative grid min-h-full items-center gap-[clamp(28px,5vw,96px)] ${pad} lg:grid-cols-[.95fr_1.05fr] max-[860px]:gap-5`}>
        <div className="flex flex-col gap-6 max-[860px]:gap-4">
          <Eyebrow n="03">AI concierge</Eyebrow>
          <Mask className={h2} lines={["Midnight questions,", <em key="e" className="text-[#D6C09A]">answered properly.</em>]} />
          <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[46ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>
            The concierge knows the office's trips and specials, shows live packages with today's prices, books a call with a consultant, or hands over to a person on WhatsApp.
          </p>
          <ul data-b="" style={{ ["--i" as string]: 3 }} className="ent-concierge-list flex flex-col">
            {["Live packages and prices, inside the chat", "Books a call, or hands over on WhatsApp", "Says it is an AI, and asks before saving details (POPIA)"].map((x, i) => (
              <li key={x} className="grid grid-cols-[40px_1fr] gap-3 border-t border-[#ECE6DA]/10 py-3 text-[14px] max-[860px]:py-2">
                <span className={`text-[11px] font-semibold tabular-nums tracking-[0.18em] ${brass}`}>{String(i + 1).padStart(2, "0")}</span>{x}
              </li>
            ))}
          </ul>
        </div>
        <div data-b="" style={{ ["--i" as string]: 3 }} className="ent-chat-box h-[min(560px,64vh)] min-h-[420px] max-[860px]:h-[38svh] max-[860px]:min-h-0">
          {on ? <ChatWindow className="h-full" /> : (
            <button type="button" onClick={() => setOn(true)}
              className="group flex h-full w-full flex-col items-start justify-end gap-4 border border-[#ECE6DA]/14 bg-[#0C1016]/60 p-[clamp(24px,3vw,44px)] text-left backdrop-blur-md transition-colors duration-500 hover:border-[#D6C09A]/60">
              <span className={`${label} ${brass}`}>The concierge is available</span>
              <span className={`${serif} text-[clamp(34px,3.4vw,54px)] leading-[1.02] max-[860px]:text-[28px]`}>“Good evening. Where would you like to go?”</span>
              <span className="mt-2 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em]">
                Start a conversation <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ journal (news) helpers

/** A post in a list: one of the agency's own posts from TribeTravel (Marketing > Blog), or one of the sample posts. */
type NewsCard = { href: string; image: string; tag: string; minutes: number; title: string; summary: string; date: string };

const fromArticle = (a: Article): NewsCard => ({ href: `${BASE}/news/${a.slug}`, image: a.image, tag: a.tag, minutes: a.minutes, title: a.title, summary: a.summary, date: a.date });
const fromPost = (p: PostItem): NewsCard => ({
  href: `${BASE}/news/post?p=${encodeURIComponent(p.slug)}`, image: p.image || DESTINATIONS[0]!.photos[1], tag: p.category || "Journal",
  minutes: p.minutes, title: p.title, summary: p.summary, date: p.date,
});

/** The agency's published posts once TribeTravel answers; the sample posts until then, or when it has none. */
function useNews() {
  const [news, setNews] = useState<NewsCard[]>(ARTICLES.map(fromArticle));
  useEffect(() => {
    listPosts().then((posts) => { if (posts.length) setNews(posts.map(fromPost)); }).catch(() => {});
  }, []);
  return news;
}

function ArticleCard({ a, i = 0 }: { a: NewsCard; i?: number }) {
  return (
    <a href={a.href} data-b="" style={{ ["--i" as string]: 3 + i }} className="ent-zoom group flex flex-col gap-4 max-[860px]:gap-3">
      <span className="relative block aspect-[16/10] overflow-hidden md:aspect-auto md:h-[clamp(96px,17vh,210px)] [@media(max-height:820px)]:md:h-[14vh] max-[860px]:aspect-auto max-[860px]:h-[18svh] ent-card-img"><img src={a.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></span>
      <span className="flex flex-col gap-2">
        <span className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${brass}`}>{a.tag} · {a.minutes} min</span>
        <span className={`${serif} text-[clamp(22px,1.9vw,30px)] leading-[1.08] transition-colors duration-500 group-hover:text-[#D6C09A]`}>{a.title}</span>
        <span className={`line-clamp-2 text-[13.5px] leading-relaxed [@media(max-height:820px)]:hidden max-[860px]:hidden ${soft}`}>{a.summary}</span>
      </span>
    </a>
  );
}

function JournalPreview() {
  const news = useNews();
  return (
    <div className="flex min-h-full flex-col gap-[clamp(20px,4vh,40px)] max-[860px]:gap-4">
      <div className="flex flex-wrap items-end justify-between gap-6 max-[860px]:gap-3">
        <div className="flex flex-col gap-5 max-[860px]:gap-4">
          <Eyebrow n="10">The journal</Eyebrow>
          <Mask className={h2} lines={["Notes from", <em key="e" className="text-[#D6C09A]">the road.</em>]} />
        </div>
        <a data-b="" style={{ ["--i" as string]: 2 }} href={`${BASE}/news`} className={ghost}>All articles <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></a>
      </div>
      <div className="flex flex-col gap-3">
        <div className="ent-swipe grid grid-cols-1 gap-8 md:grid-cols-3">{news.slice(0, 3).map((a, i) => <ArticleCard key={a.href} a={a} i={i} />)}</div>
        <SwipeHint />
      </div>
      <div data-b="" style={{ ["--i" as string]: 6 }} className="ent-sp-hide mt-auto grid items-start gap-6 border-t border-[#ECE6DA]/12 pt-6 lg:grid-cols-[.8fr_1.2fr] max-[860px]:gap-3 max-[860px]:pt-4">
        <div className="flex flex-col gap-1">
          <span className={`${label} ${brass}`}>The monthly letter</span>
          <span className={`${serif} text-[28px] leading-tight [@media(max-height:820px)]:text-[20px] max-[860px]:hidden`}>Ideas, late availability and news, once a month.</span>
        </div>
        <Newsletter id="home-newsletter" compact />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ destinations
function PlaceCard({ d, i, tall = false }: { d: Destination; i: number; tall?: boolean }) {
  return (
    <a href={`${BASE}/destinations/${d.slug}`} data-b="" style={{ ["--i" as string]: 2 + i * 0.6 }}
      className={`ent-zoom group relative block overflow-hidden ${tall ? "min-h-[260px]" : "min-h-[200px]"}`}>
      <img src={d.photos[0]} alt={d.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,11,16,.88),rgba(8,11,16,.05)_60%)] transition-opacity duration-700 group-hover:opacity-90" />
      <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
        <span className="flex flex-col gap-1">
          <span className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${brass}`}>{d.code} · {d.region}</span>
          <span className={`${serif} text-[clamp(24px,2.2vw,34px)] leading-none`}>{d.name}</span>
        </span>
        <ArrowUpRight className="h-5 w-5 flex-none opacity-60 transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-1" strokeWidth={1.25} />
      </span>
    </a>
  );
}

export function DestinationsPage() {
  const current = `${BASE}/destinations`;
  return (
    <EnterpriseDeck current={current}>
      <Slide name="Destinations">
        <TitleSlide crumb="Destinations" image={DESTINATIONS[5]!.photos[0]} lines={["Where would you", <em key="e" className="text-[#D6C09A]">like to wake up?</em>]}
          intro="Six places our clients return to, from a long weekend in the bush to the Greek islands. Each trip is built around the people taking it." />
      </Slide>
      <Slide name="The collection">
        <Frame>
          <div className="flex flex-1 flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Eyebrow n="01">The collection</Eyebrow>
              <p data-b="" style={{ ["--i" as string]: 1 }} className={`text-[13px] ${soft}`}>Choose a place for its itinerary, seasons and live rates.</p>
            </div>
            <div className="ent-swipe grid grid-cols-1 flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
              {DESTINATIONS.map((d, i) => <PlaceCard key={d.slug} d={d} i={i} />)}
            </div>
            <SwipeHint />
          </div>
        </Frame>
      </Slide>
      <Slide name="The routes"><Frame className="bg-[#080B10]"><RouteMap n="02" /></Frame></Slide>
      <Slide name="Live rates" id="live"><Frame><LiveSuppliers n="03" /></Frame></Slide>
      {enquireSlide(current, "04")}
    </EnterpriseDeck>
  );
}

export function DestinationPage({ slug }: { slug: string }) {
  const d = destination(slug);
  if (!d) return null;
  const current = `${BASE}/destinations`;
  const others = DESTINATIONS.filter((x) => x.slug !== d.slug).slice(0, 3);
  return (
    <EnterpriseDeck current={current}>
      <Slide name={d.name}>
        <TitleSlide crumb={<><a href={`${BASE}/destinations`} className="hover:text-[#D6C09A]">Destinations</a> <span className={brass}>/</span> {d.name}</>}
          image={d.photos[0]} lines={[d.name]} intro={d.tagline}>
          <dl data-b="" style={{ ["--i" as string]: 4 }} className="grid max-w-[900px] grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-4">
            {[["Route", `JNB → ${d.code}`], ["Flight", d.flight.replace(" from JNB", "")], ["Region", d.region], ["Best time", d.bestTime.split(":")[0]!]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 border-t border-[#ECE6DA]/20 pt-3">
                <dt className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${brass}`}>{k}</dt>
                <dd className="text-[14px] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </TitleSlide>
      </Slide>

      <Slide name="The place">
        <Frame>
          <div className="grid grid-cols-1 flex-1 items-center gap-[clamp(28px,5vw,96px)] lg:grid-cols-[1fr_1fr] max-[860px]:gap-5">
            <div className="flex flex-col gap-6 max-[860px]:gap-4">
              <Eyebrow n="01">The place</Eyebrow>
              <p data-b="" style={{ ["--i" as string]: 1 }} className={`${serif} text-[clamp(26px,2.5vw,40px)] leading-[1.15] max-[860px]:text-[22px]`}>{d.intro}</p>
              <div data-b="" style={{ ["--i" as string]: 2 }} className="flex flex-col gap-3 border-t border-[#ECE6DA]/12 pt-5 max-[860px]:gap-2 max-[860px]:pt-3">
                <span className={`${label} ${brass}`}>When to go</span>
                <p className={`text-[15px] max-[860px]:text-[14px] ${soft}`}>{d.bestTime}</p>
              </div>
              <div data-b="" style={{ ["--i" as string]: 3 }} className="flex flex-col gap-3 max-[860px]:gap-2">
                <span className={`${label} ${brass}`}>Good for</span>
                <p className="text-[15px] max-[860px]:text-[14px]">{d.goodFor.join(" · ")}</p>
              </div>
            </div>
            <div className="ent-place-pics grid h-[min(620px,66vh)] grid-cols-[1.2fr_1fr] gap-3 max-[860px]:h-[22svh]">
              <div data-b="" style={{ ["--i" as string]: 2 }} className="relative overflow-hidden"><img src={d.photos[1]} alt="" loading="lazy" className="ent-kb absolute inset-0 h-full w-full object-cover" /></div>
              <div data-b="" style={{ ["--i" as string]: 3 }} className="relative mt-[12%] overflow-hidden"><img src={d.photos[2]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div>
            </div>
          </div>
        </Frame>
      </Slide>

      <Slide name="A sample itinerary" tone="light">
        <Frame light>
          <div className="flex flex-1 flex-col justify-center gap-[clamp(28px,6vh,64px)] max-[860px]:gap-5">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-5 max-[860px]:gap-4">
                <Eyebrow n="02" light>A sample itinerary</Eyebrow>
                <Mask className={h2} lines={[`${d.days.length} days in ${d.name.split(" ")[0]}`, <em key="e" className="text-[#7E6440]">to start from.</em>]} />
              </div>
              <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[38ch] text-[14.5px] leading-relaxed max-[860px]:hidden ${softOnLight}`}>Every trip is tailor-made: the days, the hotels and the pace change to suit you.</p>
            </div>
            <div className="flex flex-col gap-3">
            <ol className="ent-swipe grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {d.days.map(([title, text], i) => (
                <li key={title} data-b="" style={{ ["--i" as string]: 3 + i * 0.6 }} className="flex flex-col gap-3 border-t border-[#161B22]/20 pt-4">
                  <span className={`text-[11px] font-semibold uppercase tabular-nums tracking-[0.22em] ${brassOnLight}`}>Day {String(i + 1).padStart(2, "0")}</span>
                  <b className={`${serif} text-[28px] leading-none font-medium`}>{title}</b>
                  <p className={`text-[14px] leading-relaxed ${softOnLight}`}>{text}</p>
                </li>
              ))}
            </ol>
            <SwipeHint light />
            </div>
            <a data-b="" style={{ ["--i" as string]: 7 }} href="#enquire" className={`${btnOnLight} self-start`}>Plan my {d.name.split(" ")[0]} trip <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></a>
          </div>
        </Frame>
      </Slide>

      <Slide name="Live rates" id="live">
        <Frame className="bg-[#080B10]">
          <LiveSuppliers n="03" initial={d.supplier} title={[`${d.name.split(" ")[0]}, live.`, <em key="e" className="text-[#D6C09A]">Today's rates.</em>]} />
        </Frame>
      </Slide>

      <Slide name="More destinations">
        <Frame>
          <div className="flex flex-1 flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-5">
                <Eyebrow n="04">Also from Johannesburg</Eyebrow>
                <Mask className={h3} lines={["Places that pair well."]} />
              </div>
              <a data-b="" style={{ ["--i" as string]: 1 }} href={`${BASE}/destinations`} className={ghost}>All destinations</a>
            </div>
            <div className="ent-swipe grid grid-cols-1 flex-1 gap-3 md:grid-cols-3">{others.map((x, i) => <PlaceCard key={x.slug} d={x} i={i} tall />)}</div>
            <SwipeHint />
          </div>
        </Frame>
      </Slide>

      {enquireSlide(current, "05", d.name)}
    </EnterpriseDeck>
  );
}

// ------------------------------------------------------------------ gallery
export function GalleryPage() {
  const current = `${BASE}/gallery`;
  const [place, setPlace] = useState("All");
  const shown = GALLERY.filter((g) => place === "All" || g.place === place);
  const [at, setAt] = useState(0);
  useEffect(() => setAt(0), [place]);
  const big = shown[Math.min(at, shown.length - 1)]!;
  return (
    <EnterpriseDeck current={current}>
      <Slide name="Gallery">
        <div className="relative grid h-full min-h-[560px] overflow-hidden bg-[#080B10] lg:grid-cols-[1fr_1.15fr]">
          <div className="relative flex flex-col justify-end gap-6 px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)]">
            <Crumb>Gallery</Crumb>
            <Mask as="h1" className={h1} lines={["Postcards,", <em key="e" className="text-[#D6C09A]">from the road.</em>]} />
            <p data-b="" style={{ ["--i" as string]: 3 }} className={`max-w-[44ch] text-[16px] leading-relaxed ${soft}`}>Places our clients have been this year. Choose one, then ask us to take you there.</p>
            <span className="ent-rule opacity-60" />
          </div>
          <div className="hidden grid-cols-3 grid-rows-[1fr_1.2fr_1fr] gap-2 p-2 pt-24 pr-[clamp(20px,5vw,88px)] pb-10 lg:grid">
            {[GALLERY[0], GALLERY[7], GALLERY[2], GALLERY[9], GALLERY[4], GALLERY[11], GALLERY[13], GALLERY[3], GALLERY[17]].map((g, i) => g && (
              <div key={g.src} data-b="" style={{ ["--i" as string]: 1 + i * 0.5 }} className={`relative overflow-hidden ${i === 4 ? "row-span-1" : ""}`}>
                <img src={g.src} alt="" className={`absolute inset-0 h-full w-full object-cover ${i === 4 ? "ent-kb" : ""}`} />
              </div>
            ))}
          </div>
        </div>
      </Slide>
      <Slide name="The collection">
        <Frame className="lg:h-full max-[860px]:h-full">
          <div className="grid grid-cols-1 flex-1 gap-6 lg:min-h-0 lg:grid-cols-[1.5fr_1fr] max-[860px]:min-h-0 max-[860px]:grid-rows-[minmax(0,1fr)_auto] max-[860px]:gap-4">
            <figure data-b="" style={{ ["--i" as string]: 1 }} className="relative min-h-[320px] overflow-hidden lg:min-h-0 max-[860px]:min-h-0">
              <img key={big.src} src={big.src} alt={big.place} className="d-rise absolute inset-0 h-full w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(0deg,rgba(8,11,16,.85),transparent)] p-5 pt-16">
                <span className={`${serif} text-[clamp(26px,2.6vw,40px)] leading-none`}>{big.place}</span>
                <a href={`${BASE}/destinations/${big.slug}`} className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] hover:text-[#D6C09A]">Go there <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} /></a>
              </figcaption>
            </figure>
            <div className="flex min-h-0 flex-col gap-5 max-[860px]:gap-3">
              <Eyebrow n="01">The collection</Eyebrow>
              <div data-b="" style={{ ["--i" as string]: 1 }} role="group" aria-label="Filter by place" className="flex flex-wrap gap-x-5 gap-y-1 max-[860px]:gap-x-4 max-[860px]:gap-y-0">
                {["All", ...DESTINATIONS.map((x) => x.name)].map((p) => (
                  <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)}
                    className={`min-h-9 text-[13px] transition-colors max-[860px]:min-h-11 ${place === p ? "text-[#D6C09A] underline decoration-[#B8996A] underline-offset-[6px]" : `${soft} hover:text-[#ECE6DA]`}`}>{p}</button>
                ))}
              </div>
              <div data-b="" style={{ ["--i" as string]: 2 }} className="ent-scroll ent-swipe ent-swipe-sm grid min-h-0 grid-cols-3 content-start gap-2 overflow-y-auto">
                {shown.map((g, i) => (
                  <button key={g.src} type="button" onClick={() => setAt(i)} aria-label={`Show ${g.place}`} aria-pressed={i === at}
                    className={`relative aspect-[4/3] overflow-hidden transition-opacity duration-500 ${i === at ? "opacity-100 outline outline-1 outline-offset-2 outline-[#D6C09A]" : "opacity-55 hover:opacity-100"}`}>
                    <img src={g.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <SwipeHint />
              <p className={`text-[11px] max-[860px]:hidden ${soft}`}>Photographs: Unsplash.</p>
            </div>
          </div>
        </Frame>
      </Slide>
      {enquireSlide(current, "02")}
    </EnterpriseDeck>
  );
}

// ------------------------------------------------------------------ about
const TEAM: [string, string, string][] = [
  ["Thandi Mokoena", "Islands & honeymoons", "Has stayed at nine of Mauritius's resorts, so you don't have to guess."],
  ["Pieter van der Berg", "Safari & self-drive", "Fifteen years planning trips into the Kruger and Botswana."],
  ["Aisha Khan", "Europe & cruises", "Knows the Schengen visa process inside out."],
];

export function AboutPage() {
  const current = `${BASE}/about`;
  return (
    <EnterpriseDeck current={current}>
      <Slide name="The office">
        <TitleSlide crumb="The office" image={privatePool} lines={["Real people,", <em key="e" className="text-[#D6C09A]">who have been there.</em>]}
          intro={`${BRAND.name} plans tailor-made travel from Johannesburg. Every quote is priced by a person who knows the place, and we stay with you until you are home.`} />
      </Slide>
      <Slide name="In figures">
        <Frame>
          <div className="flex flex-1 flex-col justify-center gap-[clamp(32px,7vh,80px)]">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="flex flex-col gap-5">
                <Eyebrow n="01">In figures</Eyebrow>
                <Mask className={h2} lines={["Small office.", <em key="e" className="text-[#D6C09A]">Long memory.</em>]} />
              </div>
              <p data-b="" style={{ ["--i" as string]: 2 }} className={`ent-sp-hide max-w-[48ch] text-[15.5px] leading-relaxed ${soft}`}>
                We would rather know six places properly than sell a hundred from a brochure. The numbers below are what that looks like in a year.
              </p>
            </div>
            <Figures note="Example figures for this sample site." items={[
              [1200, (n) => `${Math.round(n).toLocaleString("en-ZA")}+`, "Trips planned"],
              [24, (n) => `${Math.round(n)}h`, "To your quote, at most"],
              [4.9, (n) => n.toFixed(1), "Average client rating, out of 5"],
              [6, (n) => `${Math.round(n)}`, "Places we know by heart"],
            ]} />
          </div>
        </Frame>
      </Slide>
      <Slide name="The consultants">
        <Frame className="bg-[#080B10]">
          <div className="flex flex-1 flex-col justify-center gap-[clamp(28px,6vh,64px)] max-[860px]:gap-5">
            <div className="flex flex-col gap-5 max-[860px]:gap-4">
              <Eyebrow n="02">The consultants</Eyebrow>
              <Mask className={h2} lines={["Three people.", <em key="e" className="text-[#D6C09A]">One standard.</em>]} />
            </div>
            <div className="ent-swipe grid grid-cols-1 gap-8 md:grid-cols-3">
              {TEAM.map(([name, role, line], i) => (
                <div key={name} data-b="" style={{ ["--i" as string]: 2 + i }} className="flex flex-col gap-4 border-t border-[#ECE6DA]/14 pt-6">
                  <span aria-hidden="true" className={`flex h-16 w-16 items-center justify-center border border-[#B8996A]/60 ${serif} text-[26px] ${brass}`}>
                    {name.split(" ").map((w) => w[0]).filter((c) => c === c?.toUpperCase()).slice(0, 2).join("")}
                  </span>
                  <b className={`${serif} text-[32px] leading-none font-medium`}>{name}</b>
                  <span className={`${label} ${brass}`}>{role}</span>
                  <p className={`text-[14.5px] leading-relaxed ${soft}`}>{line}</p>
                </div>
              ))}
            </div>
            <SwipeHint />
            <p className={`text-[11px] ${soft}`}>Sample consultants for this demonstration site.</p>
          </div>
        </Frame>
      </Slide>
      <Slide name="How we work" tone="light">
        <Frame light>
          <div className="flex flex-1 flex-col justify-center gap-[clamp(28px,6vh,64px)] max-[860px]:gap-5">
            <div className="flex flex-col gap-5 max-[860px]:gap-4">
              <Eyebrow n="03" light>How we work</Eyebrow>
              <Mask className={h2} lines={["Three promises,", <em key="e" className="text-[#7E6440]">kept quietly.</em>]} />
            </div>
            <div className="ent-promises grid grid-cols-1 gap-10 md:grid-cols-3 max-[860px]:gap-5">
              {[["Accredited", "The agency's ASATA and IATA numbers go here, on every page and every invoice."], ["Protected", "Client payments go through a registered trust account, never into a general one."], ["Always on", "A real person on WhatsApp for the length of the trip, whatever the time zone."]].map(([t, x], i) => (
                <div key={t} data-b="" style={{ ["--i" as string]: 2 + i }} className="flex flex-col gap-3 border-t border-[#161B22]/20 pt-5">
                  <span className={`text-[11px] font-semibold tabular-nums tracking-[0.22em] ${brassOnLight}`}>{String(i + 1).padStart(2, "0")}</span>
                  <b className={`${serif} text-[40px] leading-none font-medium max-[860px]:text-[30px]`}>{t}</b>
                  <p className={`text-[15px] leading-relaxed ${softOnLight}`}>{x}</p>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      </Slide>
      {enquireSlide(current, "04")}
    </EnterpriseDeck>
  );
}

// ------------------------------------------------------------------ journal
export function NewsPage() {
  const current = `${BASE}/news`;
  const news = useNews();
  const lead = news[0]!;
  return (
    <EnterpriseDeck current={current}>
      <Slide name="The journal">
        <div className="relative grid h-full min-h-[560px] overflow-hidden bg-[#080B10] lg:grid-cols-[1fr_1.1fr]">
          <div className="relative flex flex-col justify-end gap-6 px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)]">
            <Crumb>Journal</Crumb>
            <Mask as="h1" className={h1} lines={["The", <em key="e" className="text-[#D6C09A]">journal.</em>]} />
            <p data-b="" style={{ ["--i" as string]: 3 }} className={`max-w-[44ch] text-[16px] leading-relaxed ${soft}`}>Where to go, when to go and what to pack, from the people who plan it every day.</p>
            <span className="ent-rule opacity-60" />
          </div>
          <a href={lead.href} className="ent-zoom group relative hidden overflow-hidden lg:block">
            <img src={lead.image} alt="" className="ent-kb absolute inset-0 h-full w-full object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,11,16,.9),transparent_55%)]" />
            <span data-b="" style={{ ["--i" as string]: 4 }} className="absolute inset-x-10 bottom-12 flex flex-col gap-3">
              <span className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${brass}`}>Latest · {lead.tag} · {lead.minutes} min</span>
              <span className={`${serif} text-[clamp(30px,3vw,48px)] leading-[1.04] group-hover:text-[#D6C09A]`}>{lead.title}</span>
              <span className={`max-w-[52ch] text-[14px] ${soft}`}>{lead.summary}</span>
            </span>
          </a>
        </div>
      </Slide>
      <Slide name="All articles">
        <Frame>
          <div className="flex flex-1 flex-col gap-8">
            <Eyebrow n="01">All articles</Eyebrow>
            <div className="ent-swipe grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">{news.map((a, i) => <ArticleCard key={a.href} a={a} i={i} />)}</div>
            <SwipeHint />
          </div>
        </Frame>
      </Slide>
      <Slide name="The monthly letter" id="enquire">
        <Frame className="bg-[#080B10]">
          <div className="grid grid-cols-1 flex-1 items-center gap-[clamp(28px,6vw,110px)] lg:grid-cols-[1fr_1fr] max-[860px]:content-center max-[860px]:gap-6">
            <div className="flex flex-col gap-6 max-[860px]:gap-4">
              <Eyebrow n="02">The monthly letter</Eyebrow>
              <Mask className={h2} lines={["One letter", <em key="e" className="text-[#D6C09A]">a month.</em>]} />
              <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[44ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>New articles, late availability and the occasional rate we can't advertise. Unsubscribe whenever you like.</p>
            </div>
            <div data-b="" style={{ ["--i" as string]: 3 }}><Newsletter id="news-newsletter" /></div>
          </div>
          <Colophon current={current} />
        </Frame>
      </Slide>
    </EnterpriseDeck>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const a = article(slug);
  if (!a) return null;
  const current = `${BASE}/news`;
  return (
    <EnterpriseDeck current={current}>
      <Slide name={a.title}>
        <div className="relative grid h-full min-h-[560px] overflow-hidden bg-[#080B10] lg:grid-cols-[1.1fr_1fr]">
          <div className="relative flex flex-col justify-end gap-6 px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)]">
            <Crumb><a href={`${BASE}/news`} className="hover:text-[#D6C09A]">Journal</a> <span className={brass}>/</span> {a.tag}</Crumb>
            <Mask as="h1" className={`${serif} text-[clamp(38px,4.6vw,76px)] leading-[1]`} lines={[a.title]} />
            <p data-b="" style={{ ["--i" as string]: 2 }} className={`flex flex-wrap gap-x-6 gap-y-1 text-[12px] uppercase tracking-[0.18em] ${soft}`}>
              <span>{date(a.date)}</span><span>{a.minutes} min read</span><span>{BRAND.name}</span>
            </p>
            <span className="ent-rule opacity-60" />
          </div>
          <div className="relative hidden overflow-hidden lg:block"><img src={a.image} alt="" className="ent-kb absolute inset-0 h-full w-full object-cover" /></div>
        </div>
      </Slide>
      <Slide name="The article" tone="light">
        <Frame light className="ent-article-frame">
          <article className="ent-article mx-auto grid w-full max-w-[1200px] gap-[clamp(24px,4vw,72px)] lg:grid-cols-[.8fr_1.2fr]">
            <p data-b="" style={{ ["--i" as string]: 0 }} className={`${serif} text-[clamp(26px,2.4vw,38px)] leading-[1.2] max-[860px]:hidden`}>{a.summary}</p>
            <div data-b="" style={{ ["--i" as string]: 1 }} className="ent-article-body flex flex-col gap-5 md:columns-2 md:block md:gap-10 max-[860px]:gap-0">
              {a.body.map((p, i) => <p key={i} className={`mb-5 break-inside-avoid text-[15.5px] leading-[1.75] max-[860px]:mb-3 max-[860px]:text-[14.5px] max-[860px]:leading-[1.6] ${softOnLight} ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-['Cormorant_Garamond',serif] first-letter:text-[64px] first-letter:leading-[.8] first-letter:text-[#161B22]" : ""}`}>{p}</p>)}
            </div>
          </article>
        </Frame>
      </Slide>
      <Slide name="Keep reading" id="enquire">
        <Frame className="bg-[#080B10]">
          <div className="flex flex-1 flex-col gap-8 max-[860px]:gap-4">
            <div className="flex flex-wrap items-end justify-between gap-6 max-[860px]:gap-4">
              <div className="flex flex-col gap-5 max-[860px]:gap-4">
                <Eyebrow n="02">Keep reading</Eyebrow>
                <Mask className={h3} lines={["Want to go? We'll plan it."]} />
              </div>
              <a data-b="" style={{ ["--i" as string]: 1 }} href={`${BASE}#enquire`} className={btn}>Plan a journey <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></a>
            </div>
            <div className="ent-swipe grid grid-cols-1 gap-8 md:grid-cols-2">{ARTICLES.filter((x) => x.slug !== a.slug).map((x, i) => <ArticleCard key={x.slug} a={fromArticle(x)} i={i} />)}</div>
            <SwipeHint />
          </div>
          <Colophon current={current} />
        </Frame>
      </Slide>
    </EnterpriseDeck>
  );
}

/** One of the agency's own posts (Marketing > Blog in TribeTravel), read in the browser from ?p=<slug>: one prerendered
 *  page serves every post, so a new post needs no rebuild. The post's design (colours, fonts, blocks) comes from
 *  TribeTravel as HTML. */
export function PostPage() {
  const current = `${BASE}/news`;
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("p") || "";
    if (!slug) { setError("This article couldn't be found."); return; }
    getPost(slug).then((p) => {
      setPost(p);
      document.title = `${p.seo_title || p.title} — ${BRAND.name}`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", p.seo_description || p.summary);
      for (const href of p.fonts || []) {
        if (!document.querySelector(`link[href="${href}"]`)) document.head.appendChild(Object.assign(document.createElement("link"), { rel: "stylesheet", href }));
      }
    }).catch((e: Error) => setError(e.message));
  }, []);

  return (
    <EnterpriseDeck current={current}>
      <Slide name="The article">
        <Frame>
          <article className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
            <Crumb><a href={`${BASE}/news`} className="hover:text-[#D6C09A]">Journal</a>{post?.category && <> <span className={brass}>/</span> {post.category}</>}</Crumb>
            {error ? (
              <div className="flex flex-col items-start gap-5 border border-[#ECE6DA]/12 p-8">
                <p className={`${serif} text-3xl`}>{error}</p>
                <a href={`${BASE}/news`} className={btn}>All articles</a>
              </div>
            ) : !post ? (
              <p className={`flex items-center gap-3 ${soft}`}><Loader2 className="h-5 w-5 animate-spin" /> Loading the article…</p>
            ) : (
              <>
                <h1 className={`d-rise ${serif} text-[clamp(38px,4.6vw,72px)] leading-[1]`}>{post.title}</h1>
                <p className={`flex flex-wrap gap-x-6 text-[12px] uppercase tracking-[0.18em] ${soft}`}>
                  <span>{date(post.date)}</span><span>{post.minutes} min read</span><span>{BRAND.name}</span>
                </p>
                {post.summary && <p className={`${serif} text-[28px] leading-snug`}>{post.summary}</p>}
                {/* Written in TribeTravel's block editor and cleaned there; shown in the agency's own design. */}
                <div className="overflow-hidden" dangerouslySetInnerHTML={{ __html: post.body_html }} />
              </>
            )}
          </article>
        </Frame>
      </Slide>
      {enquireSlide(current)}
    </EnterpriseDeck>
  );
}

// ------------------------------------------------------------------ contact
export function ContactPage() {
  const current = `${BASE}/contact`;
  const ways: [ReactNode, string, string, string, string][] = [
    [<WhatsAppIcon key="w" className="h-5 w-5" />, "WhatsApp", "The quickest way for a short question.", contact.whatsapp, "Start a chat"],
    [<Phone key="p" className="h-5 w-5" strokeWidth={1.4} />, contact.phoneDisplay, "Weekdays 08:30 to 17:00, Saturdays 09:00 to 12:00.", tel, "Call the office"],
    [<Mail key="e" className="h-5 w-5" strokeWidth={1.4} />, contact.email, "For documents and longer briefs.", mailto, "Write to us"],
  ];
  return (
    <EnterpriseDeck current={current}>
      <Slide name="Contact">
        <div className="relative h-full min-h-[600px] overflow-hidden">
          <Backdrop src={DESTINATIONS[4]!.photos[0]} />
          <div className="relative grid h-full items-end gap-10 px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)] lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col gap-6">
              <Crumb>Contact</Crumb>
              <Mask as="h1" className={h1} lines={["Talk to", <em key="e" className="text-[#D6C09A]">a person.</em>]} />
              <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[44ch] text-[16px] leading-relaxed text-[#ECE6DA]/80">Ask for a quote, book a call at a time that suits you, or send a message. We reply the same working day.</p>
            </div>
            <ul className="flex flex-col">
              {ways.map(([icon, title, line, href, cta], i) => (
                <li key={cta} data-b="" style={{ ["--i" as string]: 3 + i }}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 border-t border-[#ECE6DA]/20 py-5 last:border-b">
                    <span className={brass}>{icon}</span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <b className={`${serif} truncate text-[clamp(22px,2vw,30px)] leading-none font-medium transition-colors duration-500 group-hover:text-[#D6C09A]`}>{title}</b>
                      <span className="text-[13px] text-[#ECE6DA]/70">{line}</span>
                    </span>
                    <span className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] sm:flex">{cta} <ArrowUpRight className="h-4 w-4" strokeWidth={1.3} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Slide>
      <Slide name="Book a call" id="call"><Frame><BookCall n="01" /></Frame></Slide>
      {enquireSlide(current, "02")}
    </EnterpriseDeck>
  );
}

// ------------------------------------------------------------------ privacy
export function PrivacyPage() {
  const current = `${BASE}/privacy`;
  const sections: [string, string][] = [
    ["Who we are", `${BRAND.name} is the responsible party for personal information collected on this website. Contact our information officer at ${contact.email}.`],
    ["What we collect", "Your name, email address, phone number and trip details when you ask for a quote, book a call, chat with our concierge or sign up for our newsletter. We also collect anonymous visit statistics (Google Analytics and the Meta Pixel)."],
    ["Why we collect it", "To plan, quote and book your trip, to send the updates you asked for, and, if you signed up, our newsletter. We only use your details with your consent, which you give with the tick box on each form."],
    ["Our AI concierge", "The chat on this site is an AI assistant. It says so, it never quotes a price, and it asks before saving your details. A consultant reads every request it passes on."],
    ["Who we share it with", "Only the suppliers needed for your booking (airlines, hotels and tour operators), and our systems providers (TribeTravel). We never sell your details."],
    ["Your rights", "You can ask to see, correct or delete your information, or unsubscribe from the newsletter at any time. You can also complain to the Information Regulator."],
  ];
  return (
    <EnterpriseDeck current={current} enquire={false}>
      <Slide name="Privacy">
        <TitleSlide crumb="Privacy" image={DESTINATIONS[0]!.photos[2]} lines={["Your privacy,", <em key="e" className="text-[#D6C09A]">under POPIA.</em>]}
          intro="How we collect, use and protect personal information under the Protection of Personal Information Act." />
      </Slide>
      <Slide name="The policy" tone="light">
        <Frame light>
          <div className="flex flex-1 flex-col gap-8 max-[860px]:gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Eyebrow n="01" light>The policy</Eyebrow>
              <Example light>Template wording for this sample site</Example>
            </div>
            <div className="ent-swipe grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {sections.map(([t, x], i) => (
                <div key={t} data-b="" style={{ ["--i" as string]: 1 + i * 0.5 }} className="flex flex-col gap-3 border-t border-[#161B22]/20 pt-4">
                  <h2 className={`${serif} text-[28px] leading-none`}>{t}</h2>
                  <p className={`text-[14.5px] leading-relaxed ${softOnLight}`}>{x}</p>
                </div>
              ))}
            </div>
            <SwipeHint light />
            <p className={`text-[12.5px] max-[860px]:hidden ${softOnLight}`}>Each agency's privacy page is checked against its own processes before going live.</p>
          </div>
        </Frame>
      </Slide>
      <Slide name="Questions">
        <Frame className="bg-[#080B10]">
          <div className="flex flex-1 flex-col justify-center gap-6">
            <Eyebrow n="02">Questions</Eyebrow>
            <Mask className={h2} lines={["Ask the information officer.", <em key="e" className="text-[#D6C09A]">We answer in writing.</em>]} />
            <div data-b="" style={{ ["--i" as string]: 2 }} className="flex flex-wrap gap-3">
              <a href={mailto} className={btn}>{contact.email}</a>
              <a href={`${BASE}/contact`} className={ghost}>Other ways to reach us</a>
            </div>
          </div>
          <Colophon current={current} />
        </Frame>
      </Slide>
    </EnterpriseDeck>
  );
}
