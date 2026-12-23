// AiFundi's header, on every page of webdev.aifundi.io (the landing page, browse, pricing and the sample sites that
// still show it): the AiFundi mark on the left, a quiet menu and an ink "Start a project" button, as on aifundi.io.
// On deck pages (`over`) it sits fixed and transparent over the slides and takes the colours of the slide on screen;
// elsewhere it is a plain white bar (sticky on AiFundi's own pages). It shows on the demo site only (SHOW_DESIGNS) and
// never inside TribeTravel's visual editor.
import { useEffect, useState } from "react";
import { SHOW_DESIGNS } from "@/lib/designs";
import "./landing.css";

export const LANDING_FONTS = "family=Instrument+Sans:wdth,wght@75..100,400..600";
export const BROWSE = "/designs/studio";
export const START = "/packages#request";

/** The AiFundi logo, as on aifundi.io: the 3D mark (a picture) left of the "AiFundi.io" words, drawn so they can follow
 *  the slide's colours, with a 3D silver dot. */
export function AifundiLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`wd-logo ${className}`} role="img" aria-label="AiFundi">
      <picture className="wd-logo-mark">
        <source srcSet="/images/landing/aifundi-mark-3d.webp" type="image/webp" />
        <img src="/images/landing/aifundi-mark-3d.png" alt="AiFundi logo" width={204} height={180} />
      </picture>
      <svg className="wd-logo-words" viewBox="538 302 1478 240" width={1478} height={240} aria-hidden="true">
        <g className="wd-logo-word">
          <path d="M543 530L639 342C648 324 672 324 681 342L777 530H720L664 418Q660 411 656 418L600 530Z" />
          <circle cx="826" cy="336.5" r="30.5" />
          <rect x="800" y="380" width="52" height="150" rx="5" />
          <path d="M880 330H998Q1004 330 1004 336V368Q1004 376 996 376H927V415H986Q994 415 994 423V453Q994 461 986 461H927V530H880Q874 530 874 524V336Q874 330 880 330Z" />
          <path d="M1021 330H1067Q1073 330 1073 336V446C1073 472 1090 490 1114 490C1138 490 1154 472 1154 446V330H1200Q1207 330 1207 337V446C1207 500 1168 536 1114 536C1060 536 1021 500 1021 446Z" />
          <path d="M1227 330H1253Q1260 330 1265 336L1356 443V330H1402Q1408 330 1408 336V532H1380Q1372 532 1367 526L1279 426V532H1227Z" />
          <path fillRule="evenodd" d="M1437 330H1508C1570 330 1611 372 1611 431C1611 490 1570 532 1508 532H1437Q1430 532 1430 525V337Q1430 330 1437 330ZM1483 376V486H1506C1538 486 1558 464 1558 431C1558 398 1538 376 1506 376Z" />
          <path d="M1628 330H1675Q1681 330 1681 336V526Q1681 532 1675 532H1628Z" />
        </g>
        <image href="/images/landing/aifundi-dot-3d.png" x="1686" y="448" width="89" height="84" />
        <g className="wd-logo-teal">
          <circle cx="1804" cy="338.5" r="30.5" />
          <rect x="1778" y="382" width="52" height="150" rx="5" />
          <path fillRule="evenodd" d="M1927.5 379A84 79 0 1 0 1927.5 537A84 79 0 1 0 1927.5 379ZM1927.5 422.5A35 35 0 1 1 1927.5 492.5A35 35 0 1 1 1927.5 422.5Z" />
        </g>
      </svg>
    </span>
  );
}

/** `current` is the page's path, to mark its menu item; `sticky` keeps it at the top of AiFundi's own scrolling pages
 *  (the sample sites have their own menus, so there it scrolls away); `over` floats it over a slide deck. */
export function AifundiHeader({ current, sticky = false, over = false }: { current?: string; sticky?: boolean; over?: boolean }) {
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);

  // Over a deck, take the colours of the slide on screen.
  useEffect(() => {
    if (!over) return;
    const first = document.querySelector<HTMLElement>(".deck-slide.is-on") ?? document.querySelector<HTMLElement>(".deck-slide");
    if (first?.dataset["tone"] === "dark") setTone("dark");
    const on = (e: Event) => {
      const s = (e as CustomEvent<{ slide?: HTMLElement | null }>).detail?.slide;
      setTone(s?.dataset["tone"] === "dark" ? "dark" : "light");
    };
    document.addEventListener("deck:slide", on);
    return () => document.removeEventListener("deck:slide", on);
  }, [over]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  if (!SHOW_DESIGNS) return null;
  const home = current === "/";
  const MENU = [
    { href: BROWSE, label: "Work", key: BROWSE },
    { href: home ? "#services" : "/#services", label: "Services", key: "services" },
    { href: "/packages", label: "Packages", key: "/packages" },
    { href: home ? "#concierge" : "/#concierge", label: "AI Concierge", key: "concierge" },
    { href: "https://aifundi.io/about", label: "About", key: "about" },
  ];
  const mode = over ? "is-over" : sticky ? "is-sticky" : "is-plain";
  return (
    <>
      {/* React puts this in the head; every page needs AiFundi's font for the header */}
      <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?${LANDING_FONTS}&display=swap`} precedence="default" />
      <header className={`wd-top ${mode} ${open ? "is-open" : ""}`} data-tone={over ? tone : "light"}>
        <a href="/" className="wd-top-home" aria-label="AiFundi web studio home">
          <AifundiLogo />
          <span className="wd-top-studio">Web studio</span>
        </a>
        <button type="button" className="wd-top-toggle" aria-expanded={open} aria-controls="wd-menu" onClick={() => setOpen((o) => !o)}>
          <span className="wd-burger" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav id="wd-menu" className="wd-menu" aria-label="Main">
          {MENU.map((m) => (
            <a key={m.label} href={m.href} aria-current={current === m.key ? "page" : undefined} onClick={() => setOpen(false)}>
              {m.label}
            </a>
          ))}
          <a className="wd-menu-cta" href={START} onClick={() => setOpen(false)}>
            Start a project
          </a>
        </nav>
      </header>
    </>
  );
}
