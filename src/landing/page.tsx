// The landing page of webdev.aifundi.io (the demo site's home page, routes/index.tsx): AiFundi's web design and
// development studio, for corporates, SMEs and travel agencies. A slide deck like aifundi.io (src/site-kit/deck.tsx),
// in AiFundi's own palette and font (landing.css). Prices come from the price book (src/pricing/data.ts), so this page
// and /packages always agree; the sample sites' pictures are public/images/landing/designs/<path>.jpg.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DESIGNS } from "@/lib/designs";
import { AI_TOKENS, CARE_PLANS, PACKAGES, rand } from "@/pricing/data";

export { LANDING_FONTS } from "@/landing/header";
import { AifundiHeader, AifundiLogo, BROWSE, START } from "@/landing/header";

const shot = (path: string) => `/images/landing/designs/${path.split("/").pop()}.jpg`;
const care = CARE_PLANS[0]!.monthly;

/** A heading whose lines rise out of their own slots when the slide arrives. */
export function Mask({ lines, as: Tag = "h2", className = "", id }: { lines: string[]; as?: "h1" | "h2"; className?: string; id?: string }) {
  return (
    <Tag className={`wd-mask ${className}`} id={id}>
      {lines.map((l, i) => (
        <span key={i} style={{ ["--l" as string]: i } as CSSProperties}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** A number that counts to its value when its slide arrives, and glides when the value changes. */
export function Num({ value, format = rand }: { value: number; format?: (n: number) => string }) {
  const { active } = useSlide();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (!active) {
      from.current = Math.round(value * 0.6);
      return;
    }
    if (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(value);
    const a = from.current;
    const t0 = performance.now();
    let f = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(a + (value - a) * e);
      if (k < 1) f = requestAnimationFrame(tick);
      else from.current = value;
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [value, active]);
  return <>{format(Math.round(shown / 10) * 10)}</>;
}

/* ------------------------------------------------------------------ 1. Hero */

const PICKS = [
  { label: "A corporate site with presence", path: "/designs/vector" },
  { label: "A travel agency that books online", path: "/designs/atlas" },
  { label: "A premium brand, told quietly", path: "/designs/nocturne" },
  { label: "A platform with client logins", path: "/designs/enterprise" },
  { label: "A bolder brand for a younger crowd", path: "/designs/offscript" },
];

function Hero() {
  const { active } = useSlide();
  const [pick, setPick] = useState(0);
  const [held, setHeld] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || held) return;
    const t = setInterval(() => setPick((p) => (p + 1) % PICKS.length), 4200);
    return () => clearInterval(t);
  }, [active, held]);

  const move = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <div className="wd-s wd-mist wd-hero" onPointerMove={move}>
      <div className="wd-hero-copy">
        <B as="p" i={0} className="wd-kick">AiFundi Web Studio <span aria-hidden="true">·</span> South Africa</B>
        <Mask as="h1" className="wd-h1" lines={["Websites built", "to win the work."]} />
        <B as="p" i={3} className="wd-lead">
          Web design and development for ambitious South African businesses: corporates, SMEs and travel agencies.
          <span className="wd-more"> We design it, build it, host it and keep it sharp, with an AI concierge on every page
          that answers enquiries at any hour.</span>
        </B>
        <B i={4} className="wd-actions">
          <a className="wd-btn" href="#work">See the work <ArrowRight aria-hidden="true" /></a>
          <a className="wd-btn line" href={START}>Start a project</a>
        </B>
      </div>

      <div className="wd-hero-stage" aria-hidden="true">
        <div className="wd-shadow" />
        <div className="wd-stack" ref={stage}>
          <div className="wd-stack-sway">
            <div className="wd-plinth" />
            {PICKS.map((p, i) => (
              <div key={p.path} className={`wd-slab ${i === pick ? "is-top" : ""}`} style={{ ["--z" as string]: i * 56, ["--n" as string]: i } as CSSProperties}>
                <div className="wd-slab-face">
                  <img src={shot(p.path)} alt={`Sample website: ${p.label.toLowerCase()}`} width={1280} height={800} loading={i < 2 ? "eager" : "lazy"} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <B i={5} className="wd-hero-foot">
        <span id="wd-picks-label">What are you building?</span>
        <div className={`wd-picks ${held ? "is-held" : ""}`} role="group" aria-labelledby="wd-picks-label">
          {PICKS.map((p, i) => (
            <button key={p.path} type="button" aria-pressed={i === pick} onClick={() => (setPick(i), setHeld(true))}>
              {p.label}
            </button>
          ))}
        </div>
      </B>
    </div>
  );
}

/* ------------------------------------------------------------------ 2. What we build */

const SERVICES = [
  { name: "Corporate websites", what: "Group sites, services, investor pages and careers, built to hold their own in a boardroom.", img: "/designs/vector", href: "/designs/vector" },
  { name: "Travel agency platforms", what: "Live supplier rates, quotes and bookings, wired straight into TribeTravel.", img: "/designs/atlas", href: "/designs/atlas" },
  { name: "E-commerce", what: "A catalogue and checkout with card, EFT and QR payments through Paystack, and orders that land with your team.", img: "/designs/maison", href: "/packages" },
  { name: "Web apps and portals", what: "Client logins, dashboards and booking tools that retire the spreadsheet.", img: "/designs/enterprise", href: "/designs/enterprise" },
];

function Services() {
  return (
    <div className="wd-s wd-white wd-svc">
      <div className="wd-svc-head">
        <div>
          <B as="p" i={0} className="wd-kick"><b>(01)</b> Services</B>
          <Mask className="wd-h2" lines={["What we build."]} />
        </div>
        <B i={2}><a className="wd-link" href="/packages">Compare the packages <ArrowRight aria-hidden="true" /></a></B>
      </div>
      <ul className="wd-svc-list">
        {SERVICES.map((s, i) => (
          <B as="li" i={i + 2} key={s.name}>
            <a className="wd-svc-row" href={s.href} {...(s.href.startsWith("/designs") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="wd-svc-n">0{i + 1}</span>
              <span className="wd-svc-name">{s.name}</span>
              <span className="wd-svc-what">{s.what}</span>
              <ArrowRight aria-hidden="true" />
            </a>
            <span className="wd-svc-peek" aria-hidden="true"><img src={shot(s.img)} alt={`${s.name}: a sample site`} loading="lazy" /></span>
          </B>
        ))}
      </ul>
      <B i={7} className="wd-svc-foot">
        <span>AI concierge on every page</span>
        <span>Leads into your CRM or TribeTravel inbox</span>
        <span>Hosted, backed up and looked after</span>
      </B>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. Selected work */

function Work() {
  const { active } = useSlide();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!active || held) return;
    const t = setInterval(() => setAt((a) => (a + 1) % DESIGNS.length), 3600);
    return () => clearInterval(t);
  }, [active, held]);
  const d = DESIGNS[at]!;
  return (
    <div className="wd-s wd-dark wd-work">
      <div className="wd-work-side">
        <B as="p" i={0} className="wd-kick"><b>(02)</b> Selected work</B>
        <Mask className="wd-h2" lines={["Thirteen live sites.", "Which one is you?"]} />
        <B as="p" i={2} className="wd-small wd-muted">
          Listed by the kind of business each one suits. Every site is complete and working, built for a made-up company.
          Click through them the way your customers would.
        </B>
        <B i={3} className="wd-work-list">
          {DESIGNS.map((x, i) => (
            <button key={x.path} type="button" aria-pressed={i === at} onClick={() => (setAt(i), setHeld(true))} onMouseEnter={() => (setAt(i), setHeld(true))}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{x.suits}<small>{x.name}</small></span>
            </button>
          ))}
        </B>
      </div>
      <B i={2} className="wd-work-stage">
        <div className="wd-frame">
          <div className="wd-frame-bar" aria-hidden="true"><i /><i /><i /><span>webdev.aifundi.io{d.path}</span></div>
          <a className="wd-frame-view" href={d.path} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${d.name} sample site`}>
            {DESIGNS.map((x, i) => (
              <img key={x.path} src={shot(x.path)} alt={`The ${x.name} sample site, for a ${x.suits.toLowerCase()} business`} width={1280} height={800} loading="lazy" className={i === at ? "is-on" : ""} />
            ))}
          </a>
        </div>
        <div className="wd-work-cap">
          <div>
            <h3>{d.suits}</h3>
            <p>{d.name} · {d.blurb.replace(/^[^:]+\):\s*/, "")}</p>
          </div>
          <div className="wd-actions">
            <a className="wd-btn" href={d.path} target="_blank" rel="noopener noreferrer">Open the sample <ArrowUpRight aria-hidden="true" /></a>
            <a className="wd-btn line" href={BROWSE}>Every design</a>
          </div>
        </div>
      </B>
    </div>
  );
}

/* ------------------------------------------------------------------ 4. Process */

const STEPS = [
  { t: "Discover", p: "We sit with your team, look at the numbers and agree what the site has to achieve.", give: "A one-page brief and a fixed quote" },
  { t: "Design", p: "Full design concepts built on your own words and pictures. You choose; we refine.", give: "Design looks to choose from" },
  { t: "Build", p: "Hand-built, prerendered pages and a concierge that knows your business, on a staging site you can click through.", give: "A staging site you sign off" },
  { t: "Run", p: "We host it, back it up, watch it and keep improving it, month after month.", give: `Care plan from ${rand(care)} a month` },
];

function Process() {
  return (
    <div className="wd-s wd-mist wd-proc">
      <div>
        <B as="p" i={0} className="wd-kick"><b>(03)</b> How we work</B>
        <Mask className="wd-h2" lines={["Discover. Design.", "Build. Run."]} />
      </div>
      <ol className="wd-steps">
        {STEPS.map((s, i) => (
          <B as="li" i={i + 2} key={s.t}>
            <span className="wd-step-n">0{i + 1}</span>
            <h3>{s.t}</h3>
            <p>{s.p}</p>
            <p className="wd-give"><b>You get</b>{s.give}</p>
          </B>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. AI Concierge */

const CHAT: { who: "you" | "bot"; text: string }[] = [
  { who: "you", text: "Do you handle office fit-outs in Gqeberha? About 600 square metres." },
  { who: "bot", text: "We do. Is the space empty now, and when would you like work to start?" },
  { who: "you", text: "Empty from March. We'd like to move in by June." },
  { who: "bot", text: "That works. I've passed this to Thandi, who runs our commercial projects. She'll call you tomorrow morning. Which number suits you?" },
];

function ChatDemo() {
  const { active } = useSlide();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active) return setStep(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setStep(CHAT.length * 2 + 1);
    const ts: ReturnType<typeof setTimeout>[] = [];
    let t = 700;
    for (let s = 1; s <= CHAT.length * 2 + 1; s++) {
      ts.push(setTimeout(() => setStep(s), t));
      t += s % 2 ? 1100 : 1500;
    }
    return () => ts.forEach(clearTimeout);
  }, [active]);
  // step 2k+1: typing (for the concierge) before message k shows at 2k+2; the last step shows the lead card.
  return (
    <div className="wd-chat" aria-label="An example conversation with an AI concierge">
      <div className="wd-chat-head"><span>Concierge · online</span><span>yourcompany.co.za</span></div>
      {CHAT.map((m, k) => {
        const typing = m.who === "bot" && step === 2 * k + 1;
        return typing ? (
          <div key={k} className="wd-typing is-in" aria-hidden="true"><i /><i /><i /></div>
        ) : (
          <p key={k} className={`wd-msg ${m.who} ${step >= 2 * k + 2 || (m.who === "you" && step >= 2 * k + 1) ? "is-in" : ""}`}>{m.text}</p>
        );
      })}
      <div className={`wd-lead-card ${step >= CHAT.length * 2 + 1 ? "is-in" : ""}`}>
        <b>New lead · Office fit-out, 600 m²</b>
        <em>Sent to CRM</em>
        <dl>
          <div><dt>Where</dt><dd>Gqeberha</dd></div>
          <div><dt>Start</dt><dd>March</dd></div>
          <div><dt>Owner</dt><dd>Thandi</dd></div>
          <div><dt>Next</dt><dd>Call tomorrow</dd></div>
        </dl>
      </div>
      <span className="wd-example">Example conversation</span>
    </div>
  );
}

function Concierge() {
  return (
    <div className="wd-s wd-petrol wd-ai">
      <div className="wd-ai-copy">
        <B as="p" i={0} className="wd-kick"><b>(04)</b> AI Concierge</B>
        <Mask className="wd-h2" lines={["Every enquiry answered.", "Even at 2am."]} />
        <B as="p" i={3} className="wd-lead">
          A concierge sits on every page we build.<span className="wd-more"> It answers from your own content, asks
          the questions your best salesperson would, and puts a qualified lead in your CRM or TribeTravel inbox.</span> {AI_TOKENS.included / 1_000_000} million
          tokens a month, about {AI_TOKENS.chats} conversations, for {rand(AI_TOKENS.monthly)}.
        </B>
        <B i={4}><ul className="wd-ticks">
          <li>Answers from your pages and price lists</li>
          <li>Hands over to a person when it should</li>
          <li>HubSpot, Zoho, Salesforce or Tribe</li>
          <li>A monthly cap you set. No surprise bills.</li>
        </ul></B>
      </div>
      <B i={2}><ChatDemo /></B>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. Technology */

const SPECS = [
  { t: "Prerendered pages", p: "Every page is built to plain HTML ahead of time, so it opens fast and search engines read all of it." },
  { t: "Core Web Vitals", p: "Images sized for each screen, lean fonts, nothing that jumps while you read." },
  { t: "SEO from day one", p: "Titles, structured data, a sitemap and Search Console in place before launch." },
  { t: "POPIA consent", p: "A consent banner that works, a privacy page, and forms that ask before they keep anything." },
  { t: "Hosting and backups", p: "Hosting, SSL, daily backups, security updates and uptime watch on every care plan." },
  { t: "Analytics", p: "Google Analytics 4 and Meta Pixel installed, plus a dashboard of visits, enquiries and chats." },
];

function Technology() {
  return (
    <div className="wd-s wd-white wd-tech">
      <div className="wd-tech-copy">
        <B as="p" i={0} className="wd-kick"><b>(05)</b> Technology</B>
        <Mask className="wd-h2" lines={["Fast, findable", "and POPIA-ready."]} />
        <B as="p" i={3} className="wd-lead">A beautiful site that loads slowly loses the client before they see it. We build for speed first, then make it beautiful.</B>
        <B i={4} className="wd-gauge">
          <svg viewBox="0 0 120 120" aria-hidden="true" style={{ ["--g" as string]: 0.9 } as CSSProperties}>
            <circle className="track" cx="60" cy="60" r="54" />
            <circle className="arc" cx="60" cy="60" r="54" />
          </svg>
          <div className="wd-gauge-n">
            <strong><Num value={90} format={(n) => `${n}+`} /></strong>
            <span className="wd-small wd-muted">Our Lighthouse performance target for every launch</span>
          </div>
        </B>
      </div>
      <ul className="wd-specs">
        {SPECS.map((s, i) => (
          <B as="li" i={i + 2} key={s.t}>
            <span>0{i + 1}</span>
            <h3>{s.t}</h3>
            <p>{s.p}</p>
          </B>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ 7. Packages */

const pagesOf = (n: number) => (n === 0 ? "Your current site" : n >= 15 ? `${n}+ pages` : `Up to ${n} pages`);

function Packages() {
  const [tribe, setTribe] = useState(false);
  return (
    <div className="wd-s wd-mist wd-pk">
      <div className="wd-pk-head">
        <div>
          <B as="p" i={0} className="wd-kick"><b>(06)</b> Packages</B>
          <Mask className="wd-h2" lines={["Clear prices, agreed up front."]} />
        </div>
        <B i={2}>
          <div className="wd-switch" role="radiogroup" aria-label="Show prices for">
            <button type="button" role="radio" aria-checked={!tribe} onClick={() => setTribe(false)}>Businesses</button>
            <button type="button" role="radio" aria-checked={tribe} onClick={() => setTribe(true)}>TribeTravel agencies</button>
          </div>
        </B>
      </div>
      <B i={3}>
        <table className="wd-pk-table">
          <caption className="sr-only">Website packages and once-off prices</caption>
          <thead>
            <tr><th scope="col">Package</th><th scope="col">What it is</th><th scope="col">Size</th><th scope="col">Once-off</th><th><span className="sr-only">Link</span></th></tr>
          </thead>
          <tbody>
            {PACKAGES.map((p) => (
              <tr key={p.id}>
                <td className="wd-pk-name">{p.name}{p.popular ? <small>Most chosen</small> : null}</td>
                <td className="wd-pk-tag">{p.tagline}</td>
                <td className="wd-pk-pages">{pagesOf(p.pages)}</td>
                <td className="wd-pk-price">{p.from ? <span className="from">from</span> : null}<Num value={tribe ? p.tribe : p.other} /></td>
                <td className="wd-pk-go"><a className="wd-link" href="/packages">Price it <ArrowRight aria-hidden="true" /></a></td>
              </tr>
            ))}
            <tr className="wd-pk-custom">
              <td className="wd-pk-name">Corporate and custom</td>
              <td className="wd-pk-tag">Design systems, integrations, portals and web apps, scoped with you.</td>
              <td className="wd-pk-pages">Any size</td>
              <td className="wd-pk-price">Custom<small>quoted</small></td>
              <td className="wd-pk-go"><a className="wd-link" href={START}>Talk to us <ArrowRight aria-hidden="true" /></a></td>
            </tr>
          </tbody>
        </table>
      </B>
      <B i={4} className="wd-pk-foot">
        <p className="wd-muted">
          <span>Once-off, in rand</span><span>50% to start, 50% at go-live</span><span>Care plan from {rand(care)}/month</span><span>AI Concierge {rand(AI_TOKENS.monthly)}/month</span>
        </p>
        <p className="wd-muted">{tribe ? "Agencies on a paid TribeTravel plan pay less: Tribe runs much of the machinery behind the site." : "On TribeTravel? Switch above to see agency prices."}</p>
      </B>
    </div>
  );
}

/* ------------------------------------------------------------------ 8. Working together */

const QS: { q: string; a: ReactNode }[] = [
  { q: "How long does a build take?", a: "It depends on the package and how quickly content comes together. You get a go-live date with your quote, and we plan the work back from it." },
  { q: "Do we need to be on TribeTravel?", a: "No. TribeTravel agencies pay less because Tribe runs the CRM, quotes and supplier feeds behind the site. Any other business pays the standard price, and enquiries go to your inbox, or to HubSpot, Zoho or Salesforce with CRM sync." },
  { q: "What does it cost each month?", a: <>A care plan from {rand(care)} a month (hosting, SSL, backups, security updates), the AI Concierge at {rand(AI_TOKENS.monthly)} a month, and business email at R40 per mailbox if you want it.</> },
  { q: "Can you keep our current website?", a: "Yes. Move to Tribe keeps your site's look and adds the AI Concierge, enquiries into Tribe and live supplier pricing. Or we rebuild it properly." },
  { q: "Who owns the domain and the content?", a: "You do. The domain stays in your name, and you change your own words, pictures and prices whenever you like." },
];

function Together() {
  return (
    <div className="wd-s wd-white wd-faq">
      <div className="wd-terms">
        <B as="p" i={0} className="wd-kick"><b>(07)</b> Working together</B>
        <Mask className="wd-h2" lines={["No surprises."]} />
        <B as="p" i={2} className="wd-lead">One team from the first meeting to launch day, and the same team looking after the site afterwards.</B>
        <B i={3}><dl>
          <div><dt>Price</dt><dd>Fixed, from our price book</dd></div>
          <div><dt>Payment</dt><dd>50% to start, 50% at go-live</dd></div>
          <div><dt>Monthly</dt><dd>Care plan from {rand(care)}</dd></div>
          <div><dt>Content</dt><dd>Yours to change</dd></div>
        </dl></B>
      </div>
      <B i={3} className="wd-qs">
        {QS.map((x, i) => (
          <details key={x.q} name="wd-home-faq" open={i === 0}>
            <summary>{x.q}</summary>
            <p>{x.a}</p>
          </details>
        ))}
      </B>
    </div>
  );
}

/* ------------------------------------------------------------------ 9. Contact */

function Contact() {
  return (
    <div className="wd-s wd-dark wd-end">
      <div className="wd-end-pic" aria-hidden="true"><img className="wd-kb" src="/images/studio/architecture.jpg" alt="Modern architecture in soft light" loading="lazy" /></div>
      <B as="p" i={0} className="wd-kick"><b>(08)</b> Start a project</B>
      <Mask className="wd-h1" lines={["Tell us what the site", "has to do."]} />
      <B as="p" i={3} className="wd-lead">
        A few lines is enough. We reply within one working day with how we'd approach it and what it would cost.
      </B>
      <B i={4} className="wd-actions">
        <a className="wd-btn" href={START}>Start a project <ArrowRight aria-hidden="true" /></a>
        <a className="wd-btn line" href="/packages">Build a quote</a>
      </B>
      <B i={5} className="wd-end-foot">
        <span style={{ display: "flex", alignItems: "center", gap: 16 }}><AifundiLogo /> Web studio of AiFundi. South Africa, building for Africa and the world.</span>
        <nav aria-label="Footer">
          <a href={BROWSE}>Work</a>
          <a href="/packages">Packages</a>
          <a href="https://aifundi.io" target="_blank" rel="noopener noreferrer">AiFundi.io <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href="https://tribetravel.io" target="_blank" rel="noopener noreferrer">TribeTravel.io <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </B>
    </div>
  );
}

export function Landing() {
  return (
    <Deck autoplay className="wd wd-home" theme={{ font: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif", accent: "#00728F" }}
      header={<AifundiHeader current="/" over />} label="AiFundi Web Studio">
      <Slide name="Web studio" tone="light" dwell={17000}><Hero /></Slide>
      <Slide name="Services" id="services" tone="light"><Services /></Slide>
      <Slide name="Selected work" id="work" tone="dark" dwell={16000}><Work /></Slide>
      <Slide name="How we work" id="process" tone="light"><Process /></Slide>
      <Slide name="AI Concierge" id="concierge" tone="dark" dwell={14000}><Concierge /></Slide>
      <Slide name="Technology" id="technology" tone="light"><Technology /></Slide>
      <Slide name="Packages" id="packages" tone="light"><Packages /></Slide>
      <Slide name="Working together" id="faq" tone="light"><Together /></Slide>
      <Slide name="Start a project" id="contact" tone="dark"><Contact /></Slide>
    </Deck>
  );
}
