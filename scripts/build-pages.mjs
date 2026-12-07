// Builds every page from content/*.html partials into the project root.
// Usage: node scripts/build-pages.mjs   (then node scripts/update-csp.mjs)
import fs from "fs";
import { PACKAGES, CARE, CUSTOM, PROJECTS, REVIEWS } from "../content/data.mjs";
const BASE = "https://www.cascadeventures.ca", ORG = "Cascade Ventures";
const OGALT = "Cascade Ventures logo: a mountain, lake and waterfall mark, with the tagline Get Found. Get Chosen. Grow.";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ul = (a, c = "chk") => `<ul class="${c}">${a.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const pkg = (p) => `<div class="pkg lift${p.wide ? " wide" : ""}"><h2 class="sm">${esc(p.name)}</h2><p>${esc(p.summary)}</p><p class="price">${p.price ? `<b>${esc(p.price)}</b>` : `<b class="tbc">Price to be confirmed</b>`}${p.unit ? `<span> ${esc(p.unit)}</span>` : ""}</p>${ul(p.includes)}${p.optional.length ? `<p class="opt">Optional</p>${ul(p.optional)}` : ""}<a class="btn${p.wide ? " ghost" : ""}" href="/contact?package=${encodeURIComponent(p.name)}">Request a quote</a></div>`;
const proj = (p) => `<article class="frame lift"><div class="bar"><i></i><i></i><i></i></div>${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.alt || "")}" width="${p.width || 600}" height="${p.height || 400}" loading="lazy" style="width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;object-position:${p.pos || "center"};display:block">` : `<div class="body" aria-hidden="true" style="min-height:9rem"><b class="h"></b><b></b><b class="s"></b></div>`}<div class="cap">${p.example ? `<span class="badge">Example layout · not a client project</span>` : p.demo ? `<span class="badge">Concept demo · not a client project</span>` : ""}<h2 class="sm">${esc(p.title)}</h2><p>${esc(p.summary)}</p>${p.url ? `<p><a class="btn ghost" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View demo<span class="vh"> of ${esc(p.title)} (opens in a new tab)</span></a></p>` : ""}</div></article>`;
const rev = (r) => `<figure class="rev lift"><blockquote>${esc(r.quote)}</blockquote><figcaption>${esc(r.name)}, ${esc(r.business)}</figcaption></figure>`;
const real = PROJECTS.some((p) => !p.example && !p.demo);
const hasDemo = PROJECTS.some((p) => p.demo);
const pjNote = real ? "" : hasDemo ? `<div class="note">These are concept demos we built to show what is possible. They are not commissioned client work. Real client projects will appear here once each client has approved how they are shown.</div>` : `<div class="note">Our portfolio is being developed. The layouts below are concept demonstrations of how projects will be presented. They are not commissioned client work. Real projects will appear here once the client has approved how they are shown.</div>`;

const P = (path, partial, title, desc, o = {}) => ({ path, partial, title, desc, ...o });
const PAGES = [
  P("/", "home", "Cascade Ventures | Web Design & Local SEO for Local Businesses", "Cascade Ventures builds professional websites and improves local search visibility for small businesses. Request a free visibility audit or a quote.", { home: true }),
  P("/services", "services", "Web Design, Automation, SEO & Branding Services | Cascade Ventures", "Website design, forms and scheduling, CRM setup, DM automation, Google review cards, SEO, email and SMS marketing, and logo and branding for local businesses, with no ranking guarantees.", { crumbs: [["Services"]] }),
  P("/website-design", "website-design", "Website Design for Local Businesses | Cascade Ventures", "Custom, mobile-first website design and development with clear quote and contact paths. See how Cascade Ventures builds websites for local businesses.", { crumbs: [["Services", "/services"], ["Website Design"]], service: ["Website design", "Website design and development for local businesses, including mobile-first design, redesign, conversion-focused layouts, performance optimization and optional maintenance."] }),
  P("/seo-services", "seo-services", "Local SEO & Technical SEO Services | Cascade Ventures", "Local SEO, technical SEO and Google Business Profile support to help local businesses be found in relevant searches. No guaranteed rankings.", { crumbs: [["Services", "/services"], ["SEO Services"]], service: ["Local SEO", "Local SEO, technical SEO, on-page optimization and Google Business Profile support for local businesses."] }),
  P("/pricing", "pricing", "Website & SEO Packages | Cascade Ventures", "Website design, local SEO and digital presence packages from Cascade Ventures. Request a written quote based on your needs.", { crumbs: [["Pricing"]] }),
  P("/visibility-audit", "visibility-audit", "Free Online Visibility Audit | Cascade Ventures", "Request a free review of your website and local search presence. A person reviews your business and sends a plain-language summary.", { crumbs: [["Free Visibility Audit"]] }),
  P("/projects", "projects", "Projects & Concept Demonstrations | Cascade Ventures", "Project gallery for Cascade Ventures. Concept layouts are demonstrations, not client work. Real projects appear once clients approve them.", { crumbs: [["Projects"]] }),
  P("/reviews", "reviews", "Client Reviews | Cascade Ventures", "Client reviews will be published here with permission. None have been added yet.", { crumbs: [["Reviews"]], noindex: true }),
  P("/about", "about", "About Cascade Ventures | Local Web Design & SEO Partner", "Cascade Ventures is a digital growth partner helping local businesses build a credible online presence and turn visitors into inquiries.", { crumbs: [["About"]] }),
  P("/contact", "contact", "Contact & Quote Request | Cascade Ventures", "Request a quote from Cascade Ventures. Tell us about your business and what you need, and we will follow up.", { crumbs: [["Contact"]] }),
  P("/privacy", "privacy", "Privacy Policy (Draft) | Cascade Ventures", "Draft privacy policy for Cascade Ventures, explaining what information this website collects and how it is used.", { crumbs: [["Privacy Policy"]], noindex: true }),
  P("/terms", "terms", "Website Terms and Conditions (Draft) | Cascade Ventures", "Draft website terms and conditions for Cascade Ventures, including the notice that search results are not guaranteed.", { crumbs: [["Terms and Conditions"]], noindex: true }),
  P("/refunds", "refunds", "Refund and Cancellation Policy (Draft) | Cascade Ventures", "Draft refund and cancellation policy template for Cascade Ventures. Terms are yet to be confirmed.", { crumbs: [["Refund and Cancellation Policy"]], noindex: true }),
];
const NAV = [["/website-design", "Website Design"], ["/services", "Services"], ["/pricing", "Pricing"], ["/projects", "Projects"], ["/about", "About"], ["/visibility-audit", "Free Audit"]];
const FOOT = [["/services", "Services"], ["/website-design", "Website Design"], ["/seo-services", "SEO Services"], ["/pricing", "Pricing"], ["/visibility-audit", "Free Audit"], ["/projects", "Projects"], ["/reviews", "Reviews"], ["/about", "About"], ["/contact", "Contact"]];
const url = (p) => BASE + (p === "/" ? "/" : p);

function jsonld(pg) {
  const g = [];
  if (pg.home) {
    g.push({ "@type": "Organization", "@id": BASE + "/#organization", name: ORG, url: BASE + "/", logo: BASE + "/assets/logo-512.png", description: "Professional websites and digital visibility solutions designed to help local businesses compete and grow." });
    g.push({ "@type": "WebSite", "@id": BASE + "/#website", name: ORG, url: BASE + "/", publisher: { "@id": BASE + "/#organization" } });
  }
  if (pg.crumbs) {
    const items = [["Home", "/"], ...pg.crumbs.map((c) => [c[0], c[1] || pg.path])];
    g.push({ "@type": "BreadcrumbList", itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: url(c[1]) })) });
  }
  if (pg.service) g.push({ "@type": "Service", name: pg.service[0], description: pg.service[1], url: url(pg.path), provider: { "@type": "Organization", name: ORG, url: BASE + "/" } });
  return g.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g })}</script>\n` : "";
}
function crumbs(pg) {
  if (!pg.crumbs) return "";
  const items = [["Home", "/"], ...pg.crumbs];
  return `<div class="wrap crumbs-wrap"><nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(c[0])}</li>` : `<li><a href="${c[1]}">${esc(c[0])}</a></li>`)).join("")}</ol></nav></div>\n`;
}
function heroMedia() {
  const has = (f) => fs.existsSync("assets/" + f);
  const vid = has("hero.mp4") || has("hero.webm");
  const img = ["hero.webp", "hero.jpg"].find(has);
  if (!vid && !img) return "";
  const alt = process.env.HERO_ALT || "";
  if (vid) {
    const poster = img ? ` poster="/assets/${img}"` : "";
    const src = (has("hero.webm") ? '<source src="/assets/hero.webm" type="video/webm">' : "") + (has("hero.mp4") ? '<source src="/assets/hero.mp4" type="video/mp4">' : "");
    return `<figure class="hero-media"><video autoplay muted loop playsinline preload="metadata"${poster} aria-hidden="true">${src}</video></figure>`;
  }
  return `<figure class="hero-media"><img src="/assets/${img}" alt="${alt}" width="900" height="1100" fetchpriority="high"></figure>`;
}
const HM = heroMedia();
function page(pg, body) {
  const u = url(pg.path), t = esc(pg.title), d = esc(pg.desc);
  const nav = NAV.map(([h, l]) => `<li><a href="${h}"${h === pg.path ? ' aria-current="page"' : ""}>${l}</a></li>`).join("");
  const foot = FOOT.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="robots" content="${pg.noindex ? "noindex, follow" : "index, follow"}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${ORG}">
<meta property="og:locale" content="en_CA">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${BASE}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OGALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${BASE}/assets/og-image.png">
<meta name="twitter:image:alt" content="${esc(OGALT)}">
<meta name="theme-color" content="#101C2C">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&amp;family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,500;12..96,600;12..96,700&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
${jsonld(pg)}</head>
<body${pg.path === "/" ? ' class="home"' : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="consent" id="consent" role="region" aria-label="Analytics choice" hidden><p>We would like to use analytics to understand how the site is used. Nothing loads unless you accept.</p><button class="btn" id="c-yes" type="button">Accept analytics</button><button class="btn ghost" id="c-no" type="button">Decline</button></div>
<header class="top"><div class="wrap">
<a class="logo" href="/" aria-label="Cascade Ventures home"><i aria-hidden="true"></i><b style="font-weight:inherit">Cascade <span>Ventures</span></b></a>
<button class="menu" aria-expanded="false" aria-controls="nl">Menu</button>
<nav aria-label="Main"><ul id="nl">
${nav}<li><a class="btn" style="padding:.55rem 1.1rem" href="/contact">Get a quote</a></li>
</ul></nav></div></header>
<main id="main" tabindex="-1">
${crumbs(pg)}${body}
</main>
<footer><div class="wrap"><div><a class="logo" href="/" aria-label="Cascade Ventures home"><i aria-hidden="true"></i><b style="font-weight:inherit">Cascade <span>Ventures</span></b></a><p style="margin-top:.8rem">Get Found. Get Chosen. Grow.</p></div>
<ul class="cols">${foot}</ul>
<p style="width:100%;font-size:.8rem;margin:0">© <span id="yr">2026</span> Cascade Ventures. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/refunds">Refunds</a> (drafts pending legal review)</p></div></footer>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
const ICONS = {
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4h-4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  bolt: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
};
const icon = (k) => `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg></span>`;
const min = (h) => h.replace(/<!--[\s\S]*?-->/g, "").replace(/\n\s*/g, "");
let n = 0;
for (const pg of PAGES) {
  let b = fs.readFileSync(`content/${pg.partial}.html`, "utf8");
  b = b.replace("<!--HERO-->", HM);
  if (!b.includes('class="hero"')) {
    const m = b.match(/^<section(?![^>]*class=)([^>]*)>([\s\S]*?)<\/section>/);
    const V = { "/services": "px1", "/website-design": "px2", "/seo-services": "px3 flip", "/pricing": "px4", "/projects": "px5 flip", "/reviews": "px1 flip", "/about": "px3", "/contact": "px2", "/visibility-audit": "px4", "/privacy": "px1", "/terms": "px3", "/refunds": "px2" };
    const v = V[pg.path] || "px1";
    if (m && !m[2].includes("<form")) b = b.replace("<section", `<section class="pagehead ${v}"`);
    else if (pg.path !== "/") b = `<div class="strip ${v}" aria-hidden="true"></div>\n` + b;
  }
  if (HM) b = b.replace('class="wrap grid"', 'class="wrap grid hasmedia"');
  b = b.replace(/\{\{icon:(\w+)\}\}/g, (m, k) => icon(k));
  b = b.replace("<!--PKGS-->", [...PACKAGES, CARE].map(pkg).join("")).replace("<!--CUSTOM-->", CUSTOM.map((i) => `<li>${esc(i)}</li>`).join("")).replace("<!--PROJECTS-->", PROJECTS.map(proj).join("")).replace("<!--PJNOTE-->", pjNote).replace("<!--REVIEWS-->", REVIEWS.map(rev).join(""));
  if (REVIEWS.length) b = b.replace(/<!--EMPTY-->[\s\S]*<!--\/EMPTY-->/, "");
  b = b.replace(/<!--\/?EMPTY-->/g, "");
  fs.writeFileSync(pg.path === "/" ? "index.html" : pg.path.slice(1) + ".html", min(page(pg, b))); n++;
}
fs.writeFileSync("404.html", min(page({ path: "/404", noindex: true, title: "Page Not Found | Cascade Ventures", desc: "The page you were looking for could not be found." }, `<section><div class="wrap"><span class="eyebrow">404</span><h1>We couldn’t find that page.</h1><p>The link may be out of date. Try one of these instead.</p><div class="btns"><a class="btn" href="/">Go to the homepage</a><a class="btn ghost" href="/contact">Contact us</a></div></div></section>`)));
const day = new Date().toISOString().slice(0, 10);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter((p) => !p.noindex).map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${BASE}/sitemap.xml\n`);
console.log(`Built ${n} pages + 404.html, sitemap.xml (${PAGES.filter((p) => !p.noindex).length} URLs), robots.txt`);
