// Browse designs (/designs/studio): every sample website as a slide deck in AiFundi's look (landing.css): an index,
// then one slide per category with its designs as large framed previews, then a call to action. Names and categories
// come from DESIGNS (src/lib/designs.ts), so a renamed design flows through; prices from the price book.
// Pictures are in public/images/landing/designs/, one per design, named after its path.
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Deck, Slide, B } from "@/site-kit/deck";
import { AifundiHeader, BROWSE, START } from "@/landing/header";
import { Mask } from "@/landing/page";
import { DESIGNS, type Design } from "@/lib/designs";
import { PACKAGES, rand, type Package } from "@/pricing/data";

const BIGGER = "Bigger packages";

type Cat = { key: string; id: string; title: string[]; line: string; tone: "light" | "dark" };
const CATS: Cat[] = [
  { key: "Corporate", id: "corporate", title: ["Corporate."], line: "For firms that need to look established on the first click: clear services, proof, and a straight path to a meeting.", tone: "light" },
  { key: "Luxury", id: "luxury", title: ["Luxury."], line: "Quiet confidence for high-value clients. Film, space and restraint, with the concierge ready when they are.", tone: "dark" },
  { key: "Family", id: "family", title: ["Family."], line: "Warm and easy to act on. Built for parents planning on a phone between other things.", tone: "light" },
  { key: "Youth", id: "youth", title: ["Youth."], line: "Loud enough for a younger crowd, and still simple to book and pay for.", tone: "dark" },
  { key: "Classic", id: "classic", title: ["Classic."], line: "Timeless layouts that suit almost any business, and age well.", tone: "light" },
  { key: BIGGER, id: "platforms", title: ["Platforms."], line: "When the site has to run part of the business: live rates, bookings, dashboards and client logins.", tone: "dark" },
];

const inCat = (c: Cat) => DESIGNS.filter((d) => (c.key === BIGGER ? !d.collection : d.collection && d.pkg === c.key));

/** The package a design belongs to: New Website for the Studio designs, else the package it shows. */
function packageOf(d: Design): Package {
  return (d.collection ? PACKAGES.find((p) => p.id === "new") : PACKAGES.find((p) => p.href === d.path)) ?? PACKAGES[1]!;
}

/** "Tribe Site Pro (R16,500): a 10-page explorer's map…" → "A 10-page explorer's map…" */
function about(d: Design) {
  const t = d.blurb.replace(/^[^:]+\):\s*/, "");
  return t.charAt(0).toUpperCase() + t.slice(1) + (t.endsWith(".") ? "" : ".");
}

function Card({ d, i }: { d: Design; i: number }) {
  const p = packageOf(d);
  const slug = d.path.split("/").pop();
  return (
    <B i={i + 2} className="wd-card">
      <a className="wd-card-view" href={d.path} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${d.name} sample site`}>
        <img src={`/images/landing/designs/${slug}.jpg`} alt="" width={1280} height={800} loading="lazy" />
      </a>
      <div className="wd-card-meta">
        <h3>{d.name}</h3>
        <div className="wd-card-price">
          <b>{p.from ? "from " : ""}{rand(p.other)}</b>
          <span className="wd-muted">{p.name} · {rand(p.tribe)} on TribeTravel</span>
        </div>
        <p>{about(d)}</p>
      </div>
      <div className="wd-card-links">
        <a className="wd-link" href={d.path} target="_blank" rel="noopener noreferrer">Open the sample <ArrowUpRight aria-hidden="true" /></a>
        <a className="wd-link" href="/packages">Price it <ArrowRight aria-hidden="true" /></a>
      </div>
    </B>
  );
}

function Category({ c, n }: { c: Cat; n: number }) {
  const list = inCat(c);
  return (
    <div className={`wd-s wd-cat ${c.tone === "dark" ? "wd-dark" : n % 4 === 0 ? "wd-mist" : "wd-white"}`}>
      <div className="wd-cat-head">
        <div>
          <B as="p" i={0} className="wd-kick"><b>({String(n).padStart(2, "0")})</b> {list.length} {list.length === 1 ? "design" : "designs"}</B>
          <Mask className="wd-h2" lines={c.title} />
        </div>
        <B as="p" i={1} className="wd-lead">{c.line}</B>
      </div>
      <div className="wd-cat-grid" style={{ ["--cols" as string]: Math.min(3, list.length) }}>
        {list.map((d, i) => <Card key={d.path} d={d} i={i} />)}
      </div>
    </div>
  );
}

export function BrowseDesigns() {
  return (
    <Deck autoplay className="wd" theme={{ font: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif", accent: "#00728F" }}
      header={<AifundiHeader current={BROWSE} over />} label="Our work">
      <Slide name="Our work" tone="light">
        <div className="wd-s wd-mist wd-br-intro">
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <B as="p" i={0} className="wd-kick">Our work <span aria-hidden="true">·</span> {DESIGNS.length} sample sites</B>
            <Mask as="h1" className="wd-h1" lines={["Thirteen websites.", "Open any of them."]} />
            <B as="p" i={3} className="wd-lead">
              Each is a complete, working site for a fictional company, with its own pages, AI concierge, live packages and
              an enquiry form. Use them the way your customers would, then pick a starting point for yours.
            </B>
            <B i={4} className="wd-actions">
              <a className="wd-btn" href="#corporate">Start with Corporate <ArrowRight aria-hidden="true" /></a>
              <a className="wd-btn line" href={START}>Start a project</a>
            </B>
          </div>
          <B i={2} className="wd-br-index">
            <nav aria-label="Categories">
              {CATS.map((c, i) => (
                <a key={c.id} href={`#${c.id}`}>
                  <span>{String(i + 2).padStart(2, "0")}</span>
                  {c.title[0]!.replace(".", "")}
                  <small>{inCat(c).length}</small>
                  <ArrowRight aria-hidden="true" />
                </a>
              ))}
            </nav>
          </B>
        </div>
      </Slide>
      {CATS.map((c, i) => (
        <Slide key={c.id} name={c.title[0]!.replace(".", "")} id={c.id} tone={c.tone} dwell={12000}>
          <Category c={c} n={i + 2} />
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
