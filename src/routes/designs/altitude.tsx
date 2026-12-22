import { createFileRoute } from "@tanstack/react-router";
import { AltitudeSite } from "@/designs/altitude";
import studioCss from "@/designs/studio/studio.css?url";
import kitCss from "@/designs/vector/kit.css?url";
import altitudeCss from "@/designs/altitude/altitude.css?url";

const description =
  "Altitude, a business travel website design with the calm of a private departure lounge: travel management, a team event desk, meetings and incentives, a global network, reporting and a 24/7 AI concierge.";

export const Route = createFileRoute("/designs/altitude")({
  head: () => ({
    meta: [
      { title: "Altitude — Business travel website design by AiFundi" },
      { name: "description", content: description },
      { property: "og:title", content: "Altitude — a business travel website design" },
      { property: "og:description", content: description },
    ],
    links: [
      // studio.css styles the shared kit pieces (AI chat dialog, live packages, consent); altitude.css comes last.
      { rel: "stylesheet", href: studioCss },
      { rel: "stylesheet", href: kitCss },
      { rel: "stylesheet", href: altitudeCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preload", as: "image", href: "/images/studio/altitude-editorial.webp" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500&display=swap",
      },
    ],
  }),
  component: AltitudeSite,
});
