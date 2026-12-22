import { createFileRoute, notFound } from "@tanstack/react-router";
import { DestinationPage, destination } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/destinations/$slug")({
  loader: ({ params }) => {
    const d = destination(params.slug);
    if (!d) throw notFound();
    return { name: d.name, tagline: d.tagline };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: `${loaderData.name} — Tamboti Safaris` }, { name: "description", content: loaderData.tagline }] : [],
  }),
  component: function Destination() {
    return <DestinationPage slug={Route.useParams().slug} />;
  },
});
