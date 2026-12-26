// locationSeo.js — on-page SEO (title, meta description, keywords, Open Graph, canonical, geo)
// for the 14 location pages. One entry per location, keyed by its route path in App.jsx.
//
// Used in two places:
//   1. HrmsLocation.jsx — sets the tags in the browser when the page opens.
//   2. vite.config.js   — writes a ready-made HTML file per location at build time
//                         (dist/<path>.html), so Google, WhatsApp, LinkedIn etc. see the
//                         right tags without running JavaScript.
//
// To change a location's SEO, edit its entry below. Nothing else needs to change.
// Plain JS only (no JSX, no imports) so vite.config.js can import it too.

export const SITE = "https://ngriffinpay.in";
export const SITE_NAME = "NGriffinPay";
export const DEFAULT_OG_IMAGE = "the-best-hrms-payroll-software.png";

// Office location (same for every page, from the on-page docs)
export const GEO = {
  region: "IN-KA",
  placename: "Girinagar, Bangalore",
  lat: "12.9416",
  lng: "77.5448",
};

// path: { area, title, description, keywords, image }
// Every location has its own title, description and keywords, matched to the businesses
// that page talks about. image = file name in public/images/ used for og:image.
export const LOCATION_SEO = {
  "/hr-payroll-software-bannerghatta-road-bangalore": {
    area: "Bannerghatta Road",
    title: "Bannerghatta Road HRMS & Payroll Software | NGriffinPay",
    description:
      "Payroll, attendance and leave for clinics, retail stores and offices on Bannerghatta Road. NGriffinPay automates salaries, payslips and PF, ESI & TDS.",
    keywords: "HRMS software Bannerghatta Road, payroll software Bannerghatta Road, HR software for clinics Bangalore, retail staff attendance software, payslip software Bannerghatta Road, small business payroll South Bangalore, NGriffinPay",
    image: "the-best-hrms-payroll-software.png",
  },
  "/hr-payroll-software-jp-nagar-bangalore": {
    area: "JP Nagar",
    title: "Payroll & HR Software for SMEs in JP Nagar | NGriffinPay",
    description:
      "Simple HRMS for JP Nagar SMEs, shops and service firms. Track attendance and leave, run monthly payroll and share payslips online with NGriffinPay.",
    keywords: "HR software JP Nagar, payroll software JP Nagar, SME HRMS JP Nagar Bangalore, attendance software for shops, online payslip software, leave management software JP Nagar, NGriffinPay",
    image: "hrms-payroll-software-jp-nagar.png",
  },
  "/hr-payroll-software-hsr-layout-bangalore": {
    area: "HSR Layout",
    title: "HRMS for Startups & SaaS Teams in HSR Layout | NGriffinPay",
    description:
      "Cloud HRMS for HSR Layout startups, SaaS firms and agencies. Onboarding, attendance, leave, payroll and employee self-service in one NGriffinPay app.",
    keywords: "startup HRMS HSR Layout, HR software for SaaS companies Bangalore, payroll software HSR Layout, employee onboarding software HSR Layout, employee self-service app, cloud HRMS for agencies, NGriffinPay",
    image: "hrms-payroll-software-hsr-layout.png",
  },
  "/hr-payroll-software-indranagar-bangalore": {
    area: "Indiranagar",
    title: "Indiranagar HR Software for Brands & Studios | NGriffinPay",
    description:
      "HR and payroll for Indiranagar restaurants, retail brands, studios and startups. Shift attendance, leave approvals and on-time salaries with NGriffinPay.",
    keywords: "HR software Indiranagar, payroll software Indiranagar, restaurant staff payroll software Bangalore, retail brand HRMS, shift attendance software Indiranagar, startup payroll Indiranagar, NGriffinPay",
    image: "hrms-payroll-software-indiranagar.png",
  },
  "/hr-payroll-software-kiadb-bangalore": {
    area: "KIADB",
    title: "Factory Payroll & HRMS for KIADB Units | NGriffinPay",
    description:
      "HRMS for KIADB factories and industrial units. Biometric attendance, shift and overtime pay, contract labour records and PF & ESI payroll with NGriffinPay.",
    keywords: "factory payroll software KIADB, HRMS for industrial units Bangalore, biometric attendance software KIADB, overtime calculation software, contract labour management software, PF ESI payroll for factories, NGriffinPay",
    image: "hrms-payroll-software-kiadb.png",
  },
  "/hr-payroll-software-basavanagudi-bangalore": {
    area: "Basavanagudi",
    title: "Spreadsheet-Free HR & Payroll in Basavanagudi | NGriffinPay",
    description:
      "Move Basavanagudi businesses, schools and family-run firms off spreadsheets. Staff records, attendance, leave, payroll and HR reports in one NGriffinPay.",
    keywords: "HR software Basavanagudi, payroll software Basavanagudi, school staff payroll software Bangalore, family business HRMS, replace Excel payroll, HR reports software Basavanagudi, NGriffinPay",
    image: "hrms-payroll-software-basavanagudi.png",
  },
  "/hr-payroll-software-nelamangala-bangalore": {
    area: "Nelamangala",
    title: "HRMS for Warehouses & Factories in Nelamangala | NGriffinPay",
    description:
      "Payroll and attendance for Nelamangala manufacturing, logistics and warehousing teams. GPS and biometric check-in, shifts and overtime with NGriffinPay.",
    keywords: "warehouse HRMS Nelamangala, logistics payroll software Bangalore, manufacturing HR software Nelamangala, GPS attendance for field staff, biometric attendance warehouse, shift and overtime software, NGriffinPay",
    image: "hrms-payroll-software-nelamangala.png",
  },
  "/hr-payroll-software-kormangala-bangalore": {
    area: "Koramangala",
    title: "Koramangala HR Software: Hiring to Exit | NGriffinPay",
    description:
      "Full employee lifecycle for Koramangala startups: hiring, onboarding, attendance, PF, ESI & TDS payroll, performance reviews and exits in NGriffinPay.",
    keywords: "startup HR software Koramangala, payroll software Koramangala, employee lifecycle management software, hiring and onboarding software Bangalore, performance management software Koramangala, full and final settlement software, NGriffinPay",
    image: "hrms-payroll-software-koramangala-1.jpg",
  },
  "/hr-payroll-software-whitefield-bangalore": {
    area: "Whitefield",
    title: "Cloud HRMS for IT & Tech Firms in Whitefield | NGriffinPay",
    description:
      "Enterprise cloud HR and payroll for Whitefield IT and tech firms: mixed workforces, 24/7 shifts, variable pay and multi-location dashboards. NGriffinPay.",
    keywords: "enterprise HRMS Whitefield, cloud HRMS for IT companies Bangalore, payroll software Whitefield, variable pay and bonus software, multi-location HR dashboard, EPIP Zone HR software, NGriffinPay",
    image: "hrms-payroll-software-whitefield.png",
  },
  "/hr-payroll-software-itpl-bangalore": {
    area: "ITPL",
    title: "HR & Payroll Software for ITPL Tech Parks | NGriffinPay",
    description:
      "HRMS for fast-moving tech teams in ITPL. Employee records, attendance, leave, payroll, payslips and HR reports in one NGriffinPay platform.",
    keywords: "HRMS ITPL Bangalore, payroll software ITPL, tech park HR software, IT company attendance software, payslip software for IT teams, HR reports software ITPL, NGriffinPay",
    image: "hrms-payroll-software-itpl.png",
  },
  "/hr-payroll-software-sarjapur-bangalore": {
    area: "Sarjapur",
    title: "Sarjapur Road HRMS for Growing Tech Teams | NGriffinPay",
    description:
      "HR and payroll for growing companies on the Sarjapur tech corridor. Attendance, leave, payroll, payslips and HR reports in one NGriffinPay platform.",
    keywords: "HRMS Sarjapur Road, payroll software Sarjapur, HR software Sarjapur Bangalore, growing company HRMS, attendance and leave software Sarjapur, tech corridor payroll software, NGriffinPay",
    image: "hrms-payroll-software-sarjapur-1.jpg",
  },
  "/hr-payroll-software-harohalli-bangalore": {
    area: "Harohalli",
    title: "Industrial HRMS & Payroll for Harohalli Units | NGriffinPay",
    description:
      "HRMS for Harohalli industrial units and plant workforces. Shift attendance, leave, statutory payroll, payslips and HR reports with NGriffinPay.",
    keywords: "HRMS Harohalli industrial area, industrial payroll software Harohalli, plant workforce attendance software, statutory payroll software Karnataka, HR software for manufacturing units, payslip software Harohalli, NGriffinPay",
    image: "hrms-payroll-software-harohalli.png",
  },
  "/hr-payroll-software-magadi-road-bangalore": {
    area: "Magadi Road",
    title: "Magadi Road HR & Payroll, West Bengaluru | NGriffinPay",
    description:
      "For offices, commercial firms and industrial units on Magadi Road, West Bengaluru: records, attendance, leave, payroll and HR reports in NGriffinPay.",
    keywords: "HR software Magadi Road, payroll software Magadi Road, HRMS West Bengaluru, commercial business payroll software, industrial unit HR software Bangalore, attendance software Magadi Road, NGriffinPay",
    image: "hrms-payroll-software-magadi-road.png",
  },
  "/hr-payroll-software-electronic-city-bangalore": {
    area: "Electronic City",
    title: "Payroll for 24/7 Tech Teams in Electronic City | NGriffinPay",
    description:
      "Automate night shift allowances, rotational rosters and contractor payouts for Electronic City startups, IT services and electronics plants. NGriffinPay.",
    keywords: "payroll software Electronic City, night shift allowance software, rotational roster software, contractor payout software Bangalore, HRMS Electronic City Phase 1 Phase 2, IT services payroll software, NGriffinPay",
    image: "hrms-payroll-software-electronic-city.png",
  },
};

// Every head tag for one location page, as plain objects:
//   { tag: "meta" | "link", attrs: {...} }
// key = the attribute that identifies the tag (so it can be found and replaced).
// imageExists (optional, build only): (fileName) => boolean — falls back to the default image if false.
export function seoTags(path, imageExists) {
  const s = LOCATION_SEO[path];
  if (!s) return null;
  const url = SITE + path;
  let file = s.image || DEFAULT_OG_IMAGE;
  if (imageExists && !imageExists(file)) file = DEFAULT_OG_IMAGE;
  const img = `${SITE}/images/${file}`;
  const m = (key, val, content) => ({ tag: "meta", key, attrs: { [key]: val, content } });

  return {
    title: s.title,
    tags: [
      m("name", "description", s.description),
      m("name", "keywords", s.keywords),
      m("name", "robots", "index, follow"),
      m("name", "googlebot", "index, follow"),
      m("name", "author", SITE_NAME),
      m("name", "publisher", SITE_NAME),
      m("name", "copyright", SITE_NAME),
      m("name", "language", "English"),
      m("name", "dc.title", s.title),
      m("name", "dc.description", s.description),
      { tag: "link", key: "rel", attrs: { rel: "canonical", href: url } },
      m("property", "og:type", "website"),
      m("property", "og:site_name", SITE_NAME),
      m("property", "og:locale", "en_IN"),
      m("property", "og:title", s.title),
      m("property", "og:description", s.description),
      m("property", "og:url", url),
      m("property", "og:image", img),
      m("property", "og:image:alt", `HRMS & payroll software in ${s.area}, Bangalore — NGriffinPay`),
      m("name", "twitter:card", "summary_large_image"),
      m("name", "twitter:title", s.title),
      m("name", "twitter:description", s.description),
      m("name", "twitter:image", img),
      m("name", "geo.region", GEO.region),
      m("name", "geo.placename", GEO.placename),
      m("name", "geo.position", `${GEO.lat};${GEO.lng}`),
      m("name", "ICBM", `${GEO.lat}, ${GEO.lng}`),
    ],
  };
}

// Browser only: applies the tags to <head>, returns a function that puts the old ones back.
export function applySeo(path) {
  const seo = seoTags(path);
  if (!seo || typeof document === "undefined") return () => {};
  const head = document.head;
  const undo = [];

  const prevTitle = document.title;
  document.title = seo.title;
  undo.push(() => (document.title = prevTitle));

  for (const { tag, key, attrs } of seo.tags) {
    const sel = `${tag}[${key}="${attrs[key]}"]`;
    let el = head.querySelector(sel);
    if (el) {
      const old = {};
      for (const a of Object.keys(attrs)) old[a] = el.getAttribute(a);
      for (const [a, v] of Object.entries(attrs)) el.setAttribute(a, v);
      const node = el;
      undo.push(() => {
        for (const [a, v] of Object.entries(old)) {
          if (v === null) node.removeAttribute(a);
          else node.setAttribute(a, v);
        }
      });
    } else {
      el = document.createElement(tag);
      for (const [a, v] of Object.entries(attrs)) el.setAttribute(a, v);
      head.appendChild(el);
      const node = el;
      undo.push(() => node.remove());
    }
  }
  return () => undo.reverse().forEach((f) => f());
}

// Build only: the same tags as an HTML string
const esc = (v) =>
  String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function seoHtml(path, imageExists) {
  const seo = seoTags(path, imageExists);
  if (!seo) return "";
  const lines = seo.tags.map(
    ({ tag, attrs }) =>
      `<${tag} ${Object.entries(attrs).map(([a, v]) => `${a}="${esc(v)}"`).join(" ")} />`
  );
  return { title: esc(seo.title), head: lines.join("\n    ") };
}
