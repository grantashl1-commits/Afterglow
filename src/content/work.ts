// Case studies. Media lives in public/work/<slug>/ and is produced by
//   npm run glowup:capture -- <url> <slug> before|after
//   npm run glowup:import -- <slug>
//
// IMPORTANT: `consent` must be true (written permission from the client)
// before a case study shows on the production site. Without it, it still
// shows on local and preview builds, marked "Awaiting client consent".

export type Shot = { src: string; width: number; height: number };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  summary: string;
  consent: boolean;
  liveUrl?: string;
  /** Shown in the browser bar of screenshots. */
  domain: string;
  packageName?: string;
  before?: { desktop?: Shot; mobile?: Shot; note?: string };
  after: { desktop: Shot; mobile: Shot; desktopFull?: Shot; video?: string; mobileVideo?: string };
  /** Snapshots taken while we built it, oldest first. */
  timeline?: { label: string; note: string; desktop: Shot; mobile?: Shot }[];
  scores?: { label: string; before: number; after: number }[];
  highlights: string[];
  quote?: { text: string; author: string };
};

const shot = (src: string, width: number, height: number): Shot => ({ src, width, height });

export const caseStudies: CaseStudy[] = [
  {
    slug: "maker-build",
    client: "Maker Build",
    industry: "Award-winning residential builder",
    location: "Kinloch, Taupō",
    summary:
      "A family building company with six Master Builders awards and a website that didn't show it. We rebuilt it around their homes, their crew and their story, with every word and photo editable by the team.",
    consent: false,
    domain: "makerbuild.co.nz",
    packageName: "Full Rebuild",
    before: { note: "Before capture pending: run the capture on makerbuild.co.nz before the domain switches." },
    after: {
      desktop: shot("/work/maker-build/after/home-desktop-first.jpg", 2880, 1800),
      mobile: shot("/work/maker-build/after/home-mobile-first.jpg", 780, 1688),
      video: "/work/maker-build/after/home-desktop-scroll.mp4",
      mobileVideo: "/work/maker-build/after/home-mobile-scroll.mp4",
    },
    timeline: [
      { label: "First concept", note: "Drone film hero, warm gold accents and the client's existing photos, built before any payment.", desktop: shot("/work/maker-build/timeline/01-round-1-home-desktop.jpg", 1920, 1200) },
      { label: "Their own texture", note: "The charred-timber grain from their logo becomes the site's texture, and photos are matched to projects from their Facebook captions.", desktop: shot("/work/maker-build/timeline/02-round-1b-woodgrain-home-desktop.jpg", 1920, 1200) },
      { label: "Concrete + condensed type", note: "Round two: less hotel, more builder. Type matched to their logo, gold swapped for board-formed concrete, a new full-screen menu.", desktop: shot("/work/maker-build/timeline/03-round-2-home-desktop.jpg", 1920, 1200) },
      { label: "Projects showcase", note: "Project names in giant type, each home revealed in a gable-shaped window, a drag gallery and a map of Lake Taup\u014d.", desktop: shot("/work/maker-build/timeline/04-projects-projects-desktop.jpg", 1920, 1200) },
      { label: "Award-home film", note: "The homepage film re-cut from their Gold award-winning showhome.", desktop: shot("/work/maker-build/timeline/05-final-home-desktop.jpg", 1920, 1200) },
    ],
    highlights: [
      "Homepage film cut from their award-winning showhome",
      "Projects shown in a gable-shaped window that opens to full screen",
      "Charred-timber and concrete textures taken from their own logo and site photos",
      "Team, projects, awards and videos all editable by the client",
      "Contact form to their inbox, free nightly monitoring",
    ],
  },
];

export const isProduction = process.env.VERCEL_ENV === "production" || process.env.SITE_ENV === "production";

/** Case studies allowed on this build (consented only, in production). */
export const visibleCaseStudies = () => caseStudies.filter((c) => c.consent || !isProduction);
