// Saves the server-rendered pages as static HTML in .output/public, so the site
// can be served by nginx (which handles video range requests properly) without
// running Node in production. Run after `vite build`: `npm run build:static`.
//
// Add a route to PAGES when the site gets a new page.
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const PAGES = [
  // Audience collection: two distinctive directions for each of five travel audiences.
  { path: "/designs/studio", file: "designs/studio/index.html", status: 200 },
  { path: "/designs/vector", file: "designs/vector/index.html", status: 200 },
  { path: "/designs/altitude", file: "designs/altitude/index.html", status: 200 },
  { path: "/designs/little-big", file: "designs/little-big/index.html", status: 200 },
  { path: "/designs/wildlings", file: "designs/wildlings/index.html", status: 200 },
  { path: "/designs/maison", file: "designs/maison/index.html", status: 200 },
  { path: "/designs/nocturne", file: "designs/nocturne/index.html", status: 200 },
  { path: "/designs/offscript", file: "designs/offscript/index.html", status: 200 },
  { path: "/designs/sidequest", file: "designs/sidequest/index.html", status: 200 },
  { path: "/designs/solazo", file: "designs/solazo/index.html", status: 200 },
  { path: "/designs/meridian", file: "designs/meridian/index.html", status: 200 },
  { path: "/designs/postcard", file: "designs/postcard/index.html", status: 200 },
  // The other five pages of each studio design (src/site-kit/): destinations, about, quote, contact and privacy.
  { path: "/designs/vector/destinations", file: "designs/vector/destinations/index.html", status: 200 },
  { path: "/designs/vector/about", file: "designs/vector/about/index.html", status: 200 },
  { path: "/designs/vector/quote", file: "designs/vector/quote/index.html", status: 200 },
  { path: "/designs/vector/contact", file: "designs/vector/contact/index.html", status: 200 },
  { path: "/designs/vector/privacy", file: "designs/vector/privacy/index.html", status: 200 },
  { path: "/designs/altitude/destinations", file: "designs/altitude/destinations/index.html", status: 200 },
  { path: "/designs/altitude/about", file: "designs/altitude/about/index.html", status: 200 },
  { path: "/designs/altitude/quote", file: "designs/altitude/quote/index.html", status: 200 },
  { path: "/designs/altitude/contact", file: "designs/altitude/contact/index.html", status: 200 },
  { path: "/designs/altitude/privacy", file: "designs/altitude/privacy/index.html", status: 200 },
  { path: "/designs/little-big/destinations", file: "designs/little-big/destinations/index.html", status: 200 },
  { path: "/designs/little-big/about", file: "designs/little-big/about/index.html", status: 200 },
  { path: "/designs/little-big/quote", file: "designs/little-big/quote/index.html", status: 200 },
  { path: "/designs/little-big/contact", file: "designs/little-big/contact/index.html", status: 200 },
  { path: "/designs/little-big/privacy", file: "designs/little-big/privacy/index.html", status: 200 },
  { path: "/designs/wildlings/destinations", file: "designs/wildlings/destinations/index.html", status: 200 },
  { path: "/designs/wildlings/about", file: "designs/wildlings/about/index.html", status: 200 },
  { path: "/designs/wildlings/quote", file: "designs/wildlings/quote/index.html", status: 200 },
  { path: "/designs/wildlings/contact", file: "designs/wildlings/contact/index.html", status: 200 },
  { path: "/designs/wildlings/privacy", file: "designs/wildlings/privacy/index.html", status: 200 },
  { path: "/designs/maison/destinations", file: "designs/maison/destinations/index.html", status: 200 },
  { path: "/designs/maison/about", file: "designs/maison/about/index.html", status: 200 },
  { path: "/designs/maison/quote", file: "designs/maison/quote/index.html", status: 200 },
  { path: "/designs/maison/contact", file: "designs/maison/contact/index.html", status: 200 },
  { path: "/designs/maison/privacy", file: "designs/maison/privacy/index.html", status: 200 },
  { path: "/designs/nocturne/destinations", file: "designs/nocturne/destinations/index.html", status: 200 },
  { path: "/designs/nocturne/about", file: "designs/nocturne/about/index.html", status: 200 },
  { path: "/designs/nocturne/quote", file: "designs/nocturne/quote/index.html", status: 200 },
  { path: "/designs/nocturne/contact", file: "designs/nocturne/contact/index.html", status: 200 },
  { path: "/designs/nocturne/privacy", file: "designs/nocturne/privacy/index.html", status: 200 },
  { path: "/designs/offscript/destinations", file: "designs/offscript/destinations/index.html", status: 200 },
  { path: "/designs/offscript/about", file: "designs/offscript/about/index.html", status: 200 },
  { path: "/designs/offscript/quote", file: "designs/offscript/quote/index.html", status: 200 },
  { path: "/designs/offscript/contact", file: "designs/offscript/contact/index.html", status: 200 },
  { path: "/designs/offscript/privacy", file: "designs/offscript/privacy/index.html", status: 200 },
  { path: "/designs/sidequest/destinations", file: "designs/sidequest/destinations/index.html", status: 200 },
  { path: "/designs/sidequest/about", file: "designs/sidequest/about/index.html", status: 200 },
  { path: "/designs/sidequest/quote", file: "designs/sidequest/quote/index.html", status: 200 },
  { path: "/designs/sidequest/contact", file: "designs/sidequest/contact/index.html", status: 200 },
  { path: "/designs/sidequest/privacy", file: "designs/sidequest/privacy/index.html", status: 200 },
  { path: "/designs/solazo/destinations", file: "designs/solazo/destinations/index.html", status: 200 },
  { path: "/designs/solazo/about", file: "designs/solazo/about/index.html", status: 200 },
  { path: "/designs/solazo/quote", file: "designs/solazo/quote/index.html", status: 200 },
  { path: "/designs/solazo/contact", file: "designs/solazo/contact/index.html", status: 200 },
  { path: "/designs/solazo/privacy", file: "designs/solazo/privacy/index.html", status: 200 },
  { path: "/designs/meridian/destinations", file: "designs/meridian/destinations/index.html", status: 200 },
  { path: "/designs/meridian/about", file: "designs/meridian/about/index.html", status: 200 },
  { path: "/designs/meridian/quote", file: "designs/meridian/quote/index.html", status: 200 },
  { path: "/designs/meridian/contact", file: "designs/meridian/contact/index.html", status: 200 },
  { path: "/designs/meridian/privacy", file: "designs/meridian/privacy/index.html", status: 200 },
  { path: "/designs/postcard/destinations", file: "designs/postcard/destinations/index.html", status: 200 },
  { path: "/designs/postcard/about", file: "designs/postcard/about/index.html", status: 200 },
  { path: "/designs/postcard/quote", file: "designs/postcard/quote/index.html", status: 200 },
  { path: "/designs/postcard/contact", file: "designs/postcard/contact/index.html", status: 200 },
  { path: "/designs/postcard/privacy", file: "designs/postcard/privacy/index.html", status: 200 },
  { path: "/", file: "index.html", status: 200 },
  // TribeTravel's Packages & pricing page (src/pricing/), linked from the gallery bar
  { path: "/packages", file: "packages/index.html", status: 200 },
  // The design gallery (src/lib/designs.ts), one design per package. Tribe Site: Window Seat, whose home page is /
  { path: "/designs/window-seat/destinations", file: "designs/window-seat/destinations/index.html", status: 200 },
  { path: "/designs/window-seat/about", file: "designs/window-seat/about/index.html", status: 200 },
  { path: "/designs/window-seat/quote", file: "designs/window-seat/quote/index.html", status: 200 },
  { path: "/designs/window-seat/contact", file: "designs/window-seat/contact/index.html", status: 200 },
  { path: "/designs/window-seat/privacy", file: "designs/window-seat/privacy/index.html", status: 200 },
  // Tribe Site Pro: Tamboti (was Living Map)
  { path: "/designs/living-map", file: "designs/living-map/index.html", status: 200 },
  { path: "/designs/living-map/destinations", file: "designs/living-map/destinations/index.html", status: 200 },
  { path: "/designs/living-map/destinations/okavango", file: "designs/living-map/destinations/okavango/index.html", status: 200 },
  { path: "/designs/living-map/destinations/sabi-sand", file: "designs/living-map/destinations/sabi-sand/index.html", status: 200 },
  { path: "/designs/living-map/destinations/serengeti", file: "designs/living-map/destinations/serengeti/index.html", status: 200 },
  { path: "/designs/living-map/destinations/amboseli", file: "designs/living-map/destinations/amboseli/index.html", status: 200 },
  { path: "/designs/living-map/destinations/namib", file: "designs/living-map/destinations/namib/index.html", status: 200 },
  { path: "/designs/living-map/destinations/zanzibar", file: "designs/living-map/destinations/zanzibar/index.html", status: 200 },
  { path: "/designs/living-map/departures", file: "designs/living-map/departures/index.html", status: 200 },
  { path: "/designs/living-map/book", file: "designs/living-map/book/index.html", status: 200 },
  { path: "/designs/living-map/specials", file: "designs/living-map/specials/index.html", status: 200 },
  { path: "/designs/living-map/about", file: "designs/living-map/about/index.html", status: 200 },
  { path: "/designs/living-map/reviews", file: "designs/living-map/reviews/index.html", status: 200 },
  { path: "/designs/living-map/contact", file: "designs/living-map/contact/index.html", status: 200 },
  { path: "/designs/living-map/privacy", file: "designs/living-map/privacy/index.html", status: 200 },
  // Business Platform: Atlas
  { path: "/designs/atlas", file: "designs/atlas/index.html", status: 200 },
  { path: "/designs/atlas/destinations", file: "designs/atlas/destinations/index.html", status: 200 },
  { path: "/designs/atlas/destinations/mauritius", file: "designs/atlas/destinations/mauritius/index.html", status: 200 },
  { path: "/designs/atlas/destinations/zanzibar", file: "designs/atlas/destinations/zanzibar/index.html", status: 200 },
  { path: "/designs/atlas/destinations/victoria-falls", file: "designs/atlas/destinations/victoria-falls/index.html", status: 200 },
  { path: "/designs/atlas/destinations/kruger", file: "designs/atlas/destinations/kruger/index.html", status: 200 },
  { path: "/designs/atlas/destinations/cape-town", file: "designs/atlas/destinations/cape-town/index.html", status: 200 },
  { path: "/designs/atlas/destinations/santorini", file: "designs/atlas/destinations/santorini/index.html", status: 200 },
  { path: "/designs/atlas/book", file: "designs/atlas/book/index.html", status: 200 },
  { path: "/designs/atlas/suppliers", file: "designs/atlas/suppliers/index.html", status: 200 },
  { path: "/designs/atlas/automation", file: "designs/atlas/automation/index.html", status: 200 },
  { path: "/designs/atlas/dashboard", file: "designs/atlas/dashboard/index.html", status: 200 },
  { path: "/designs/atlas/about", file: "designs/atlas/about/index.html", status: 200 },
  { path: "/designs/atlas/contact", file: "designs/atlas/contact/index.html", status: 200 },
  { path: "/designs/atlas/privacy", file: "designs/atlas/privacy/index.html", status: 200 },
  // Enterprise
  { path: "/designs/enterprise", file: "designs/enterprise/index.html", status: 200 },
  // The Enterprise design's other pages (src/designs/enterprise/content.ts lists the destinations and posts)
  { path: "/designs/enterprise/destinations", file: "designs/enterprise/destinations/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/mauritius", file: "designs/enterprise/destinations/mauritius/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/zanzibar", file: "designs/enterprise/destinations/zanzibar/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/victoria-falls", file: "designs/enterprise/destinations/victoria-falls/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/kruger", file: "designs/enterprise/destinations/kruger/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/cape-town", file: "designs/enterprise/destinations/cape-town/index.html", status: 200 },
  { path: "/designs/enterprise/destinations/santorini", file: "designs/enterprise/destinations/santorini/index.html", status: 200 },
  { path: "/designs/enterprise/gallery", file: "designs/enterprise/gallery/index.html", status: 200 },
  { path: "/designs/enterprise/about", file: "designs/enterprise/about/index.html", status: 200 },
  { path: "/designs/enterprise/news", file: "designs/enterprise/news/index.html", status: 200 },
  // One page for every post from Marketing > Blog in TribeTravel (?p=<slug>, read in the browser)
  { path: "/designs/enterprise/news/post", file: "designs/enterprise/news/post/index.html", status: 200 },
  { path: "/designs/enterprise/news/mauritius-in-winter", file: "designs/enterprise/news/mauritius-in-winter/index.html", status: 200 },
  { path: "/designs/enterprise/news/first-safari", file: "designs/enterprise/news/first-safari/index.html", status: 200 },
  { path: "/designs/enterprise/news/greek-islands-on-a-cruise", file: "designs/enterprise/news/greek-islands-on-a-cruise/index.html", status: 200 },
  { path: "/designs/enterprise/contact", file: "designs/enterprise/contact/index.html", status: 200 },
  { path: "/designs/enterprise/privacy", file: "designs/enterprise/privacy/index.html", status: 200 },
  // Any unknown path renders the not-found page; nginx serves it for 404s.
  { path: "/__not-found__", file: "404.html", status: 404 },
];

// sitemap.xml and robots.txt (2 Nov 2026, TribeTravel's SEO Agent): Google reads the sitemap to find every page.
// The site's address is VITE_SITE_URL if it's set, else what TribeTravel's feed says (seo.site_url, 3 Nov 2026, so nobody
// has to set it per site); the demo agency's site defaults to webdev.aifundi.io. Only the demo agency's site lists the design gallery; an agency's own site is its home page.
const SLUG = process.env.VITE_AGENCY_SLUG || "sunset-travel";
let SITE_URL = (process.env.VITE_SITE_URL || "").trim().replace(/\/$/, "");
const DEMO_SITE_URL = SLUG === "sunset-travel" ? "https://webdev.aifundi.io" : "";

function sitemapXml(siteUrl, slug, pages = PAGES, today = new Date().toISOString().slice(0, 10)) {
  const listed = pages.filter((p) => p.status === 200 && !p.path.endsWith("/news/post")
    && (slug === "sunset-travel" || p.path === "/" || p.feed));
  const urls = listed.map((p) => `  <url><loc>${siteUrl}${p.path}</loc><lastmod>${today}</lastmod>`
    + `<changefreq>${p.path === "/" || p.feed ? "weekly" : "monthly"}</changefreq></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

// A page for each of the agency's specials and their destinations (2 Nov 2026, SEO Agent phase 2), read from the same
// TribeTravel content feed the pages use (src/lib/site-content.ts). Every agency's sitemap lists them. Without the feed
// the build carries on with the fixed pages; a page the site can't find is skipped, never a failed build.
const TRIBETRAVEL_URL = (process.env.VITE_TRIBETRAVEL_URL || "https://tribetravel.io").replace(/\/$/, "");
const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** GET JSON with Node's https module: Cloudflare in front of TribeTravel refuses Node's fetch as a bot (as in site-content.ts). */
async function getJson(url) {
  const mod = url.startsWith("https:") ? await import("node:https") : await import("node:http");
  return new Promise((resolve, reject) => {
    const req = mod.get(url, { headers: { Accept: "application/json", "User-Agent": "TribeTravelSite/1.0 (+https://tribetravel.io)" }, timeout: 8000 }, (res) => {
      if ((res.statusCode ?? 500) >= 300) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (c) => (body += c));
      res.on("end", () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

function feedPages(payload) {
  const out = [];
  const add = (kind, slug) => {
    if (typeof slug === "string" && slug.length <= 100 && SAFE_SLUG.test(slug) && !out.some((x) => x.path === `/${kind}/${slug}`)) {
      out.push({ path: `/${kind}/${slug}`, file: `${kind}/${slug}/index.html`, status: 200, feed: true });
    }
  };
  for (const s of Array.isArray(payload?.featured) ? payload.featured : []) add("trips", s?.slug);
  for (const d of Array.isArray(payload?.destinations) ? payload.destinations : []) add("destinations", d?.slug);
  return out;
}

async function loadFeedPages() {
  const url = `${TRIBETRAVEL_URL}/api/site/${encodeURIComponent(SLUG)}/content`;
  try {
    const payload = await getJson(url);
    const own = String(payload?.seo?.site_url || "").replace(/\/$/, "");
    if (!SITE_URL && /^https:\/\/[^/\s]+$/.test(own)) SITE_URL = own;
    return feedPages(payload);
  } catch (e) {
    console.warn(`snapshot: no trip or destination pages (${e.message})`);
    return [];
  }
}

function robotsTxt(siteUrl) {
  return "User-agent: *\nAllow: /\n" + (siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : "");
}

const PORT = 4173;
const base = `http://127.0.0.1:${PORT}`;
const outDir = ".output/public";

const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
  stdio: ["ignore", "inherit", "inherit"],
});

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error("Built server did not start");
}

try {
  await waitForServer();
  const written = [];
  for (const page of [...PAGES, ...(await loadFeedPages())]) {
    const res = await fetch(base + page.path);
    if (page.feed && res.status !== 200) {
      console.warn(`snapshot: skipped ${page.path} (${res.status})`);
      continue;
    }
    if (res.status !== page.status) {
      throw new Error(`${page.path} returned ${res.status}, expected ${page.status}`);
    }
    written.push(page);
    const html = await res.text();
    const target = join(outDir, page.file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
    console.log(`snapshot: ${page.path} -> ${target} (${html.length} bytes)`);
  }
  SITE_URL = SITE_URL || DEMO_SITE_URL;
  await writeFile(join(outDir, "robots.txt"), robotsTxt(SITE_URL));
  if (SITE_URL) {
    await writeFile(join(outDir, "sitemap.xml"), sitemapXml(SITE_URL, SLUG, written));
    console.log(`snapshot: sitemap.xml and robots.txt for ${SITE_URL}`);
  } else {
    console.log("snapshot: no site address (VITE_SITE_URL or TribeTravel's feed), so no sitemap.xml (robots.txt allows everything)");
  }
} finally {
  server.kill();
}
