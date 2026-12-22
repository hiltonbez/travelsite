// The five pages of a collection design besides its home deck: /destinations, /about, /quote, /contact and /privacy.
// One template serves all ten designs. Like every page of the site it is a full-screen slide deck (site-kit/deck),
// dressed in the design's own fonts, palette and photographs (looks.ts), with the demo badge instead of AiFundi's
// header. The words come from the design's skin (skins.ts) and the kit's shared sample content (content.ts).
import { useEffect, useState, type CSSProperties } from "react";
import { contact } from "@/lib/contact";
import { BRAND } from "@/lib/site-content";
import { ABOUT, PRIVACY } from "@/site-kit/content";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { B, Deck, Slide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { EnquiryForm } from "@/site-kit/enquiry-form";
import { LivePackages } from "@/site-kit/live-packages";
import { LOOKS, lookPhoto, placesFor, type Look } from "@/site-kit/looks";
import { SITE_PAGES, skinFor, type SitePage } from "@/site-kit/skins";
import "./subpage.css";

const PHOTO_FOR: Record<SitePage, number> = { destinations: 0, about: 1, quote: 2, contact: 3, privacy: 0 };

/** Moves the deck to the slide with this id (the deck follows in-page links). */
function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  a.hidden = true;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Header({ id, name, look, current, onPhoto, onChat }: { id: string; name: string; look: Look; current: SitePage; onPhoto: boolean; onChat: () => void }) {
  const links = [
    { key: "home", href: `/designs/${id}`, label: "Home" },
    ...SITE_PAGES.map((p) => ({ key: p.page, href: `/designs/${id}/${p.page}`, label: p.label })),
  ];
  return (
    <header className={`sp-head ${onPhoto ? "is-photo" : ""}`} data-deck-ignore>
      <a className="sp-mark" href={`/designs/${id}`}>
        {name}
        <span>{look.tag}</span>
      </a>
      <nav aria-label="Site pages" className="sp-nav">
        {links.map((l) => (
          <a key={l.key} href={l.href} aria-current={current === l.key ? "page" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <details className="sp-menu">
        <summary>Pages</summary>
        <nav aria-label="Site pages, compact">
          {links.map((l) => (
            <a key={l.key} href={l.href} aria-current={current === l.key ? "page" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
      </details>
      <button type="button" className="sp-ask" onClick={onChat}>
        Ask our concierge
      </button>
    </header>
  );
}

function titleSlide(id: string, look: Look, page: SitePage, label: string, intro: string, n: number) {
  return (
    <Slide name={label} tone="dark" id="top">
      <div className="sp-title">
        <img className="sp-title-photo" src={lookPhoto(id, look.photos[PHOTO_FOR[page]] ?? look.photos[0])} alt="" />
        <div className="sp-title-shade" />
        <div className="sp-title-copy">
          <B as="p" i={0} className="sp-eyebrow">
            {BRAND.name} · {String(n).padStart(2, "0")} / 05
          </B>
          <B as="h1" i={1}>
            {label}
          </B>
          <B as="p" i={2} className="sp-lede">
            {intro}
          </B>
        </div>
        <p className="sp-credit">{look.credit ?? "Photograph: Unsplash. Illustrative, not a named place."}</p>
      </div>
    </Slide>
  );
}

function destinationsSlides(id: string) {
  return [
      <Slide key="s1" name="Six places" id="places">
        <div className="sp-pad">
          <B as="p" i={0} className="sp-eyebrow">Where we send people most</B>
          <B as="h2" i={1}>Six places, planned in detail.</B>
          <ul className="sp-places" aria-label="Destinations">
            {placesFor(id).map((p, i) => (
              <B as="li" i={2 + i * 0.5} key={p.slug} className="sp-place">
                <img src={p.photo} alt="" loading="lazy" />
                <div>
                  <h3>{p.name}</h3>
                  <p className="sp-region">{p.region}</p>
                  <p>{p.tagline}</p>
                  <a href={`/designs/${id}/quote?to=${encodeURIComponent(p.name)}`}>Get a quote for {p.name}</a>
                </div>
              </B>
            ))}
          </ul>
          <p className="sp-swipe" aria-hidden="true">Swipe for more →</p>
        </div>
      </Slide>,
      <Slide key="s2" name="Live packages" id="live-slide">
        <div className="sp-pad sp-live">
          <B i={0}>
            <LivePackages onChoose={(destination) => window.location.assign(`/designs/${id}/quote?to=${encodeURIComponent(destination)}`)} />
          </B>
        </div>
      </Slide>
  ];
}

function aboutSlides(id: string) {
  const steps = [
    ["You tell us", "Where, when, who is travelling and roughly what you want to spend. A form, a call or the concierge."],
    ["We write it up", "A consultant checks dates and prices with the suppliers and sends a written quote you can read at leisure."],
    ["We book and stay on call", "Once you say yes we book everything, send the documents and stay a phone call away until you are home."],
  ];
  return [
      <Slide key="s3" name="Who we are" id="story">
        <div className="sp-pad sp-split">
          <div>
            <B as="p" i={0} className="sp-eyebrow">Who we are</B>
            <B as="h2" i={1}>{ABOUT.title}</B>
          </div>
          <div className="sp-prose">
            {ABOUT.paragraphs.map((text, i) => (
              <B as="p" i={2 + i} key={text}>
                {text}
              </B>
            ))}
          </div>
        </div>
      </Slide>,
      <Slide key="s4" name="How we work" id="how">
        <div className="sp-pad">
          <B as="p" i={0} className="sp-eyebrow">How we work</B>
          <B as="h2" i={1}>Three steps, one consultant.</B>
          <ol className="sp-steps">
            {steps.map(([t, d], i) => (
              <B as="li" i={2 + i} key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </B>
            ))}
          </ol>
          <p className="sp-swipe" aria-hidden="true">Swipe for more →</p>
          <B as="p" i={5} className="sp-actions">
            <a className="sp-btn" href={`/designs/${id}/quote`}>Ask for a quote</a>
            <a className="sp-link" href={`/designs/${id}/contact`}>Or talk to us first</a>
          </B>
        </div>
      </Slide>
  ];
}

function quoteSlides(id: string, place?: string) {
  return [
      <Slide key="s5" name="Live packages" id="live-slide">
        <div className="sp-pad sp-live">
          <B i={0}>
            <LivePackages
              onChoose={(destination) => {
                const field = document.querySelector<HTMLInputElement>('input[name="destination"]');
                if (field) field.value = destination.slice(0, 200);
                goTo("your-quote");
              }}
            />
          </B>
        </div>
      </Slide>,
      <Slide key="s6" name="Your quote" id="your-quote">
        <div className="sp-pad sp-form">
          <B i={0}>
            <EnquiryForm id={id} kind="quote" {...(place ? { place } : {})} />
          </B>
        </div>
      </Slide>
  ];
}

function contactSlides(id: string) {
  return [
      <Slide key="s7" name="Talk to us" id="talk">
        <div className="sp-pad sp-split">
          <div>
            <B as="p" i={0} className="sp-eyebrow">Talk to us</B>
            <B as="h2" i={1}>A person answers.</B>
            <B as="p" i={2} className="sp-note">Weekdays 08:00 to 17:00, Saturdays 09:00 to 12:00. Example hours for this sample agency.</B>
          </div>
          <ul className="sp-contact">
            <B as="li" i={2}>
              <span>Phone</span>
              <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
            </B>
            <B as="li" i={3}>
              <span>Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </B>
            <B as="li" i={4}>
              <span>WhatsApp</span>
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
            </B>
          </ul>
        </div>
      </Slide>,
      <Slide key="s8" name="Send a message" id="message">
        <div className="sp-pad sp-form">
          <B i={0}>
            <EnquiryForm id={id} kind="contact" />
          </B>
        </div>
      </Slide>
  ];
}

function privacySlides(id: string) {
  return [
      <Slide key="s9" name="The policy" id="policy">
        <div className="sp-pad">
          <B as="p" i={0} className="sp-eyebrow">POPIA · Privacy policy</B>
          <B as="p" i={1} className="sp-note">
            Template wording for this sample site. Each agency's privacy page is checked against its own processes before going live.
          </B>
          <div className="sp-policy">
            {PRIVACY.map(([title, text], i) => (
              <B i={2 + i * 0.4} key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </B>
            ))}
          </div>
          <p className="sp-swipe" aria-hidden="true">Swipe for more →</p>
        </div>
      </Slide>,
      <Slide key="s10" name="Questions" id="questions">
        <div className="sp-pad sp-end">
          <B as="p" i={0} className="sp-eyebrow">Questions about your details</B>
          <B as="h2" i={1}>Write to our information officer.</B>
          <B as="p" i={2} className="sp-actions">
            <a className="sp-btn" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="sp-link" href={`/designs/${id}/contact`}>Other ways to reach us</a>
          </B>
        </div>
      </Slide>
  ];
}

export function SiteSubpage({ id, page, place }: { id: string; page: SitePage; place?: string }) {
  const [chat, setChat] = useState(false);
  const [onPhoto, setOnPhoto] = useState(true);
  useEffect(() => {
    const on = (e: Event) => setOnPhoto((e as CustomEvent<{ index: number }>).detail?.index === 0);
    document.addEventListener("deck:slide", on);
    return () => document.removeEventListener("deck:slide", on);
  }, []);
  const skin = skinFor(id);
  const look = LOOKS[id];
  if (!skin || !look) return null;
  const n = SITE_PAGES.findIndex((p) => p.page === page) + 1;
  const label = SITE_PAGES[n - 1]?.label ?? "";
  const name = skin.concept.name;
  const vars = {
    "--sp-bg": look.bg,
    "--sp-fg": look.fg,
    "--sp-panel": look.panel,
    "--sp-accent": look.accent,
    "--sp-on-accent": look.onAccent,
    "--sp-display": look.display,
    "--sp-body": look.body,
    "--sp-mono": look.mono,
    "--sp-display-style": look.displayStyle,
    "--sp-caps": look.caps ? "uppercase" : "none",
  } as CSSProperties;
  return (
    <div className={`sp sp-${id}`} style={vars} data-tone={look.tone}>
      <Deck
        label={`${name}: ${label}`}
        theme={{ bg: look.bg, fg: look.fg, accent: look.accent, font: look.body }}
        header={<Header id={id} name={name} look={look} current={page} onPhoto={onPhoto} onChat={() => setChat(true)} />}
      >
        {titleSlide(id, look, page, label, skin.intro[page], n)}
        {page === "destinations" ? destinationsSlides(id) : null}
        {page === "about" ? aboutSlides(id) : null}
        {page === "quote" ? quoteSlides(id, place) : null}
        {page === "contact" ? contactSlides(id) : null}
        {page === "privacy" ? privacySlides(id) : null}
      </Deck>
      <ConsentNotice id={id} />
      <DemoBadge name={name} tone={look.tone === "dark" ? "dark" : "light"} />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref={`/designs/${id}/quote`} />}
    </div>
  );
}
