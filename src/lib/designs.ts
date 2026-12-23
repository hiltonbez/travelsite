// The design gallery: the demo site shows one website design for each TribeTravel website package, with a bar at the
// top of each page (components/design-bar.tsx) for switching between them. Each design is a whole site: Window Seat
// is the home page (/) with its other pages under /designs/window-seat, and the rest live under /designs/ (add every
// page to PAGES in scripts/snapshot.mjs too).
import { AGENCY_SLUG } from "@/lib/site-content";

const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};

/** The bar shows on the demo agency's site only, unless VITE_SHOW_DESIGNS says otherwise. */
export const SHOW_DESIGNS = env["VITE_SHOW_DESIGNS"] ? env["VITE_SHOW_DESIGNS"] === "true" : AGENCY_SLUG === "sunset-travel";

/** `suits` is the kind of business a design is for: visitors don't know the made-up company names, so the lists lead
 *  with this and show the name second. Each one is different. */
export type Design = { path: string; pkg: string; name: string; suits: string; blurb: string; collection?: boolean };

/** In package order, cheapest first; the bar names each design by its package. Tribe Site (Window Seat) was removed from
 *  the bar on 10 Nov 2026: the demo agency's home page (/) is now the AiFundi websites landing page (src/landing/). */
export const DESIGNS: Design[] = [
  { path: "/designs/living-map", pkg: "Tribe Site Pro", name: "Tamboti", suits: "Safari", blurb: "Tribe Site Pro (R16,500): a 10-page safari house site with small-group departures, live rates and an AI concierge" },
  { path: "/designs/atlas", pkg: "Business Platform", name: "Atlas", suits: "Travel agency", blurb: "Business Platform (from R29,500): a turning globe, three supplier feeds and the agency's own machinery" },
  { path: "/designs/enterprise", pkg: "Enterprise", name: "Enterprise", suits: "Large agency", blurb: "Enterprise (R60,000): live booking, AI concierge, automation and an app" },
  { path: "/designs/vector", pkg: "Corporate", name: "Vector", suits: "Corporate", blurb: "Architectural corporate travel", collection: true },
  { path: "/designs/altitude", pkg: "Corporate", name: "Altitude", suits: "Business travel", blurb: "A private departure lounge for business travel", collection: true },
  { path: "/designs/little-big", pkg: "Family", name: "Little / Big", suits: "Families", blurb: "A joyful family holiday scrapbook", collection: true },
  { path: "/designs/wildlings", pkg: "Family", name: "Wildlings", suits: "Family adventure", blurb: "An explorer’s field guide for families", collection: true },
  { path: "/designs/maison", pkg: "Luxury", name: "Maison", suits: "Luxury", blurb: "The private travel atelier", collection: true },
  { path: "/designs/nocturne", pkg: "Luxury", name: "Nocturne", suits: "Classy", blurb: "A cinematic private collection", collection: true },
  { path: "/designs/offscript", pkg: "Youth", name: "Offscript", suits: "Youth", blurb: "A gig poster for your next great adventure", collection: true },
  { path: "/designs/solazo", pkg: "Youth", name: "Solazo", suits: "Party trips", blurb: "A sunset-to-sunrise party trip site", collection: true },
  { path: "/designs/meridian", pkg: "Classic", name: "Meridian", suits: "Classic", blurb: "A travel bureau's poster series", collection: true },
  { path: "/designs/postcard", pkg: "Classic", name: "Postcard", suits: "Scenic", blurb: "A timeless panoramic postcard", collection: true },
];
