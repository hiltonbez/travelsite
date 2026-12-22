// Tamboti's ten pages, each a deck of full-screen slides: home, the regions (and one page per region), small-group
// departures, plan your safari (seats, tailor-made, a call), specials (live Beachcomber rates), guest stories,
// conservation and guiding, contact and the POPIA privacy notice.
import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { B, Slide, useSlide } from "@/site-kit/deck";
import { WhatsAppIcon, contact, mailto, tel } from "@/designs/shared";
import { DEPARTURES, GUIDES, PHOTO, REGIONS, STORIES, region } from "@/designs/living-map/content";
import {
  BookCall, Concierge, DepartureTable, Newsletter, PhoneUpdates, PlanForm, RateCards, Reminders, SeatBooking, SeatPlan, Swipe, Tag,
} from "@/designs/living-map/features";
import { AfricaMap, Counter, Photo, Reveal, SafariSite, openConcierge, type Tone } from "@/designs/living-map/frame";
import { BASE, FULL_NAME, NAME, img } from "@/designs/living-map/theme";

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const ix = (i: number) => ({ "--i": i }) as CSSProperties;

// ------------------------------------------------------------------------------------------------ shared slides

function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const anchorRef = useRef<HTMLElement>(null);
  const [muted, setMuted] = useState(true);
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const { active } = useSlide();
  useEffect(() => {
    const el = anchorRef.current;
    if (el) setPortalTarget(el.closest(".deck-root"));
  }, []);
  useEffect(() => { if (active && portalTarget) ref.current?.play().catch(() => {}); }, [active, portalTarget]);
  const toggle = () => { if (ref.current) { ref.current.muted = !muted; setMuted(!muted); } };
  return (
    <>
      {portalTarget && createPortal(
        <div className="tb-hero-video-portal" style={{ display: active ? "block" : "none" }}>
          <video ref={ref} src={src} poster={poster} muted loop playsInline preload="auto"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>,
        portalTarget
      )}
      <figure ref={anchorRef} className="tb-photo tb-shade">
        <button onClick={toggle} aria-label={muted ? "Unmute" : "Mute"}
          className="tb-sound-toggle">{muted ? "\u{1F507}" : "\u{1F50A}"}</button>
      </figure>
    </>
  );
}

function Hero({ photo, alt, eyebrow, lines, lede, meta, children, position, video }: {
  photo: string; alt: string; eyebrow: ReactNode; lines: ReactNode[]; lede?: ReactNode; meta?: [string, string]; children?: ReactNode; position?: string; video?: string;
}) {
  return (
    <div className="tb-slide tb-hero">
      {video ? <HeroVideo src={video} poster={img(photo, 1600)} /> : <Photo id={photo} alt={alt} {...(position ? { position } : {})} />}
      <div className="tb-hero-copy">
        <B as="p" className="tb-eyebrow">{eyebrow}</B>
        <Reveal as="h1" lines={lines} className="tb-display" start={1} />
        {lede && <B as="p" i={lines.length + 2} className="tb-lede">{lede}</B>}
        {children && <B i={lines.length + 3} className="tb-ctas">{children}</B>}
      </div>
      {meta && <B i={lines.length + 4} className="tb-hero-meta"><span>{meta[0]}</span><span>{meta[1]}</span></B>}
    </div>
  );
}

function Head({ eyebrow, lines, lede, className = "" }: { eyebrow: ReactNode; lines: ReactNode[]; lede?: ReactNode; className?: string }) {
  return (
    <div className={`tb-head-block ${className}`}>
      <B as="p" className="tb-eyebrow">{eyebrow}</B>
      <Reveal lines={lines} className="tb-h2" start={1} />
      {lede && <B as="p" i={lines.length + 1} className="tb-body">{lede}</B>}
    </div>
  );
}

function MapSlideBody() {
  const [on, setOn] = useState(REGIONS[0]!.slug);
  const r = region(on)!;
  return (
    <div className="tb-slide tb-pad tb-mapslide">
      <div className="tb-mapslide-text">
        <Head eyebrow="Six regions" lines={["One route", <em key="e">across a continent.</em>]} />
        <ol className="tb-region-list">
          {REGIONS.map((x, i) => (
            <li key={x.slug} data-b="" style={ix(i + 3)}>
              <a href={`${BASE}/destinations/${x.slug}`} onMouseEnter={() => setOn(x.slug)} onFocus={() => setOn(x.slug)} aria-current={on === x.slug ? "true" : undefined}>
                <small>{String(i + 1).padStart(2, "0")}</small><b>{x.name}</b><span>{x.country}</span>
              </a>
            </li>
          ))}
        </ol>
        <Swipe />
        <B i={10} as="p" className="tb-quiet tb-mapslide-line">{r.coords} · {r.tagline}</B>
      </div>
      <B i={2} className="tb-mapslide-map"><AfricaMap active={on} onPick={setOn} /></B>
    </div>
  );
}

function Accordion() {
  return (
    <div className="tb-slide tb-accordion">
      {REGIONS.map((r, i) => (
        <a key={r.slug} href={`${BASE}/destinations/${r.slug}`} className="tb-acc" data-b="" style={ix(i)}>
          <Photo id={r.hero} alt="" />
          <span className="tb-acc-copy">
            <small>{String(i + 1).padStart(2, "0")} · {r.country}</small>
            <b>{r.name}</b>
            <span>{r.tagline}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function PlanSlide({ place, title = ["Tell us how", <em key="e">you like to travel.</em>] }: { place?: string; title?: ReactNode[] }) {
  return (
    <div className="tb-slide tb-pad tb-plan-slide">
      <div className="tb-plan-side">
        <Head eyebrow="Plan your safari" lines={title}
          lede="Where, when and who. A specialist who has stayed at every camp we suggest replies with two or three ideas and honest prices." />
        <B i={5} className="tb-contact-mini">
          <a href={contact.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon className="tb-ico" /> WhatsApp</a>
          <a href={tel}>{contact.phoneDisplay}</a>
          <a href={mailto}>{contact.email}</a>
        </B>
        <B i={6}><Newsletter /></B>
      </div>
      <B i={3} className="tb-plan-main"><PlanForm {...(place ? { place } : {})} /></B>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <p className="tb-foot">
      <span>© {FULL_NAME}</span>
      <a href={`${BASE}/privacy`}>Privacy (POPIA)</a>
      <a href={`${BASE}/contact`}>Contact</a>
      <span>A TribeTravel website</span>
    </p>
  );
}

// ------------------------------------------------------------------------------------------------ home

export function LivingMapHome() {
  const [dep, setDep] = useState(DEPARTURES[1]!.slug);
  const d = DEPARTURES.find((x) => x.slug === dep)!;
  return (
    <SafariSite current={BASE}>
      {(paper) => (
        <>
          <Slide name="Welcome" tone="dark" className="tb-has-video">
            <Hero photo={PHOTO.elephantsDusk} alt="Two elephants on an open plain at dusk"
              video="/videos/tamboti-hero.mp4?v=3"
              eyebrow="Private & small-group safaris · Southern and East Africa"
              lines={["Where the wild", "still keeps", <em key="e">its own time.</em>]}
              lede="Six regions, twelve guides and twenty-eight years of knowing which camp, which month and which guide."
              meta={["19°17′S 22°54′E", "Okavango Delta, Botswana"]}>
              <a href={`${BASE}/book`} className="tb-btn tb-btn-light">Plan your safari</a>
              <a href={`${BASE}/destinations`} className="tb-btn-line">Explore the regions</a>
            </Hero>
          </Slide>

          <Slide name="The house" tone={paper}>
            <div className="tb-slide tb-pad tb-house">
              <div className="tb-house-text">
                <B as="p" className="tb-eyebrow">The house · since 1998</B>
                <Reveal className="tb-h2" start={1} lines={["We plan safaris the way", "a guide reads a track:", <em key="e">slowly, and from experience.</em>]} />
                <B as="p" i={5} className="tb-body">
                  {NAME} is a family-owned safari house in Johannesburg. We work with a small number of camps we know well, in six
                  regions we know better, and every itinerary is built by a specialist who has stayed there.
                </B>
                <div className="tb-stats">
                  <B i={6}><Counter to={340000} /><small>hectares in partner reserves</small></B>
                  <B i={7}><Counter to={12} /><small>guides, each with ten years or more</small></B>
                  <B i={8}><Counter to={28} /><small>partner camps across six regions</small></B>
                </div>
                <B i={9}><Tag>Example figures</Tag></B>
              </div>
              <B i={2} className="tb-house-photo">
                <figure className="tb-photo">
                  <video src="/videos/tamboti-lion.mp4" muted loop playsInline autoPlay preload="auto"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </figure>
              </B>
            </div>
          </Slide>

          <Slide name="Six regions" tone="dark" className="tb-olive"><MapSlideBody /></Slide>

          <Slide name="The regions" tone="dark"><Accordion /></Slide>

          <Slide name="Departures" tone={paper} id="seats">
            <div className="tb-slide tb-pad tb-depslide">
              <div className="tb-depslide-side">
                <Head eyebrow="Small-group departures" lines={["Six seats.", "One vehicle.", <em key="e">Your own guide.</em>]}
                  lede="Set dates with a named guide and never more than six guests to a vehicle. Choose your seats; we hold them while we confirm." />
                <B i={6}><SeatPlan d={d} /></B>
              </div>
              <div className="tb-depslide-main">
                <DepartureTable limit={5} current={dep} onPick={setDep} />
                <B i={9} className="tb-row-end"><Tag>Example departures</Tag><a href={`${BASE}/departures`} className="tb-arrow">All departures</a></B>
              </div>
            </div>
          </Slide>

          <Slide name="Live rates" tone={paper} className="tb-sand">
            <div className="tb-slide tb-pad tb-rateslide">
              <div className="tb-rateslide-head">
                <Head eyebrow={<><span className="tb-live" aria-hidden="true" /> Live from Beachcomber</>} lines={["Beach", <em key="e">after the bush.</em>]} />
                <B i={3} as="p" className="tb-body">Most safaris end with a few days at the sea. These are today's Mauritius rates, straight from Beachcomber's system: choose your dates and book.</B>
              </div>
              <RateCards limit={4} />
            </div>
          </Slide>

          <Slide name="Conservation" tone="dark">
            <div className="tb-slide tb-hero tb-hero-right">
              <Photo id={PHOTO.elephantForest} alt="An elephant among dark green trees" />
              <div className="tb-hero-copy">
                <B as="p" className="tb-eyebrow">Conservation</B>
                <Reveal className="tb-h2" start={1} lines={["Every night you stay", "pays for a ranger's", <em key="e">night on patrol.</em>]} />
                <div className="tb-stats tb-stats-light">
                  <B i={5}><Counter to={850} prefix="R" /><small>per guest night to partner trusts</small></B>
                  <B i={6}><Counter to={64} /><small>community scouts funded</small></B>
                  <B i={7}><Counter to={19} /><small>rhino moved to safer ground</small></B>
                </div>
                <B i={8} className="tb-row-end"><Tag>Example figures</Tag><a href={`${BASE}/about`} className="tb-arrow">How it works</a></B>
              </div>
            </div>
          </Slide>

          <Slide name="Concierge" tone={paper}>
            <div className="tb-slide tb-pad tb-split">
              <Head eyebrow="AI concierge · day and night" lines={["Ask the question", <em key="e">you'd ask a guide.</em>]}
                lede="When to see the migration, whether children can walk, what a fly-in safari costs. The concierge answers straight away, then hands your brief to a specialist who prices it." />
              <B i={3} className="tb-split-media"><Concierge /></B>
            </div>
          </Slide>

          <Slide name="In the loop" tone="dark" className="tb-char" id="loop">
            <div className="tb-slide tb-pad tb-loop">
              <div>
                <Head eyebrow="WhatsApp & email · lead reminders" lines={["Nothing", <em key="e">goes quiet.</em>]}
                  lede="Guests hear from you where they already are: the proposal, the seats held, the deposit, the documents. And when a lead goes quiet, TribeTravel taps the specialist on the shoulder." />
                <B i={4}><Tag>Example messages and reminders</Tag></B>
              </div>
              <B i={2} className="tb-loop-phone"><PhoneUpdates /></B>
              <div className="tb-loop-ops">
                <B as="p" i={3} className="tb-eyebrow">What the operator sees</B>
                <Reminders />
              </div>
            </div>
          </Slide>

          <Slide name="Plan your safari" tone={paper}><PlanSlide /></Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ regions

export function DestinationsPage() {
  return (
    <SafariSite current={`${BASE}/destinations`}>
      {(paper) => (
        <>
          <Slide name="Regions" tone="dark">
            <Hero photo={PHOTO.acaciaSunset} alt="A lone acacia on golden savanna at sunset" eyebrow="The regions"
              lines={["Six regions.", <em key="e">One standard</em>, <em key="f">of guiding.</em>]}
              lede="From the Okavango's channels to the red dunes of the Namib, and the white sand at the end of it all." />
          </Slide>
          <Slide name="The map" tone="dark" className="tb-olive"><MapSlideBody /></Slide>
          <Slide name="At a glance" tone="dark"><Accordion /></Slide>
          <Slide name="When to go" tone={paper}>
            <div className="tb-slide tb-pad tb-when">
              <Head eyebrow="When to go" lines={["Every month is", <em key="e">somebody's best month.</em>]}
                lede="The darker the mark, the better the month. Green season brings lower rates, newborns and dramatic skies." />
              <B i={3} className="tb-when-table">
                <table>
                  <thead><tr><th scope="col"><span className="sr-only">Region</span></th>{MONTHS.map((m, i) => <th key={i} scope="col">{m}</th>)}</tr></thead>
                  <tbody>
                    {REGIONS.map((r, ri) => (
                      <tr key={r.slug}>
                        <th scope="row"><a href={`${BASE}/destinations/${r.slug}`}>{r.name}</a></th>
                        {MONTHS.map((_, m) => (
                          <td key={m}><i className={r.best.includes(m + 1) ? "is-best" : ""} style={ix(ri * 3 + m)} aria-label={r.best.includes(m + 1) ? "best" : "good"} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </B>
            </div>
          </Slide>
          <Slide name="Plan" tone={paper}><PlanSlide title={["Not sure where?", <em key="e">Ask us.</em>]} /></Slide>
        </>
      )}
    </SafariSite>
  );
}

export function DestinationPage({ slug }: { slug: string }) {
  const r = region(slug);
  if (!r) return null;
  const deps = DEPARTURES.filter((d) => d.region === r.slug);
  const others = REGIONS.filter((x) => x.slug !== r.slug);
  const [x, y] = r.at;
  return (
    <SafariSite current={`${BASE}/destinations`}>
      {(paper) => (
        <>
          <Slide name={r.name} tone="dark">
            <Hero photo={r.hero} alt={r.name} eyebrow={<><a href={`${BASE}/destinations`}>Regions</a> · {r.country}</>}
              lines={[r.name.split(" ")[0], ...(r.name.split(" ").length > 1 ? [<em key="e">{r.name.split(" ").slice(1).join(" ")}</em>] : [])]}
              lede={r.tagline} meta={[r.coords, `${r.name}, ${r.country}`]}>
              <a href="#enquire" className="tb-btn tb-btn-light">Plan a safari here</a>
            </Hero>
          </Slide>
          <Slide name="The land" tone={paper}>
            <div className="tb-slide tb-pad tb-land">
              <div>
                <Head eyebrow="The land" lines={[r.tagline]} lede={r.intro} />
                <dl className="tb-facts">
                  <B i={4}><dt>Best time</dt><dd>{r.bestTime}</dd></B>
                  <B i={5}><dt>Getting there</dt><dd>{r.getThere}</dd></B>
                  <B i={6}><dt>Look out for</dt><dd>{r.wildlife.join(" · ")}</dd></B>
                </dl>
              </div>
              <B i={2} className="tb-land-map"><AfricaMap active={r.slug} path={["sabi-sand", r.slug]} view={`${x - 110} ${y - 100} 220 200`} label={`Map showing ${r.name} in ${r.country}`} /></B>
            </div>
          </Slide>
          <Slide name="Three days" tone="dark" className="tb-char">
            <div className="tb-slide tb-days">
              <div className="tb-days-photos">
                <B><Photo id={r.gallery[0]} alt="" /></B>
                <B i={1}><Photo id={r.gallery[1]} alt="" /></B>
              </div>
              <div className="tb-pad tb-days-text">
                <Head eyebrow="A sample of three days" lines={["How a day", <em key="e">unfolds here.</em>]} />
                <ol className="tb-steps">
                  {r.days.map(([t, text], i) => (
                    <li key={t} data-b="" style={ix(i + 4)}><small>Day {i + 1}</small><b>{t}</b><span>{text}</span></li>
                  ))}
                </ol>
                <Swipe />
                <B i={8} as="p" className="tb-quiet">Every safari is tailor-made: we change the days, the camps and the pace to suit you.</B>
              </div>
            </div>
          </Slide>
          <Slide name="Where we stay" tone={paper} className="tb-sand">
            <div className="tb-slide tb-pad tb-stay">
              <div>
                <Head eyebrow="Where we stay" lines={["Camps we know", <em key="e">by the first name.</em>]} />
                <ul className="tb-camps">
                  {r.camps.map(([name, line], i) => <li key={name} data-b="" style={ix(i + 3)}><b>{name}</b><span>{line}</span></li>)}
                </ul>
                <B i={6}><Tag>Example partner camps</Tag></B>
              </div>
              <div>
                <B as="p" i={2} className="tb-eyebrow">Small-group departures</B>
                {deps.length ? (
                  <DepartureTable only={r.slug} />
                ) : (
                  <B i={3} as="p" className="tb-serif-lg">We run {r.name} as a private safari: your dates, your guide, your vehicle.</B>
                )}
              </div>
            </div>
          </Slide>
          <Slide name="Enquire" tone={paper} id="enquire"><PlanSlide place={`${r.name}, ${r.country}`} title={["Plan your", <em key="e">{r.name} safari.</em>]} /></Slide>
          <Slide name="Further" tone="dark">
            <div className="tb-slide tb-further">
              {others.map((o, i) => (
                <a key={o.slug} href={`${BASE}/destinations/${o.slug}`} className="tb-acc" data-b="" style={ix(i)}>
                  <Photo id={o.hero} alt="" />
                  <span className="tb-acc-copy"><small>Next · {o.country}</small><b>{o.name}</b><span>{o.tagline}</span></span>
                </a>
              ))}
            </div>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ departures

export function DeparturesPage() {
  const [dep, setDep] = useState(DEPARTURES[0]!.slug);
  const d = DEPARTURES.find((x) => x.slug === dep)!;
  return (
    <SafariSite current={`${BASE}/departures`}>
      {(paper) => (
        <>
          <Slide name="Departures" tone="dark">
            <Hero photo={PHOTO.cruiserSunset} alt="A safari vehicle in long grass under acacias at sunset" eyebrow="Small-group departures"
              lines={["Six seats.", "One vehicle.", <em key="e">Your own guide.</em>]}
              lede="Fixed dates, a named guide and a small group of like-minded travellers, at a price a private safari can't match.">
              <a href="#dates" className="tb-btn tb-btn-light">See the dates</a>
            </Hero>
          </Slide>
          <Slide name="2027 dates" tone={paper} id="dates">
            <div className="tb-slide tb-pad tb-depslide">
              <div className="tb-depslide-side">
                <Head eyebrow="2027 departures" lines={["When it's full,", <em key="e">it's full.</em>]} lede="Hover a departure to see its seat plan. Every seat is a window seat." />
                <B i={4}><SeatPlan d={d} /></B>
              </div>
              <div className="tb-depslide-main">
                <DepartureTable current={dep} onPick={setDep} />
                <B i={9} className="tb-row-end"><Tag>Example departures</Tag><a href={`${BASE}/book`} className="tb-arrow">Reserve seats</a></B>
              </div>
            </div>
          </Slide>
          <Slide name="How it works" tone="dark" className="tb-olive">
            <div className="tb-slide tb-pad tb-how">
              <Head eyebrow="How the seats work" lines={["A window seat,", <em key="e">every time.</em>]} />
              <ol className="tb-steps tb-steps-row">
                {[
                  ["Six to a vehicle", "Game-drive vehicles carry six guests on three raised benches, two to a bench. No middle seats."],
                  ["Twelve to a plane", "Fly-in departures use a 12-seat Cessna Caravan. Soft bags, 20 kg each."],
                  ["Held for 48 hours", "Choose seats online and they are held while your specialist confirms and sends the invoice."],
                  ["Reminders on WhatsApp", "Deposit dates, documents and packing lists arrive on your phone, on time."],
                ].map(([t, x], i) => <li key={t} data-b="" style={ix(i + 3)}><small>{String(i + 1).padStart(2, "0")}</small><b>{t}</b><span>{x}</span></li>)}
              </ol>
            </div>
          </Slide>
          <Slide name="Private" tone="dark">
            <Hero photo={PHOTO.buffaloSunset} alt="A buffalo herd under acacias at a red sunset" eyebrow="Prefer it private?"
              lines={["Your dates.", <em key="e">Your vehicle.</em>]} lede="Families, honeymoons and groups of friends: we build it around you.">
              <a href={`${BASE}/book#tailor`} className="tb-btn tb-btn-light">Plan a private safari</a>
              <button type="button" className="tb-btn-line" onClick={openConcierge}>Ask the concierge</button>
            </Hero>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ plan your safari

export function BookPage() {
  return (
    <SafariSite current={`${BASE}/book`}>
      {(paper) => (
        <>
          <Slide name="Reserve seats" tone={paper}>
            <div className="tb-slide tb-pad tb-bookslide">
              <Head eyebrow="Plan your safari" lines={["Reserve seats on", <em key="e">a small-group departure.</em>]} />
              <B i={3}><SeatBooking /></B>
            </div>
          </Slide>
          <Slide name="Tailor-made" tone={paper} id="tailor"><PlanSlide title={["Or have it", <em key="e">made to measure.</em>]} /></Slide>
          <Slide name="Book a call" tone="dark" className="tb-olive">
            <div className="tb-slide tb-pad tb-split">
              <Head eyebrow="Talk it through" lines={["Twenty minutes", <em key="e">with a specialist.</em>]}
                lede="Choose a time and one of our specialists phones you. Each time has a few places; when it fills, it's gone." />
              <B i={3} className="tb-split-media"><BookCall /></B>
            </div>
          </Slide>
          <Slide name="What happens next" tone="dark" className="tb-char">
            <div className="tb-slide tb-pad tb-loop">
              <div>
                <Head eyebrow="What happens next" lines={["From hello", <em key="e">to the airstrip.</em>]} />
                <ol className="tb-steps">
                  {[["Within a day", "Two or three ideas, with honest prices."], ["Within a week", "A day-by-day proposal you can change."], ["Deposit", "Seats and camps confirmed in writing."], ["Before you fly", "Documents, packing list and a call."]]
                    .map(([t, x], i) => <li key={t} data-b="" style={ix(i + 3)}><small>{String(i + 1).padStart(2, "0")}</small><b>{t}</b><span>{x}</span></li>)}
                </ol>
                <Swipe />
              </div>
              <B i={2} className="tb-loop-phone"><PhoneUpdates /></B>
              <B i={8} className="tb-loop-ops"><Tag>Example messages</Tag><p className="tb-quiet">Sent automatically by TribeTravel, in {FULL_NAME}'s name.</p></B>
            </div>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ specials

export function SpecialsPage() {
  const offers: [string, string, string, string][] = [
    ["Green season, Sabi Sand", "Stay four nights, pay for three", "November to March", PHOTO.rhinoCalf],
    ["Lechwe Plains, Okavango", "Children under twelve stay free in a family tent", "January to March", PHOTO.zebra],
    ["Dune Star Camp, Namib", "A night's sleep-out in the dunes on us", "April and May", PHOTO.desertDusk],
  ];
  return (
    <SafariSite current={`${BASE}/specials`}>
      {(paper) => (
        <>
          <Slide name="Specials" tone="dark">
            <Hero photo={PHOTO.beach} alt="Palm trees over a white beach and turquoise water" eyebrow="Specials"
              lines={["Beach", <em key="e">after the bush.</em>]} lede="Today's rates from the Indian Ocean, live, and this season's offers at our partner camps." />
          </Slide>
          <Slide name="Live rates" tone={paper} className="tb-sand">
            <div className="tb-slide tb-pad tb-rateslide">
              <div className="tb-rateslide-head">
                <Head eyebrow={<><span className="tb-live" aria-hidden="true" /> Live from Beachcomber</>} lines={["Today's rates,", <em key="e">today's prices.</em>]} />
                <B i={3} as="p" className="tb-body">Straight from Beachcomber's system through TribeTravel. Choose a resort to check your dates and book online.</B>
              </div>
              <RateCards limit={4} />
            </div>
          </Slide>
          <Slide name="This season" tone={paper}>
            <div className="tb-slide tb-pad tb-offers">
              <Head eyebrow="This season at our camps" lines={["Quiet months,", <em key="e">generous offers.</em>]} />
              <div className="tb-offer-row">
                {offers.map(([where, what, when, p], i) => (
                  <article key={where} className="tb-offer" data-b="" style={ix(i + 3)}>
                    <Photo id={p} alt="" shade={false} />
                    <small>{where}</small><b>{what}</b><span>{when}</span>
                  </article>
                ))}
              </div>
              <Swipe />
              <B i={7} className="tb-row-end"><Tag>Example offers</Tag><a href={`${BASE}/book#tailor`} className="tb-arrow">Ask about an offer</a></B>
            </div>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ guest stories

export function ReviewsPage() {
  const [at, setAt] = useState(0);
  const s = STORIES[at]!;
  const r = region(s.region);
  return (
    <SafariSite current={`${BASE}/reviews`}>
      {(paper) => (
        <>
          <Slide name="Guest stories" tone="dark">
            <Hero photo={PHOTO.lionesses} alt="Two lionesses lying in green grass" eyebrow="Guest stories"
              lines={["In their", <em key="e">own words.</em>]} lede="What our guests told us when they came home." />
          </Slide>
          <Slide name="Stories" tone={paper}>
            <div className="tb-slide tb-story">
              <div className="tb-story-photo" key={s.photo}><Photo id={s.photo} alt="" /></div>
              <div className="tb-pad tb-story-text">
                <B as="p" className="tb-eyebrow">{r?.name}, {r?.country} · {s.trip}</B>
                <blockquote key={at} className="tb-quote">“{s.text}”</blockquote>
                <B i={3} as="p" className="tb-body">{s.who} · {s.when}</B>
                <B i={4} className="tb-story-nav">
                  <button type="button" onClick={() => setAt((at + STORIES.length - 1) % STORIES.length)} aria-label="Previous story">←</button>
                  <span>{String(at + 1).padStart(2, "0")} / {String(STORIES.length).padStart(2, "0")}</span>
                  <button type="button" onClick={() => setAt((at + 1) % STORIES.length)} aria-label="Next story">→</button>
                  <Tag>Example stories</Tag>
                </B>
              </div>
            </div>
          </Slide>
          <Slide name="Your turn" tone={paper}><PlanSlide title={["Your story", <em key="e">starts here.</em>]} /></Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ conservation & guiding

export function AboutPage() {
  return (
    <SafariSite current={`${BASE}/about`}>
      {(paper) => (
        <>
          <Slide name="Conservation" tone="dark">
            <Hero photo={PHOTO.elephantForest} alt="An elephant among dark green trees" eyebrow="Conservation & guiding"
              lines={["The land", <em key="e">comes first.</em>]}
              lede="We send guests only to camps that put money, people and time back into the wild places they depend on." />
          </Slide>
          <Slide name="Our story" tone={paper}>
            <div className="tb-slide tb-pad tb-house">
              <div className="tb-house-text">
                <B as="p" className="tb-eyebrow">Our story</B>
                <Reveal className="tb-h2" start={1} lines={["A guide's company,", <em key="e">still.</em>]} />
                <B as="p" i={3} className="tb-body">
                  {NAME} started in 1998 with one guide, one Land Cruiser and a handful of guests who kept coming back. Today we are twelve
                  guides and six specialists, still owned by the family that started it, and still in the field every month.
                </B>
                <div className="tb-stats">
                  <B i={4}><Counter to={28} format={false} /><small>years of guiding</small></B>
                  <B i={5}><Counter to={6} /><small>regions, eight countries' borders crossed</small></B>
                  <B i={6}><Counter to={4100} /><small>guests a year</small></B>
                </div>
                <B i={7}><Tag>Example figures</Tag></B>
              </div>
              <B i={2} className="tb-house-photo"><Photo id={PHOTO.roller} alt="A lilac-breasted roller on a branch" shade={false} /></B>
            </div>
          </Slide>
          <Slide name="The guides" tone="dark" className="tb-char">
            <div className="tb-slide tb-pad tb-guides">
              <Head eyebrow="The guides" lines={["The people", <em key="e">behind the binoculars.</em>]} />
              <ul>
                {GUIDES.map(([name, role, line], i) => (
                  <li key={name} data-b="" style={ix(i + 3)}>
                    <span className="tb-mono" aria-hidden="true">{name.split(" ").map((w) => w[0]).join("")}</span>
                    <b>{name}</b><small>{role}</small><span>{line}</span>
                  </li>
                ))}
              </ul>
              <Swipe />
              <B i={8}><Tag>Example team</Tag></B>
            </div>
          </Slide>
          <Slide name="Commitments" tone={paper} className="tb-sand">
            <div className="tb-slide tb-pad tb-commit">
              <B className="tb-commit-photo"><Photo id={PHOTO.rhinoCalf} alt="A rhino and her calf in dry grassland" shade={false} /></B>
              <div>
                <Head eyebrow="Our commitments" lines={["What your safari", <em key="e">pays for.</em>]} />
                <ol className="tb-steps">
                  {[
                    ["Rangers and scouts", "A fixed levy on every guest night goes to anti-poaching units in each partner reserve."],
                    ["Local hands", "We choose camps where most of the team come from the communities around them."],
                    ["Light footprint", "Solar camps, no single-use plastic, and fewer vehicles at every sighting."],
                  ].map(([t, x], i) => <li key={t} data-b="" style={ix(i + 3)}><small>{String(i + 1).padStart(2, "0")}</small><b>{t}</b><span>{x}</span></li>)}
                </ol>
              </div>
            </div>
          </Slide>
          <Slide name="Standards" tone={paper}>
            <div className="tb-slide tb-pad tb-split">
              <Head eyebrow="Standards" lines={["Accredited,", <em key="e">protected, reachable.</em>]} />
              <dl className="tb-facts tb-facts-wide">
                <B i={3}><dt>Accredited</dt><dd>The operator's SATSA and ASATA numbers go here.</dd></B>
                <B i={4}><dt>Protected</dt><dd>Payments go into a registered trust account until you travel.</dd></B>
                <B i={5}><dt>Reachable</dt><dd>A real person on WhatsApp, day and night, while you are away.</dd></B>
                <B i={6}><dt>Insured</dt><dd>Emergency evacuation cover on every safari we sell.</dd></B>
              </dl>
              <Footer />
            </div>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ contact

export function ContactPage() {
  return (
    <SafariSite current={`${BASE}/contact`}>
      {(paper) => (
        <>
          <Slide name="Contact" tone={paper}>
            <div className="tb-slide tb-contact">
              <div className="tb-pad tb-contact-text">
                <B as="p" className="tb-eyebrow">Contact</B>
                <Reveal as="h1" className="tb-display tb-display-ink" start={1} lines={["Talk to", <em key="e">a specialist.</em>]} />
                <ul className="tb-contact-list">
                  <li data-b="" style={ix(4)}><small>WhatsApp</small><a href={contact.whatsapp} target="_blank" rel="noreferrer">Message us</a><span>Fastest for quick questions</span></li>
                  <li data-b="" style={ix(5)}><small>Telephone</small><a href={tel}>{contact.phoneDisplay}</a><span>Mon–Fri 08:00–17:30 · Sat 09:00–12:00</span></li>
                  <li data-b="" style={ix(6)}><small>Email</small><a href={mailto}>{contact.email}</a><span>For longer briefs and documents</span></li>
                  <li data-b="" style={ix(7)}><small>Concierge</small><button type="button" onClick={openConcierge}>Ask now</button><span>AI assistant, any hour</span></li>
                </ul>
              </div>
              <B i={1} className="tb-contact-photo"><Photo id={PHOTO.campsBay} alt="Camps Bay and the Twelve Apostles above a turquoise sea" shade={false} /></B>
            </div>
          </Slide>
          <Slide name="Write to us" tone={paper} id="plan"><PlanSlide title={["Write to us.", <em key="e">We reply the same day.</em>]} /></Slide>
          <Slide name="Book a call" tone="dark" className="tb-olive">
            <div className="tb-slide tb-pad tb-split">
              <Head eyebrow="Book a call" lines={["Or let us", <em key="e">phone you.</em>]} lede="Choose a time that suits you. Each time has a few places; when it fills, it's gone." />
              <B i={3} className="tb-split-media"><BookCall /></B>
            </div>
          </Slide>
        </>
      )}
    </SafariSite>
  );
}

// ------------------------------------------------------------------------------------------------ privacy

export function PrivacyPage() {
  const sections: [string, string][] = [
    ["Who we are", `${FULL_NAME} is the responsible party for personal information collected on this website. Contact our information officer at ${contact.email}.`],
    ["What we collect", "Your name, email, phone number and travel details when you send an enquiry, reserve seats, book a call, talk to the concierge or subscribe. We also collect anonymous visit statistics."],
    ["Why", "To plan, quote and book your safari, hold the seats you asked for, send the WhatsApp and email updates about your booking and, if you subscribed, our newsletter. Each form asks for your consent."],
    ["The AI concierge", "The concierge is an AI assistant. It says so, it never confirms a price, and it asks before saving your details. A specialist reads every brief it passes on."],
    ["Who we share it with", "Only the camps, airlines and suppliers needed for your safari, and our systems provider (TribeTravel). We never sell your details."],
    ["This website", "The look you choose (Bone, Dusk or Kalahari) is remembered in your own browser and is not sent to us."],
    ["Your rights", "You may ask to see, correct or delete your information, or unsubscribe at any time, and you may complain to the Information Regulator."],
  ];
  return (
    <SafariSite current={`${BASE}/privacy`}>
      {(paper) => (
        <Slide name="Privacy" tone={paper}>
          <div className="tb-slide tb-pad tb-privacy">
            <div>
              <B as="p" className="tb-eyebrow">Privacy · POPIA</B>
              <Reveal className="tb-h2" start={1} lines={["Your privacy."]} />
              <B as="p" i={2} className="tb-quiet">Template wording for this sample site. Each operator's notice is checked against its own processes before going live.</B>
            </div>
            <dl className="tb-facts tb-facts-wide">
              {sections.map(([t, x], i) => <B key={t} i={i + 3}><dt>{t}</dt><dd>{x}</dd></B>)}
            </dl>
            <Swipe />
            <Footer />
          </div>
        </Slide>
      )}
    </SafariSite>
  );
}

export type { Tone };
