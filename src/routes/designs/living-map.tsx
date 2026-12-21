import { Outlet, createFileRoute } from "@tanstack/react-router";
import { LIVING_MAP_FONTS } from "@/designs/living-map";
import livingMapCss from "@/designs/living-map/living-map.css?url";
import { designHead } from "@/designs/shared";

// Tamboti, the Tribe Site Pro sample (kept at /designs/living-map): a safari house's site as full-screen slide decks.
// This route holds what its pages share (fonts and its stylesheet with the three looks); each page is a child route.
// Sample sites show the small DemoBadge instead of AiFundi's header (see designs/living-map/frame.tsx).
export const Route = createFileRoute("/designs/living-map")({
  head: () => {
    const h = designHead("Tamboti", "Tribe Site Pro: a safari house's site with small-group departures you reserve by the seat, live supplier rates, an AI concierge and WhatsApp updates.", LIVING_MAP_FONTS);
    return { ...h, links: [...h.links, { rel: "stylesheet", href: livingMapCss }] };
  },
  component: () => <Outlet />,
});
