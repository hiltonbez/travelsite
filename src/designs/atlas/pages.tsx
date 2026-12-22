// The Atlas site's ten pages, each a slide deck: home, destinations (and one page per destination), book, the three
// supplier feeds, how we work (automation), behind the counter (dashboard), about, contact and privacy. Each is
// prerendered on its own (scripts/snapshot.mjs PAGES). Slides with tone "dark" sit on the night ground, "light" on
// paper or white.
import { memo, useMemo, type ReactNode } from "react";
import { ArrowRight, Mail, MessageSquare, Phone, Plane, Sun } from "lucide-react";
import { Slide } from "@/site-kit/deck";
import { BRAND, WhatsAppIcon, contact, mailto, tel } from "@/designs/shared";
import { CallSlots, Departures } from "@/designs/atlas/book";
import { openChat } from "@/designs/atlas/hooks";
import { CITIES, DESTINATIONS, PLACE, TRIPS, destination, type Trip } from "@/designs/atlas/content";
import { ClientList, DashboardFrame, Kpis, Reports, SupplierList, Trends } from "@/designs/atlas/dashboard";
import { FeedColumns } from "@/designs/atlas/feeds";
import { FlowDiagram, Rules, SentMessages, useSteps } from "@/designs/atlas/flow";
import { Globe } from "@/designs/atlas/globe";
import {
  DashboardContent, DeparturesContent, DestinationCard, DestinationsContent, FeedsContent, FlowContent, Heading, HeroContent, LetterContent, PlanContent, coords,
} from "@/designs/atlas/home";
import { AtlasDeck, FooterRow } from "@/designs/atlas/layout";
import { CountUp, ExampleTag, Eyebrow, Frame, Lines, SwipeHint } from "@/designs/atlas/parts";
import { BASE, FEEDS, btnLight, display, em, ghost, h1, h2, label, mono, muted } from "@/designs/atlas/theme";

/** An inner page's opening slide (night): where you are, the title, a line of intro, and what the page puts beside it. */
function PageHero({ crumb, title, intro, children, aside }: { crumb: ReactNode; title: ReactNode[]; intro?: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <Frame tone="night">
      <div className={`grid items-center gap-10 ${aside ? "lg:grid-cols-[1.05fr_.95fr]" : ""}`}>
        <div className="flex flex-col gap-7">
          <p data-b="" className={`${label} text-white/55`}><a href={BASE} className="hover:text-white">Home</a> <span className="text-[#D6B97F]">/</span> {crumb}</p>
          <Lines as="h1" className={`${h1} max-w-[14ch]`} lines={title} start={1} />
          {intro && <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[52ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">{intro}</p>}
          {children && <div data-b="" style={{ ["--i" as string]: 4 }}>{children}</div>}
        </div>
        {aside && <div data-b="" style={{ ["--i" as string]: 2 }} className="max-lg:hidden">{aside}</div>}
      </div>
    </Frame>
  );
}

const globeBox = "mx-auto w-full max-w-[min(580px,calc(100svh-200px))]";
const italic = (t: string) => <span key={t} className={em}>{t}</span>;

// ------------------------------------------------------------------ home
function AtlasHomeBody() {
  return (
    <AtlasDeck current={BASE} autoplay>
      <Slide name="Where to next" tone="dark"><Frame tone="night"><HeroContent /></Frame></Slide>
      <Slide name="Live packages" tone="light" id="feeds"><Frame tone="paper"><FeedsContent /></Frame></Slide>
      <Slide name="Destinations" tone="light"><Frame tone="white"><DestinationsContent /></Frame></Slide>
      <Slide name="Group departures" tone="light" id="groups"><Frame tone="paper"><DeparturesContent /></Frame></Slide>
      <Slide name="How we work" tone="dark" id="flow"><Frame tone="night"><FlowContent /></Frame></Slide>
      <Slide name="Behind the counter" tone="light" id="dashboard"><Frame tone="paper"><DashboardContent /></Frame></Slide>
      <Slide name="Plan my trip" tone="light" id="quote"><Frame tone="white"><PlanContent /></Frame></Slide>
      <Slide name="The trip letter" tone="dark"><Frame tone="night"><LetterContent /></Frame></Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ destinations
/** A few trips in progress for the suppliers globe. */
const SOME_TRIPS = TRIPS.slice(0, 6);
/** The six destinations' arcs from Johannesburg, for the destinations globe. */
const TO_PLACES: Trip[] = DESTINATIONS.map((d) => ({ from: "JNB", to: PLACE[d.slug]!, who: d.name, day: "" }));

function DestinationsPageBody() {
  return (
    <AtlasDeck current={`${BASE}/destinations`}>
      <Slide name="Destinations" tone="dark">
        <PageHero crumb="Destinations" title={["Where would you", italic("like to land?")]}
          intro="Six places our clients love, from a long weekend in the bush to the Greek islands. Every trip is tailor-made around you."
          aside={<Globe trips={TO_PLACES} className={globeBox} label="A globe with arcs from Johannesburg to each of our six destinations." />}>
          <a href="#places" className={btnLight}>See the six <ArrowRight className="h-4 w-4" /></a>
        </PageHero>
      </Slide>
      <Slide name="Six places" tone="light" id="places"><Frame tone="white"><DestinationsContent /></Frame></Slide>
      <Slide name="Today's specials" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-7">
            <Heading eyebrow="Specials · live from our suppliers" lines={["Today's packages,", italic("straight from the source.")]} link={[`${BASE}/suppliers`, "About the feeds"]} />
            <FeedColumns height="min(34svh,330px)" />
          </div>
        </Frame>
      </Slide>
      <Slide name="Plan my trip" tone="light" id="quote"><Frame tone="white"><PlanContent /></Frame></Slide>
    </AtlasDeck>
  );
}

function DestinationPageBody({ slug }: { slug: string }) {
  const d = destination(slug);
  const code = PLACE[slug];
  const trips = useMemo<Trip[]>(() => (code ? [{ from: "JNB", to: code, who: "", day: "" }, ...TRIPS.filter((t) => t.to !== code).slice(0, 5)] : TRIPS), [code]);
  if (!d || !code) return null;
  const c = CITIES[code];
  const others = DESTINATIONS.filter((x) => x.slug !== d.slug).slice(0, 3);
  const short = d.name.split(" & ")[0]!;
  return (
    <AtlasDeck current={`${BASE}/destinations`}>
      <Slide name={d.name} tone="dark">
        <Frame tone="night" className="justify-end" bleed={
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <img src={d.photos[0]} alt="" className="atlas-kb absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,26,40,.82),rgba(11,26,40,.35)_60%,rgba(11,26,40,.15)),linear-gradient(0deg,rgba(11,26,40,.7),transparent_45%)]" />
          </div>
        }>
          <div className="flex flex-col gap-6 pb-[4svh]">
            <p data-b="" className={`${label} text-white/70`}><a href={BASE} className="hover:text-white">Home</a> <span className="text-[#D6B97F]">/</span> <a href={`${BASE}/destinations`} className="hover:text-white">Destinations</a> <span className="text-[#D6B97F]">/</span> {d.name}</p>
            <Lines as="h1" className={`${display} text-[clamp(56px,9vw,150px)] leading-[0.92]`} lines={[d.name]} start={1} />
            <p data-b="" style={{ ["--i" as string]: 2 }} className="max-w-[50ch] text-[17px] leading-relaxed text-white/80 md:text-[19px]">{d.tagline}</p>
            <div data-b="" style={{ ["--i" as string]: 3 }} className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href="#quote" className={btnLight}>Plan my {short} trip <ArrowRight className="h-4 w-4" /></a>
              <span className={`flex items-center gap-2 ${mono} text-[12px] text-white/75`}><Plane className="h-4 w-4 text-[#D6B97F]" strokeWidth={1.6} /> JNB → {d.code} · {d.flight}</span>
              <span className={`${mono} text-[12px] text-white/75`}>{coords(c.lat, c.lon)}</span>
            </div>
          </div>
        </Frame>
      </Slide>

      <Slide name="Where it is" tone="dark">
        <Frame tone="night">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <div data-b="" style={{ ["--i" as string]: 2 }} className="max-lg:hidden">
              <Globe focus={code} trips={trips} className={globeBox} label={`A globe turned to ${d.name}, with the route from Johannesburg drawn in light.`} />
            </div>
            <div className="flex flex-col gap-7">
              <Eyebrow>{d.region} · {coords(c.lat, c.lon)}</Eyebrow>
              <Lines className={h2} lines={["Getting there,", italic("and when to go.")]} />
              <p data-b="" style={{ ["--i" as string]: 2 }} className="atl-sp-hide max-w-[52ch] text-[17px] leading-relaxed text-white/72">{d.intro}</p>
              <dl data-b="" style={{ ["--i" as string]: 3 }} className="grid grid-cols-1 gap-px bg-white/12 sm:grid-cols-2">
                <div className="flex flex-col gap-2 bg-[#0E2134] p-5"><dt className={`${label} flex items-center gap-2 text-[#D6B97F]`}><Plane className="h-3.5 w-3.5" /> Flight</dt><dd>JNB → {d.code} · {d.flight}</dd></div>
                <div className="flex flex-col gap-2 bg-[#0E2134] p-5"><dt className={`${label} flex items-center gap-2 text-[#D6B97F]`}><Sun className="h-3.5 w-3.5" /> Best time to go</dt><dd className="text-[15px] leading-snug">{d.bestTime}</dd></div>
                <div className="flex flex-col gap-3 bg-[#0E2134] p-5 sm:col-span-2"><dt className={`${label} text-[#D6B97F]`}>Good for</dt>
                  <dd className="flex flex-wrap gap-2">{d.goodFor.map((g) => <span key={g} className="border border-white/20 px-3 py-1 text-[13px]">{g}</span>)}</dd></div>
              </dl>
            </div>
          </div>
        </Frame>
      </Slide>

      <Slide name="A sample itinerary" tone="light">
        <Frame tone="white">
          <div className="atl-gap-s grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div data-b="" style={{ ["--i" as string]: 1 }} className="atl-itin-photos grid h-[clamp(260px,62svh,600px)] grid-cols-[1.4fr_1fr] grid-rows-2 gap-2">
              <span className="atlas-zoom row-span-2 overflow-hidden"><img src={d.photos[0]} alt={d.name} className="atlas-kb h-full w-full object-cover" /></span>
              <span className="atlas-zoom overflow-hidden"><img src={d.photos[1]} alt="" loading="lazy" className="h-full w-full object-cover" /></span>
              <span className="atlas-zoom overflow-hidden"><img src={d.photos[2]} alt="" loading="lazy" className="h-full w-full object-cover" /></span>
            </div>
            <div className="atl-gap-s flex flex-col gap-6">
              <Eyebrow>A sample itinerary</Eyebrow>
              <Lines className={h2} lines={[`${d.days.length} days in ${short},`, italic("at your pace.")]} />
              <ol className="atl-days atl-sp-swipe flex flex-col">
                {d.days.map(([title, text], i) => (
                  <li key={title} data-b="" style={{ ["--i" as string]: 3 + i }} className="atl-day grid grid-cols-[3rem_1fr] gap-2 border-t border-[#0C1B2A]/10 py-3">
                    <span className={`${mono} text-[12px] text-[#8A6428]`}>0{i + 1}</span>
                    <span><b className="font-semibold">{title}</b><span className={`block text-[14px] leading-snug ${muted}`}>{text}</span></span>
                  </li>
                ))}
              </ol>
              <SwipeHint short />
              <p className={`atl-ph-hide text-[13px] ${muted}`}>Every trip is tailor-made: we change the days, the hotels and the pace to suit you.</p>
            </div>
          </div>
        </Frame>
      </Slide>

      <Slide name={`Live packages for ${short}`} tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-7">
            <Heading eyebrow={`Live packages for ${short}`} lines={["Today's prices,", italic("from our suppliers.")]} link={[`${BASE}/suppliers`, "Every live package"]} />
            <FeedColumns match={short} height="min(38svh,360px)" />
          </div>
        </Frame>
      </Slide>

      <Slide name="Plan my trip" tone="light" id="quote"><Frame tone="white"><PlanContent place={d.name} /></Frame></Slide>

      <Slide name="More destinations" tone="dark">
        <Frame tone="night">
          <div className="atl-gap-s flex flex-col gap-8">
            <div className="atl-gap-s flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-4"><Eyebrow>More destinations</Eyebrow><Lines className={h2} lines={["Somewhere", italic("else in mind?")]} /></div>
              <a data-b="" style={{ ["--i" as string]: 2 }} href={`${BASE}/destinations`} className={`${ghost} text-white`}>All destinations <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="atl-swipe grid grid-cols-1 gap-2 md:grid-cols-3">{others.map((x, i) => <DestinationCard key={x.slug} d={x} i={i} tall={false} />)}</div>
            <SwipeHint />
            <FooterRow />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ book
function BookPageBody() {
  return (
    <AtlasDeck current={`${BASE}/book`}>
      <Slide name="Book" tone="dark">
        <PageHero crumb="Book" title={["Pick a date.", italic("Take a seat.")]}
          intro="Group departures with a set number of seats, and calls with a consultant at a time that suits you. You always see what's left before you ask.">
          <div className="grid grid-cols-1 max-w-[720px] gap-px bg-white/12 sm:grid-cols-2">
            {[["#departures", "01", "Group departures", "Six small-group trips, seats shown live"], ["#call", "02", "Call a consultant", "Pick a time; we call you"]].map(([href, n, t, x]) => (
              <a key={href} href={href} className="group flex flex-col gap-2 bg-[#0E2134] p-5 transition-colors hover:bg-[#13304A]">
                <span className={`${mono} text-[12px] text-[#D6B97F]`}>{n}</span>
                <b className={`${display} flex items-center justify-between text-[24px]`}>{t} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></b>
                <span className="text-[14px] text-white/60">{x}</span>
              </a>
            ))}
          </div>
        </PageHero>
      </Slide>
      <Slide name="Group departures" tone="light" id="departures">
        <Frame tone="paper">
          <div className="flex flex-col gap-7">
            <Heading eyebrow={<>Group departures · <span className="normal-case tracking-normal">example trips</span></>} lines={["Seats update", italic("as people book.")]} />
            <Departures />
          </div>
        </Frame>
      </Slide>
      <Slide name="Call a consultant" tone="light" id="call">
        <Frame tone="white">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div className="flex flex-col gap-6 lg:pt-6">
              <Eyebrow>Live times · talk to a consultant</Eyebrow>
              <Lines className={h2} lines={["Your time,", italic("not ours.")]} />
              <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[44ch] text-[17px] leading-relaxed ${muted}`}>Pick a time and a consultant calls you to plan your trip. Times are live: when one fills up, we show you the next free one.</p>
            </div>
            <div data-b="" style={{ ["--i" as string]: 3 }}><CallSlots /></div>
          </div>
        </Frame>
      </Slide>
      <Slide name="Book a resort online" tone="dark">
        <Frame tone="night">
          <div className="flex flex-col">
            <div className="flex max-w-[860px] flex-col gap-7">
              <Eyebrow>Book a resort online</Eyebrow>
              <Lines className={h1} lines={["Mauritius,", italic("bookable right here.")]} />
              <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[52ch] text-[17px] leading-relaxed text-white/70">Beachcomber's resorts come with live rates for your dates: check availability and pick your room without waiting for a quote.</p>
              <a data-b="" style={{ ["--i" as string]: 4 }} href={`${BASE}/suppliers`} className={`${btnLight} self-start`}>See live rates <ArrowRight className="h-4 w-4" /></a>
            </div>
            <FooterRow />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ suppliers
function SuppliersPageBody() {
  return (
    <AtlasDeck current={`${BASE}/suppliers`}>
      <Slide name="Live packages" tone="dark">
        <PageHero crumb="Live packages" title={["Three feeds,", italic("always live.")]}
          intro="Three suppliers whose systems talk straight to ours. Their packages and prices arrive here as they change, so what you see is available today."
          aside={<Globe rings trips={SOME_TRIPS} className={globeBox} label="A globe with three fine rings orbiting it, one for each supplier feed." />}>
          <ul className="flex flex-col border-t border-white/12 sm:max-w-[520px]">
            {FEEDS.map((f) => (
              <li key={f.key} className="flex items-center gap-4 border-b border-white/12 py-3 text-[15px]">
                <span className="h-px w-6" style={{ background: f.colour }} aria-hidden="true" />{f.name}
                <span className="ml-auto text-[13px] text-white/55">{f.example ? "Example" : f.line}</span>
              </li>
            ))}
          </ul>
        </PageHero>
      </Slide>
      <Slide name="The three feeds" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-7">
            <Heading eyebrow="Side by side" lines={["Every package,", italic("at today's price.")]} intro="Book Beachcomber online. Ask about the others and we hold them for you." />
            <FeedColumns height="min(36svh,360px)" />
          </div>
        </Frame>
      </Slide>
      <Slide name="How it works" tone="dark">
        <Frame tone="night">
          <div className="atl-gap-s flex flex-col gap-10">
            <div className="flex flex-col gap-4"><Eyebrow>How it works</Eyebrow><Lines className={h2} lines={["From their system", italic("to this page.")]} /></div>
            <ol className="atl-swipe grid grid-cols-1 gap-px bg-white/12 md:grid-cols-3">
              {[
                ["The supplier updates", "A rate changes or a new package goes on sale in the supplier's own system."],
                ["TribeTravel picks it up", "Our travel system reads the feed, matches it to our destinations and adds our service."],
                ["It's on this page", "You see it at today's price. Book it online, or ask and we'll hold it for you."],
              ].map(([t, x], i) => (
                <li key={t} data-b="" style={{ ["--i" as string]: 3 + i }} className="atl-step flex min-h-[230px] flex-col gap-3 bg-[#0E2134] p-7">
                  <span className={`atl-step-n ${display} text-[64px] leading-none text-[#D6B97F]/70`}>0{i + 1}</span>
                  <b className={`${display} mt-auto text-[26px]`}>{t}</b>
                  <p className="text-[15px] leading-relaxed text-white/65">{x}</p>
                </li>
              ))}
            </ol>
            <SwipeHint />
            <FooterRow />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ automation
function FlowRunSlide() {
  const step = useSteps();
  return (
    <div className="atl-gap flex flex-col gap-10">
      <div className="atl-gap-s flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4"><Eyebrow>One enquiry, start to finish</Eyebrow><Lines className={h2} lines={["Seven steps.", italic("No retyping.")]} /></div>
        <span data-b="" style={{ ["--i" as string]: 2 }} className="text-[#8A6428]"><ExampleTag>Example run</ExampleTag></span>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }}><FlowDiagram step={step} /></div>
      <div data-b="" style={{ ["--i" as string]: 4 }} className="max-lg:hidden"><SentStrip step={step} /></div>
    </div>
  );
}

/** A compact line of what has gone out so far, under the flow. */
function SentStrip({ step }: { step: number }) {
  const items: [number, string][] = [[3, "WhatsApp to Naledi"], [3, "Email to Naledi"], [4, "Reminder to Thandi"], [6, "Email to Thompsons"]];
  return (
    <p className={`flex flex-wrap gap-x-8 gap-y-2 border-t border-[#0C1B2A]/10 pt-5 ${mono} text-[12px]`}>
      <span className={muted}>Sent so far:</span>
      {items.map(([at, t]) => <span key={t} className={`transition-opacity duration-700 ${step >= at ? "opacity-100" : "opacity-25"}`}>✓ {t}</span>)}
    </p>
  );
}

function SentSlide() {
  const step = useSteps();
  return (
    <div className="atl-gap grid grid-cols-1 items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div className="atl-gap-s flex flex-col gap-6">
        <Eyebrow>What it sent</Eyebrow>
        <Lines className={h2} lines={["The right message,", italic("at the right moment.")]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`atl-ph-hide max-w-[44ch] text-[17px] leading-relaxed ${muted}`}>The client hears on WhatsApp and email, the consultant gets a nudge only when it's needed, and the supplier gets the booking without anyone retyping it.</p>
        <span data-b="" style={{ ["--i" as string]: 3 }} className="text-[#8A6428]"><ExampleTag>Example messages</ExampleTag></span>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }}><SentMessages step={step} /></div>
    </div>
  );
}

function AutomationPageBody() {
  return (
    <AtlasDeck current={`${BASE}/automation`}>
      <Slide name="How we work" tone="dark">
        <PageHero crumb="How we work" title={["One message.", italic("The rest runs itself.")]}
          intro="Every enquiry follows the same route through our travel system, so it's answered fast, followed up on time and confirmed with the supplier." >
          <a href="#run" className={btnLight}>Watch an enquiry run <ArrowRight className="h-4 w-4" /></a>
        </PageHero>
      </Slide>
      <Slide name="The flow" tone="light" id="run"><Frame tone="paper"><FlowRunSlide /></Frame></Slide>
      <Slide name="What it sent" tone="light"><Frame tone="white"><SentSlide /></Frame></Slide>
      <Slide name="The rules" tone="dark">
        <Frame tone="night">
          <div className="atl-gap grid grid-cols-1 items-start gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div className="atl-gap-s flex flex-col gap-6">
              <Eyebrow>The rules behind it</Eyebrow>
              <Lines className={h2} lines={["Written once.", italic("Run every time.")]} />
              <p data-b="" style={{ ["--i" as string]: 2 }} className="atl-ph-hide max-w-[40ch] text-[17px] leading-relaxed text-white/70">Lead reminders, WhatsApp and email notifications and supplier messages are rules in TribeTravel. These are some of ours.</p>
              <span data-b="" style={{ ["--i" as string]: 3 }} className="text-[#D6B97F]"><ExampleTag>Example rules</ExampleTag></span>
            </div>
            <Rules />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ dashboard
function DashboardPageBody() {
  return (
    <AtlasDeck current={`${BASE}/dashboard`}>
      <Slide name="Behind the counter" tone="dark">
        <PageHero crumb="Behind the counter" title={["Behind", italic("the counter.")]}
          intro="Our side of the screen: the dashboard and reports we run the agency on, and the clients and suppliers we look after. Every figure here is an example.">
          <span className="text-[#D6B97F]"><ExampleTag>Example data throughout</ExampleTag></span>
        </PageHero>
      </Slide>
      <Slide name="This month" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-6">
            <Heading eyebrow="The dashboard · this month" lines={["The numbers,", italic("every morning.")]} />
            <div data-b="" style={{ ["--i" as string]: 3 }}><DashboardFrame><Kpis /><Trends /></DashboardFrame></div>
          </div>
        </Frame>
      </Slide>
      <Slide name="Reports" tone="light">
        <Frame tone="white">
          <div className="flex flex-col gap-6">
            <Heading eyebrow="Advanced reporting" lines={["Where the business", italic("comes from.")]} />
            <div data-b="" style={{ ["--i" as string]: 3 }}><Reports /></div>
          </div>
        </Frame>
      </Slide>
      <Slide name="Clients and suppliers" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-6">
            <Heading eyebrow="Customer and supplier management" lines={["Every client.", italic("Every supplier.")]}
              intro="Each client's trips, quotes, messages and preferences in one place, and each supplier's feed, contracts and bookings beside them." />
            <div data-b="" style={{ ["--i" as string]: 3 }} className="atl-swipe atl-swipe-wide grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_1fr]">
              <ClientList />
              <SupplierList />
            </div>
            <SwipeHint />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ about
const TEAM: [string, string, string][] = [
  ["Thandi Mokoena", "Islands & honeymoons", "Has stayed at nine of Mauritius's resorts, so you don't have to guess."],
  ["Pieter van der Berg", "Safari & self-drive", "Fifteen years planning trips into the Kruger and Botswana."],
  ["Aisha Khan", "Europe & group tours", "Hosts our Greek islands departure and knows the Schengen visa process inside out."],
];

function Figures() {
  const figs: [number, string, string][] = [[1200, "+", "trips planned"], [24, "h", "to your quote"], [3, "", "live supplier feeds"], [4.9, " / 5", "from our clients"]];
  return (
    <div className="grid grid-cols-2 gap-px bg-[#0C1B2A]/10 md:grid-cols-4">
      {figs.map(([n, suffix, t], i) => (
        <div key={t} data-b="" style={{ ["--i" as string]: 3 + i }} className="flex flex-col gap-3 bg-[#F4F1EA] p-6 md:p-8">
          <b className={`${display} text-[clamp(44px,5.4vw,84px)] leading-none`}><CountUp value={n} suffix={suffix} decimals={n % 1 ? 1 : 0} /></b>
          <span className={`text-[15px] ${muted}`}>{t}</span>
        </div>
      ))}
    </div>
  );
}

function AboutPageBody() {
  return (
    <AtlasDeck current={`${BASE}/about`}>
      <Slide name="About" tone="dark">
        <PageHero crumb="About" title={["Real people,", italic("with a very good system.")]}
          intro={`${BRAND.name} plans tailor-made holidays and group trips from South Africa. Every quote is priced by a person who has been there, and our travel system makes sure nothing is forgotten.`} />
      </Slide>
      <Slide name="In numbers" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-10">
            <Heading eyebrow="In numbers" lines={["Small enough to know you.", italic("Big enough to deliver.")]} />
            <Figures />
            <p className={`text-xs ${muted}`}>Example figures for this sample site.</p>
          </div>
        </Frame>
      </Slide>
      <Slide name="Your consultants" tone="light">
        <Frame tone="white">
          <div className="atl-gap-s flex flex-col gap-10">
            <Heading eyebrow="Your consultants" lines={["The people", italic("behind your quote.")]} intro="Example consultants for this sample site." keep />
            <div className="atl-swipe atl-lined grid grid-cols-1 gap-px bg-[#0C1B2A]/10 md:grid-cols-3">
              {TEAM.map(([name, role, line], i) => (
                <div key={name} data-b="" style={{ ["--i" as string]: 3 + i }} className="flex flex-col gap-4 bg-white p-7">
                  <span aria-hidden="true" className={`flex h-16 w-16 items-center justify-center rounded-full border border-[#0C1B2A]/15 ${display} text-[22px]`}>
                    {name.split(" ").map((w) => w[0]).filter((x) => x === x?.toUpperCase()).slice(0, 2).join("")}
                  </span>
                  <b className={`${display} text-[28px] leading-tight`}>{name}</b>
                  <span className={`${label} text-[#8A6428]`}>{role}</span>
                  <p className={`text-[15px] leading-relaxed ${muted}`}>{line}</p>
                </div>
              ))}
            </div>
            <SwipeHint />
          </div>
        </Frame>
      </Slide>
      <Slide name="Why book with us" tone="dark">
        <Frame tone="night">
          <div className="atl-gap-s flex flex-col gap-10">
            <div className="flex flex-col gap-4"><Eyebrow>Why book with us</Eyebrow><Lines className={h2} lines={["Protected,", italic("from quote to home.")]} /></div>
            <div className="atl-swipe grid grid-cols-1 gap-px bg-white/12 md:grid-cols-3">
              {[["Accredited", "Your agency's ASATA and IATA numbers go here."], ["Protected", "Payments go through a registered trust account."], ["Always on", "A real person on WhatsApp while you travel."]].map(([t, x], i) => (
                <div key={t} data-b="" style={{ ["--i" as string]: 3 + i }} className="flex flex-col gap-3 bg-[#0E2134] p-7">
                  <span className={`${mono} text-[12px] text-[#D6B97F]`}>0{i + 1}</span>
                  <b className={`${display} text-[28px]`}>{t}</b>
                  <span className="text-[15px] text-white/65">{x}</span>
                </div>
              ))}
            </div>
            <SwipeHint />
            <a data-b="" style={{ ["--i" as string]: 6 }} href={`${BASE}/contact`} className={`${btnLight} self-start`}>Talk to a consultant <ArrowRight className="h-4 w-4" /></a>
            <FooterRow />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ contact
function ContactPageBody() {
  const ways: [ReactNode, string, string, string, string][] = [
    [<WhatsAppIcon key="w" className="h-5 w-5" />, "WhatsApp", "Fastest for quick questions", contact.whatsapp, "Chat now"],
    [<Phone key="p" className="h-5 w-5" strokeWidth={1.6} />, contact.phoneDisplay, "Mon to Fri 08:30 to 17:00, Sat 09:00 to 12:00", tel, "Call us"],
    [<Mail key="e" className="h-5 w-5" strokeWidth={1.6} />, contact.email, "For documents and longer briefs", mailto, "Email us"],
  ];
  return (
    <AtlasDeck current={`${BASE}/contact`}>
      <Slide name="Contact" tone="dark">
        <PageHero crumb="Contact" title={["Talk to", italic("a real person.")]} intro="Ask for a quote, chat to our assistant, or send us a WhatsApp. We reply the same day.">
          <div className="atl-ways grid grid-cols-1 gap-px bg-white/12 sm:grid-cols-2 xl:grid-cols-4">
            {ways.map(([icon, title, line, href, cta]) => (
              <a key={cta} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex flex-col gap-3 bg-[#0E2134] p-5 transition-colors hover:bg-[#13304A]">
                <span className="text-[#D6B97F]">{icon}</span>
                <b className="atl-way-title text-[15px] font-semibold break-all">{title}</b>
                <span className="atl-ph-hide text-[13px] leading-snug text-white/55">{line}</span>
                <span className="mt-auto flex items-center gap-1.5 text-[13px] font-semibold">{cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
              </a>
            ))}
            <button type="button" onClick={openChat} className="group flex flex-col gap-3 bg-[#0E2134] p-5 text-left transition-colors hover:bg-[#13304A]">
              <span className="text-[#D6B97F]"><MessageSquare className="h-5 w-5" strokeWidth={1.6} /></span>
              <b className="text-[15px] font-semibold">AI assistant</b>
              <span className="atl-ph-hide text-[13px] leading-snug text-white/55">Day or night. It builds your brief for a consultant.</span>
              <span className="mt-auto flex items-center gap-1.5 text-[13px] font-semibold">Ask now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
            </button>
          </div>
        </PageHero>
      </Slide>
      <Slide name="Get a quote" tone="light" id="quote"><Frame tone="white"><PlanContent /></Frame></Slide>
      <Slide name="The trip letter" tone="dark"><Frame tone="night"><LetterContent /></Frame></Slide>
    </AtlasDeck>
  );
}

// ------------------------------------------------------------------ privacy
function PrivacyPageBody() {
  const sections: [string, string][] = [
    ["Who we are", `${BRAND.name} is the responsible party for personal information collected on this website. Contact our information officer at ${contact.email}.`],
    ["What we collect", "Your name, email address, phone number and trip details when you ask for a quote, request seats on a departure, book a call, chat with our assistant or sign up for our newsletter. We also collect anonymous visit statistics."],
    ["Why we collect it", "To plan, quote and book your trip, to send the WhatsApp and email updates you asked for, and, if you signed up, our newsletter. We only use your details with your consent, which you give with the tick box on each form."],
    ["Our AI assistant", "The chat on this site is an AI assistant. It says so, it never confirms a price, and it asks before saving your details. A consultant reads every request it passes on."],
    ["Who we share it with", "Only the suppliers needed for your booking (airlines, hotels, cruise lines and tour operators), and our systems provider (TribeTravel). We never sell your details."],
    ["Your rights", "You can ask to see, correct or delete your information, or unsubscribe from the newsletter at any time. You can also complain to the Information Regulator."],
  ];
  return (
    <AtlasDeck current={`${BASE}/privacy`}>
      <Slide name="Privacy" tone="dark">
        <PageHero crumb="Privacy" title={["Your privacy", italic("(POPIA).")]}
          intro="How we collect, use and protect your personal information under the Protection of Personal Information Act.">
          <p className="max-w-[60ch] border-l border-[#D6B97F] pl-4 text-[14px] text-white/65">Template wording for this sample site. Each agency's privacy page is checked against its own processes before going live.</p>
        </PageHero>
      </Slide>
      <Slide name="The policy" tone="light">
        <Frame tone="paper">
          <div className="flex flex-col gap-2">
          <div className="atl-swipe atl-lined grid grid-cols-1 gap-px bg-[#0C1B2A]/10 md:grid-cols-2 xl:grid-cols-3">
            {sections.map(([t, x], i) => (
              <div key={t} data-b="" style={{ ["--i" as string]: i }} className="flex flex-col gap-3 bg-[#F4F1EA] p-6 md:p-7">
                <span className={`${mono} text-[12px] text-[#8A6428]`}>0{i + 1}</span>
                <h2 className={`${display} text-[24px] leading-tight`}>{t}</h2>
                <p className={`text-[15px] leading-relaxed ${muted}`}>{x}</p>
              </div>
            ))}
          </div>
          <SwipeHint />
          </div>
        </Frame>
      </Slide>
      <Slide name="Ask us" tone="dark">
        <Frame tone="night">
          <div className="flex flex-col">
            <div className="flex max-w-[820px] flex-col gap-7">
              <Eyebrow>Your information</Eyebrow>
              <Lines className={h1} lines={["Questions about", italic("your details?")]} />
              <a data-b="" style={{ ["--i" as string]: 3 }} href={`${BASE}/contact`} className={`${btnLight} self-start`}>Ask us about your information <ArrowRight className="h-4 w-4" /></a>
            </div>
            <FooterRow />
          </div>
        </Frame>
      </Slide>
    </AtlasDeck>
  );
}


// Each page is memoised: the deck writes the slide into the address (history.replaceState), the router re-renders
// the route on that, and a page that re-rendered with new slides would make the deck write the address again.
export const AtlasHome = memo(AtlasHomeBody);
export const DestinationsPage = memo(DestinationsPageBody);
export const DestinationPage = memo(DestinationPageBody);
export const BookPage = memo(BookPageBody);
export const SuppliersPage = memo(SuppliersPageBody);
export const AutomationPage = memo(AutomationPageBody);
export const DashboardPage = memo(DashboardPageBody);
export const AboutPage = memo(AboutPageBody);
export const ContactPage = memo(ContactPageBody);
export const PrivacyPage = memo(PrivacyPageBody);
