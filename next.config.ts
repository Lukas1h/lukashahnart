import type { NextConfig } from "next";
import { AREAS } from "./lib/areas";

// Agent pages (personal portfolio links) live in the LeadFinder app, which
// serves them at r.lukashahn.media. These forward them so the link Lukas texts
// reads lukashahn.media/portfolio/<word>, the business's own domain. LeadFinder
// keeps its assets under /lf (its assetPrefix) so they don't collide with this
// site's /_next (Next.js multi-zones). Each path below is one the agent page
// loads: its JS/CSS/fonts, visit tracking, the vCard, listing and before/after
// photos, and its stock portfolio photos.
// AGENT_PAGES_ORIGIN=http://localhost:3000 in .env.local points local dev at a local LeadFinder.
const AGENT_PAGES = process.env.AGENT_PAGES_ORIGIN || "https://r.lukashahn.media";

const nextConfig: NextConfig = {
  // The home page's portfolio is the agent page's (LeadFinder public/agent-page/), optimized here.
  images: { remotePatterns: [{ protocol: "https", hostname: "r.lukashahn.media", pathname: "/agent-page/**" }] },

  async rewrites() {
    return [
      { source: "/portfolio/:slug", destination: `${AGENT_PAGES}/portfolio/:slug` },
      // The booking form (LeadFinder src/app/book) and its submit: agent pages,
      // area pages and this site's Book buttons all link to /book.
      { source: "/book", destination: `${AGENT_PAGES}/book` },
      { source: "/api/book", destination: `${AGENT_PAGES}/api/book` },
      { source: "/lf/:path+", destination: `${AGENT_PAGES}/lf/:path+` },
      { source: "/api/portfolio/:path+", destination: `${AGENT_PAGES}/api/portfolio/:path+` },
      { source: "/api/portfolio-image/:path+", destination: `${AGENT_PAGES}/api/portfolio-image/:path+` },
      { source: "/agent-page/:path+", destination: `${AGENT_PAGES}/agent-page/:path+` },
      // Public area pages for search (LeadFinder's lib/areaPages.ts; keep AREAS in sync with it).
      ...AREAS.map((a) => ({ source: `/${a}`, destination: `${AGENT_PAGES}/area/${a}` })),
      { source: "/api/area/:path+", destination: `${AGENT_PAGES}/api/area/:path+` },
      // Other verticals (roofing companies…): same pages, their own path and tracking/vCard API.
      { source: "/roofing/:slug", destination: `${AGENT_PAGES}/roofing/:slug` },
      { source: "/api/vertical/:path+", destination: `${AGENT_PAGES}/api/vertical/:path+` },
      { source: "/vertical/:path+", destination: `${AGENT_PAGES}/vertical/:path+` },
    ];
  },

  async redirects() {
    return [
      // The business moved from lukashahn.art to lukashahn.media (2026-11):
      // every old URL 301s to the same path on the new domain so Google
      // transfers rankings (Search Console's Change of Address needs this).
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?lukashahn\\.art" }],
        destination: "https://www.lukashahn.media/:path*",
        permanent: true,
      },
      {
        source: "/real-estate",
        destination: "/",
        permanent: true,
      },
      {
        source: "/r",
        destination: "/",
        permanent: false,
      },
      {
        source: "/c",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
