// Our work (/designs/studio): the sample websites as a slide deck in AiFundi's look (landing.css), told package by
// package, cheapest first: an index of the five packages, then Move to Tribe and New Website (the R8,500 site) with one
// slide per style of its ten designs, then Tribe Site Pro, Business Platform and Enterprise, each with its own sample
// site, then a call to action. Names and styles come from DESIGNS (src/lib/designs.ts), prices and what each package
// adds from the price book (src/pricing/data.ts). TribeTravel prices lead; the other price follows.
// Pictures are in public/images/landing/designs/, one per design, named after its path.
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Deck, Slide, B } from "@/site-kit/deck";
import { AifundiHeader, BROWSE, START } from "@/landing/header";
import { Mask } from "@/landing/page";
import { DESIGNS, type Design } from "@/lib/designs";
import { MATRIX, ORDER, PACKAGES, rand, type Package, type PackageId } from "@/pricing/data";

const pkg = (id: PackageId) => PACKAGES.find((p) => p.id === id)!;
const priceIt = (id: PackageId) => `/packages?pkg=${id}#builder`;
const shot = (d: Design) => `/images/landing/designs/${d.path.split("/").pop()}.jpg`;

type Style = { key: string; id: string; line: string; tone: "light" | "dark" };
const STYLES: Style[] = [
  { key: "Corporate", id: "corporate", line: "For firms that need to look established on the first click: clear services, proof, and a straight path to a meeting.", tone: "light" },
  { key: "Luxury", id: "luxury", line: "Quiet confidence for high-value clients. Film, space and restraint, with the concierge ready when they are.", tone: "dark" },
  { key: "Family", id: "family", line: "Warm and easy to act on. Built for parents planning on a phone between other things.", tone: "light" },
  { key: "Youth", id: "youth", line: "Loud enough for a younger crowd, and still simple to book and pay for.", tone: "dark" },
  { key: "Classic", id: "classic", line: "Timeless layouts that suit almost any business, and age well.", tone: "light" },
];
const inStyle = (s: Style) => DESIGNS.filter((d) => d.collection && d.pkg === s.key);
const STUDIO = DESIGNS.filter((d) => d.collection);

/** The three bigger packages, each shown by its own sample site. */
type Big = { id: PackageId; slide: string; tone: "light" | "dark"; title: string[] };
const BIG: Big[] = [
  { id: "pro", slide: "pro", tone: "dark", title: ["Tribe Site Pro."] },
  { id: "platform", slide: "platform", tone: "light", title: ["Business", "Platform."] },
  { id: "enterprise", slide: "enterprise", tone: "dark", title: ["Enterprise."] },
];
const sampleOf = (p: Package) => DESIGNS.find((d) => d.path === p.href)!;

/** What a package adds to the one below it, from the package matrix: "Online deposits", "Pages: 15+". */
function adds(id: PackageId): string[] {
  const k = ORDER.indexOf(id);
  return MATRIX.flatMap((g) => g.rows)
    .filter((r) => r.cells[k] && r.cells[k] !== r.cells[k - 1])
    .map((r) => (typeof r.cells[k] === "string" ? `${r.label}: ${String(r.cells[k]).toLowerCase()}` : r.label));
}

/** "Tribe Site Pro (R16,500): a 10-page explorer's map…" → "A 10-page explorer's map…" */
function about(d: Design) {
  const t = d.blurb.replace(/^[^:]+\):\s*/, "");
  return t.charAt(0).toUpperCase() + t.slice(1) + (t.endsWith(".") ? "" : ".");
}

/** TribeTravel price first, then everyone else's, then the running costs. */
function Price({ p, big = false }: { p: Package; big?: boolean }) {
  return (
    <div className={`wd-price${big ? " big" : ""}`}>
      <p><b>{p.from ? <small>from </small> : null}{rand(p.tribe)}</b> on TribeTravel</p>
      <p className="wd-muted">{p.from ? "from " : ""}{rand(p.other)} for other businesses{p.monthly ? ` · plus ${rand(p.monthly)} a month to run` : ""}</p>
    </div>
  );
}

function Card({ d, i }: { d: Design; i: number }) {
  return (
    <B i={i + 2} className="wd-card">
      <a className="wd-card-view" href={d.path} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${d.name} sample site`}>
        <img src={shot(d)} alt="" width={1280} height={800} loading="lazy" />
      </a>
      <div className="wd-card-meta">
        <h3>{d.name}</h3>
        <p>{about(d)}</p>
      </div>
      <div className="wd-card-links">
        <a className="wd-link" href={d.path} target="_blank" rel="noopener noreferrer">Open the sample <ArrowUpRight aria-hidden="true" /></a>
        <a className="wd-link" href={priceIt("new")}>Price it <ArrowRight aria-hidden="true" /></a>
      </div>
    </B>
  );
}

function StyleSlide({ s, n }: { s: Style; n: number }) {
  const list = inStyle(s);
  const p = pkg("new");
  return (
    <div className={`wd-s wd-cat ${s.tone === "dark" ? "wd-dark" : n % 2 === 0 ? "wd-mist" : "wd-white"}`}>
      <div className="wd-cat-head">
        <div>
          <B as="p" i={0} className="wd-kick"><b>({String(n).padStart(2, "0")})</b> New Website <span aria-hidden="true">·</span> {rand(p.tribe)} on TribeTravel</B>
          <Mask className="wd-h2" lines={[`${s.key}.`]} />
        </div>
        <B as="p" i={1} className="wd-lead">{s.line}</B>
      </div>
      <div className="wd-cat-grid" style={{ ["--cols" as string]: Math.min(3, list.length) }}>
        {list.map((d, i) => <Card key={d.path} d={d} i={i} />)}
      </div>
      {list.length > 1 ? <p className="wd-swipe" aria-hidden="true">Swipe for more →</p> : null}
    </div>
  );
}

/** Move to Tribe and New Website side by side, with the ten New Website designs by style. */
function Starter({ n }: { n: number }) {
  const move = pkg("move");
  const site = pkg("new");
  return (
    <div className="wd-s wd-mist wd-starter">
      <div className="wd-cat-head">
        <div>
          <B as="p" i={0} className="wd-kick"><b>({String(n).padStart(2, "0")})</b> Packages 1 and 2</B>
          <Mask className="wd-h2" lines={["Your website,", "on Tribe."]} />
        </div>
        <B as="p" i={1} className="wd-lead">Keep the site you have and connect it, or start fresh in one of our ten designs. Both come with the AI Concierge, enquiries into Tribe and live supplier pricing.</B>
      </div>
      <div className="wd-starter-grid">
        <B i={2} className="wd-plan">
          <p className="wd-plan-name">{move.name}</p>
          <Price p={move} />
          <p className="wd-plan-sum">{move.summary}</p>
          <a className="wd-link" href={priceIt("move")}>Price it <ArrowRight aria-hidden="true" /></a>
        </B>
        <B i={3} className="wd-plan">
          <p className="wd-plan-name">{site.name}</p>
          <Price p={site} />
          <p className="wd-plan-sum">{site.summary}</p>
          <nav className="wd-styles" aria-label="New Website designs by style">
            {STYLES.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <span className="wd-styles-pics" aria-hidden="true">
                  {inStyle(s).map((d) => <img key={d.path} src={shot(d)} alt="" width={1280} height={800} loading="lazy" />)}
                </span>
                {s.key}
              </a>
            ))}
          </nav>
        </B>
      </div>
    </div>
  );
}

function BigSlide({ b, n }: { b: Big; n: number }) {
  const p = pkg(b.id);
  const d = sampleOf(p);
  const below = PACKAGES[ORDER.indexOf(b.id) - 1]!;
  return (
    <div className={`wd-s wd-big ${b.tone === "dark" ? "wd-dark" : "wd-white"}`}>
      <div className="wd-big-copy">
        <B as="p" i={0} className="wd-kick"><b>({String(n).padStart(2, "0")})</b> Package {ORDER.indexOf(b.id) + 1} <span aria-hidden="true">·</span> {p.pages}{p.id === "enterprise" ? "+" : ""} pages{p.popular ? <span className="wd-tag">Most chosen</span> : null}</B>
        <Mask className="wd-h2" lines={b.title} />
        <B i={2}><Price p={p} big /></B>
        <B as="p" i={3} className="wd-big-tag">{p.tagline}</B>
        <B i={4} className="wd-big-adds">
          <p className="wd-muted">Everything in {below.name}, plus:</p>
          <ul>{adds(b.id).map((a) => <li key={a}><Check aria-hidden="true" />{a}</li>)}</ul>
        </B>
        <B i={5} className="wd-card-links">
          <a className="wd-link" href={d.path} target="_blank" rel="noopener noreferrer">Open {d.name} <ArrowUpRight aria-hidden="true" /></a>
          <a className="wd-link" href={priceIt(b.id)}>Price it <ArrowRight aria-hidden="true" /></a>
        </B>
      </div>
      <B i={3} className="wd-big-sample">
        <a className="wd-card-view" href={d.path} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${d.name} sample site`}>
          <img src={shot(d)} alt="" width={1280} height={800} loading="lazy" />
        </a>
        <p><b>The sample: {d.name}.</b> <span className="wd-muted">{about(d)}</span></p>
      </B>
    </div>
  );
}

// Slide numbers: 1 the index, 2 the starter packages, 3–7 the styles, 8–10 the bigger packages, 11 the end.
const STYLE_FROM = 3;
const BIG_FROM = STYLE_FROM + STYLES.length;

export function BrowseDesigns() {
  const index: { id: PackageId; href: string; note: string }[] = [
    { id: "move", href: "#packages-1-2", note: "Keeps your site" },
    { id: "new", href: "#packages-1-2", note: `${STUDIO.length} designs` },
    ...BIG.map((b) => ({ id: b.id, href: `#${b.slide}`, note: `Sample: ${sampleOf(pkg(b.id)).name}` })),
  ];
  return (
    <Deck autoplay className="wd" theme={{ font: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif", accent: "#00728F" }}
      header={<AifundiHeader current={BROWSE} over />} label="Our work">
      <Slide name="Our work" tone="light">
        <div className="wd-s wd-mist wd-br-intro">
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <B as="p" i={0} className="wd-kick">Our work <span aria-hidden="true">·</span> {DESIGNS.length} sample sites</B>
            <Mask as="h1" className="wd-h1" lines={["Five packages.", "Open the sites."]} />
            <B as="p" i={3} className="wd-lead">
              Every package has a complete, working sample site for a fictional company, with its own pages, AI concierge,
              live packages and an enquiry form. Use them the way your customers would, then pick the one that fits.
            </B>
            <B i={4} className="wd-actions">
              <a className="wd-btn" href="#packages-1-2">Start with the first package <ArrowRight aria-hidden="true" /></a>
              <a className="wd-btn line" href="/packages">Compare them all</a>
            </B>
          </div>
          <B i={2} className="wd-br-index">
            <nav aria-label="Packages">
              {index.map((r, i) => {
                const p = pkg(r.id);
                return (
                  <a key={r.id} href={r.href}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="wd-br-name">{p.name}<small>{r.note}</small></span>
                    <span className="wd-br-price">{p.from ? <small>from </small> : null}{rand(p.tribe)}</span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
            <p className="wd-br-note">TribeTravel prices, once-off. Other businesses pay more; every price is on the package slides.</p>
          </B>
        </div>
      </Slide>
      <Slide name="Packages 1 and 2" id="packages-1-2" tone="light" dwell={12000}>
        <Starter n={2} />
      </Slide>
      {STYLES.map((s, i) => (
        <Slide key={s.id} name={s.key} id={s.id} tone={s.tone} dwell={12000}>
          <StyleSlide s={s} n={STYLE_FROM + i} />
        </Slide>
      ))}
      {BIG.map((b, i) => (
        <Slide key={b.id} name={pkg(b.id).name} id={b.slide} tone={b.tone} dwell={12000}>
          <BigSlide b={b} n={BIG_FROM + i} />
        </Slide>
      ))}
      <Slide name="Start a project" id="start" tone="dark">
        <div className="wd-s wd-dark wd-end">
          <div className="wd-end-pic" aria-hidden="true"><img className="wd-kb" src="/images/studio/architecture.jpg" alt="" loading="lazy" /></div>
          <B as="p" i={0} className="wd-kick">Seen one you like?</B>
          <Mask as="h1" className="wd-h1" lines={["We'll make it yours,", "on your content."]} />
          <B as="p" i={3} className="wd-lead">Every design is a starting point. We rebuild it around your brand, your words and your pictures, and give you a fixed price before we start.</B>
          <B i={4} className="wd-actions">
            <a className="wd-btn" href={START}>Start a project <ArrowRight aria-hidden="true" /></a>
            <a className="wd-btn line" href="/packages">Build a quote</a>
            <a className="wd-btn line" href="/">Back to the studio</a>
          </B>
        </div>
      </Slide>
    </Deck>
  );
}
