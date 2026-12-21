import { createFileRoute } from "@tanstack/react-router";
import { BrowseDesigns } from "@/landing/browse";

// Browse designs: every sample website, as a slide deck in AiFundi's look (src/landing/browse.tsx). The Design Studio gallery with
// its shortlist (DesignStudio in src/designs/studio) is no longer shown here, but stays in the code and tests.
export const Route = createFileRoute("/designs/studio")({
  head: () => ({
    meta: [
      { title: "Our work — 13 live sample websites | AiFundi Web Studio" },
      {
        name: "description",
        content: "Thirteen working sample websites by AiFundi Web Studio, for corporates, luxury brands, families, younger audiences and travel platforms. Open any of them and try it.",
      },
    ],
    links: [{ rel: "icon", href: "/images/landing/mark.svg", type: "image/svg+xml" }],
  }),
  component: () => <BrowseDesigns />,
});
