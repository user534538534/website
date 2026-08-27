// ============================================================
//  Dental Harmony Clinic — static site generator
//  Run:  node build/build.mjs
// ============================================================
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, BIZ, SERVICES, AREAS, POSTS } from "./data.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p, html) => {
  const full = resolve(ROOT, p);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html.trimStart() + "\n");
};

// depth-aware helpers -------------------------------------------------
// pathDepth = number of "../" needed to reach site root
const rel = (depth, p) => "../".repeat(depth) + p;
const abs = (p) => `${BASE}/${p}`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s) => esc(s).replace(/"/g, "&quot;");

// ---- inline line-art icons (hero pillars & misc) ---------------------
const svg = (vb, body) =>
  `<svg class="ico" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

const ICONS = {
  // Γομφίος — οδοντιατρική
  tooth: svg(
    "0 0 38 44",
    `<path d="M19 7c-3.4 0-5.3-3.5-9.2-3.5C5.3 3.5 2.5 7.4 2.5 12.4c0 4.7 1.7 7.5 2.6 11 .8 3.5 1 7.5 1.7 11.2.5 2.7 1.2 4.4 2.8 4.4 1.8 0 2.5-2 3-5 .6-3.4.9-8 6.4-8s5.8 4.6 6.4 8c.5 3 1.2 5 3 5 1.6 0 2.3-1.7 2.8-4.4.7-3.7.9-7.7 1.7-11.2.9-3.5 2.6-6.3 2.6-11 0-5-2.8-8.9-7.3-8.9C24.3 3.5 22.4 7 19 7Z"/>`
  ),
  // Προφίλ προσώπου — αισθητική ιατρική.
  // Ιχνηλατημένο από το μισό πρόσωπο μέσα στο δόντι του λογοτύπου (assets/logo-mark.png),
  // ώστε να είναι ακριβώς η ίδια γραμμή· γεμάτο σχήμα, όχι stroke.
  face: `<svg class="ico" viewBox="0 0 17.81 44" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12.35 43.18C12.45 41.93 11.98 40.03 11.32 39.04C10.96 38.52 10.9 38.22 11.08 37.91C11.19 37.72 11.3 37.64 12.05 37.22C12.76 36.83 12.85 36.68 12.85 35.91C12.85 35.29 12.79 35.13 12.53 34.91C12.29 34.72 11.71 34.48 11.26 34.39C10.69 34.28 10.67 34.27 10.71 34.23C10.74 34.21 10.86 34.16 11.0 34.12C11.62 33.91 12.2 33.61 12.42 33.38C12.63 33.16 12.67 32.94 12.64 32.19C12.62 31.41 12.6 31.37 12.22 30.81C11.85 30.27 11.21 28.96 11.21 28.73C11.21 28.37 11.74 27.74 12.31 27.42C12.48 27.32 12.76 27.14 12.91 27.01C13.07 26.88 13.37 26.68 13.57 26.56C13.92 26.36 14.54 25.78 14.76 25.45C14.94 25.16 15.03 23.99 14.91 23.42C14.77 22.77 13.47 21.43 12.46 20.89C11.84 20.55 11.31 20.25 11.1 20.08C10.99 20.0 10.71 19.83 10.47 19.7C10.23 19.58 9.93 19.39 9.8 19.28C9.66 19.17 9.38 18.97 9.17 18.84C8.28 18.25 7.54 17.65 7.04 17.08C5.95 15.84 4.91 14.02 4.6 12.83C4.56 12.67 4.47 12.36 4.41 12.15C4.2 11.5 4.15 11.03 3.96 8.21C3.92 7.63 3.88 7.44 3.67 6.92C3.59 6.73 3.52 6.46 3.5 6.31C3.36 5.1 2.97 4.1 1.98 2.4C1.77 2.05 1.39 1.55 0.89 1.0C0.44 0.51 0.43 0.47 0.68 0.51C1.49 0.64 3.24 2.04 3.79 2.99C3.92 3.22 4.1 3.53 4.21 3.68C4.31 3.83 4.39 3.96 4.39 3.98C4.39 4.03 4.82 4.99 4.96 5.25C5.14 5.59 5.36 6.43 5.49 7.3C5.55 7.67 5.65 8.19 5.72 8.46C5.83 8.94 5.86 9.12 5.97 10.27C6.02 10.76 6.19 11.68 6.32 12.22C6.35 12.34 6.44 12.57 6.51 12.74C6.59 12.91 6.68 13.17 6.72 13.32C6.83 13.68 7.04 14.14 7.21 14.39C7.29 14.51 7.43 14.74 7.52 14.91C7.61 15.08 7.76 15.32 7.84 15.44C7.93 15.56 8.1 15.81 8.22 15.99C8.75 16.79 10.63 18.6 11.52 19.16C11.6 19.21 11.83 19.38 12.03 19.53C12.44 19.85 13.45 20.52 13.79 20.7C13.92 20.76 14.15 20.92 14.31 21.06C14.47 21.19 14.7 21.36 14.83 21.42C15.21 21.63 15.53 21.87 16.08 22.38C17.65 23.83 17.66 24.81 16.12 25.95C15.81 26.18 15.43 26.48 15.27 26.63C15.11 26.77 14.8 27.02 14.58 27.18C13.33 28.07 12.99 28.8 13.18 30.22C13.26 30.83 13.46 31.19 14.41 32.45C15.07 33.33 15.16 33.47 15.22 33.67C15.4 34.24 15.15 34.58 14.22 35.08C13.37 35.53 13.16 35.83 13.19 36.61C13.21 37.21 13.31 37.38 13.86 37.78C14.42 38.17 14.94 38.67 15.06 38.91C15.19 39.19 15.14 39.45 14.78 40.28C14.64 40.61 14.5 40.96 14.47 41.05C14.45 41.15 14.34 41.49 14.23 41.82C14.06 42.33 14.03 42.5 14.01 42.96L13.99 43.5L13.15 43.5L12.32 43.5L12.35 43.18Z"/></svg>`,
  // Δείκτης τοποθεσίας
  pin: `<svg class="ico-pin" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.2a7 7 0 0 0-7 7c0 5 7 12.6 7 12.6s7-7.6 7-12.6a7 7 0 0 0-7-7Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"/></svg>`,
  // Βέλος κύλισης
  arrowDown: `<svg class="ico-arrow" viewBox="0 0 16 34" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 2v29M2.5 25.5 8 31.5l5.5-6"/></svg>`,
};

// ---- structured data: the clinic (LocalBusiness / Dentist) ----------
const clinicLD = {
  "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
  "@id": `${BASE}/#clinic`,
  name: BIZ.name,
  alternateName: BIZ.legalName,
  slogan: BIZ.tagline,
  url: BASE + "/",
  telephone: BIZ.phoneIntl,
  email: BIZ.email,
  image: abs("assets/logo.jpg"),
  logo: abs("assets/logo.jpg"),
  priceRange: "€€",
  currenciesAccepted: "EUR",
  address: {
    "@type": "PostalAddress",
    streetAddress: BIZ.street,
    addressLocality: BIZ.area,
    addressRegion: BIZ.city,
    postalCode: BIZ.postal,
    addressCountry: BIZ.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: BIZ.lat, longitude: BIZ.lng },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(BIZ.street + ", " + BIZ.area + " " + BIZ.postal)}`,
  areaServed: ["Σίνδος", "Θεσσαλονίκη", "Διαβατά", "Καλοχώρι", "Ιωνία", "Εύοσμος", "Δήμος Δέλτα"],
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00", closes: "21:00",
  }],
  sameAs: [BIZ.instagram, BIZ.tiktok, BIZ.facebook],
  founder: {
    "@type": "Person",
    name: BIZ.doctor,
    jobTitle: BIZ.role,
    alumniOf: "Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (ΑΠΘ)",
  },
};

const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

const breadcrumbLD = (depth, trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: t.path ? abs(t.path) : undefined,
  })),
});

const faqLD = (faq) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

// ---- <head> ---------------------------------------------------------
function head({ depth, title, desc, canonical, keywords, ld = [], image = "assets/logo.jpg", type = "website" }) {
  const r = (p) => rel(depth, p);
  const ldTags = ld.map(jsonLd).join("\n  ");
  return `
<!DOCTYPE html>
<html lang="el">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${attr(desc)}" />
  ${keywords ? `<meta name="keywords" content="${attr(keywords)}" />` : ""}
  <meta name="author" content="${attr(BIZ.legalName)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#f3e8dd" />
  <link rel="canonical" href="${abs(canonical)}" />

  <meta property="og:site_name" content="${attr(BIZ.name)}" />
  <meta property="og:locale" content="el_GR" />
  <meta property="og:type" content="${type}" />
  <meta property="og:title" content="${attr(title)}" />
  <meta property="og:description" content="${attr(desc)}" />
  <meta property="og:url" content="${abs(canonical)}" />
  <meta property="og:image" content="${abs(image)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${attr(title)}" />
  <meta name="twitter:description" content="${attr(desc)}" />
  <meta name="twitter:image" content="${abs(image)}" />

  <link rel="icon" type="image/png" href="${r("assets/logo.png")}" />
  <link rel="apple-touch-icon" href="${r("assets/logo.png")}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preconnect" href="https://assets.calendly.com" />
  <link rel="dns-prefetch" href="https://calendly.com" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${r("styles.css")}" />
  ${ldTags ? "\n  " + ldTags : ""}
</head>
<body data-calendly="${attr(BIZ.calendly)}">`;
}

// ---- header ---------------------------------------------------------
function header(depth, active = "") {
  const r = (p) => rel(depth, p);
  const on = (k) => (active === k ? ' aria-current="page"' : "");
  const svcLinks = SERVICES.map(
    (s) => `<li><a href="${r("ypiresies/" + s.slug + ".html")}">${esc(s.nav)}</a></li>`
  ).join("\n            ");
  return `
  <a class="skip-link" href="#main">Μετάβαση στο περιεχόμενο</a>
  <header class="site-header${active === "home" ? " site-header--home" : ""}" id="top">
    <nav class="nav container" aria-label="Κύρια πλοήγηση">
      <a href="${r("index.html")}" class="brand" aria-label="${attr(BIZ.name)} — Αρχική">
        <img src="${r("assets/logo.png")}" alt="${attr(BIZ.name)}" class="brand-logo" width="180" height="120" />
      </a>
      <button class="nav-toggle" aria-label="Άνοιγμα μενού" aria-expanded="false"><span></span><span></span><span></span></button>
      <ul class="nav-links">
        <li><a href="${r("index.html")}"${on("home")}>Αρχική</a></li>
        <li><a href="${r("i-giatros.html")}"${on("about")}>Η Γιατρός</a></li>
        <li class="has-sub">
          <a href="${r("ypiresies/index.html")}"${on("services")}>Υπηρεσίες</a>
          <ul class="sub">
            ${svcLinks}
          </ul>
        </li>
        <li><a href="${r("blog/index.html")}"${on("blog")}>Blog</a></li>
        <li><a href="${r("epikoinonia.html")}"${on("contact")}>Επικοινωνία</a></li>
        <li><a href="${r("epikoinonia.html")}#booking" class="btn btn-nav" data-calendly>Ραντεβού</a></li>
      </ul>
    </nav>
  </header>`;
}

// ---- breadcrumb visual ---------------------------------------------
function crumbs(depth, trail) {
  const r = (p) => rel(depth, p);
  const items = trail
    .map((t, i) =>
      i === trail.length - 1
        ? `<span aria-current="page">${esc(t.name)}</span>`
        : `<a href="${r(t.rel)}">${esc(t.name)}</a><span class="sep">/</span>`
    )
    .join(" ");
  return `<nav class="crumbs container" aria-label="Breadcrumb">${items}</nav>`;
}

// ---- CTA band -------------------------------------------------------
function ctaBand(depth) {
  const r = (p) => rel(depth, p);
  return `
  <section class="cta-band">
    <div class="container cta-inner">
      <div>
        <p class="eyebrow">Κλείστε το ραντεβού σας</p>
        <h2 class="cta-title">Το χαμόγελό σας, στα καλύτερα χέρια.</h2>
        <p class="cta-sub">Λειτουργούμε κατόπιν ραντεβού — επικοινωνήστε μαζί μας σήμερα.</p>
      </div>
      <div class="cta-actions">
        <a href="${r("epikoinonia.html")}#booking" class="btn btn-primary" data-calendly>Κλείστε Ραντεβού</a>
        <a href="tel:${BIZ.phoneIntl}" class="btn btn-ghost">Καλέστε ${esc(BIZ.phoneDisplay)}</a>
        <a href="${r("epikoinonia.html")}" class="btn btn-ghost">Στοιχεία Επικοινωνίας</a>
      </div>
    </div>
  </section>`;
}

// ---- footer ---------------------------------------------------------
function footer(depth) {
  const r = (p) => rel(depth, p);
  const svcCols = SERVICES.map(
    (s) => `<a href="${r("ypiresies/" + s.slug + ".html")}">${esc(s.nav)}</a>`
  ).join("\n          ");
  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <img src="${r("assets/logo.png")}" alt="${attr(BIZ.name)}" class="footer-logo" width="180" height="120" />
        <p class="footer-tag">${esc(BIZ.tagline)}</p>
        <p class="footer-addr">
          ${esc(BIZ.street)}, ${esc(BIZ.area)}<br />
          ${esc(BIZ.city)}, Τ.Κ. ${esc(BIZ.postal)}
        </p>
        <div class="footer-social">
          <a href="${BIZ.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
          <a href="${BIZ.tiktok}" target="_blank" rel="noopener noreferrer" aria-label="TikTok">TikTok</a>
          <a href="${BIZ.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
        </div>
      </div>

      <div class="footer-col">
        <h3>Υπηρεσίες</h3>
        <nav aria-label="Υπηρεσίες" class="footer-links">
          ${svcCols}
        </nav>
      </div>

      <div class="footer-col">
        <h3>Εξερεύνηση</h3>
        <nav aria-label="Πλοήγηση" class="footer-links">
          <a href="${r("index.html")}">Αρχική</a>
          <a href="${r("i-giatros.html")}">Η Γιατρός</a>
          <a href="${r("ypiresies/index.html")}">Όλες οι Υπηρεσίες</a>
          <a href="${r("blog/index.html")}">Blog</a>
          <a href="${r("epikoinonia.html")}">Επικοινωνία</a>
        </nav>
      </div>

      <div class="footer-col">
        <h3>Επικοινωνία</h3>
        <nav aria-label="Επικοινωνία" class="footer-links">
          <a href="tel:${BIZ.phoneIntl}">${esc(BIZ.phoneDisplay)}</a>
          <a href="mailto:${BIZ.email}">${esc(BIZ.email)}</a>
        </nav>
        <p class="footer-hours">${esc(BIZ.hours)}</p>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copy">© <span id="year">2026</span> ${esc(BIZ.legalName)}. Με επιφύλαξη παντός δικαιώματος.</p>
      <p class="cb-credit">Made by <a href="https://clinicbrain.gr/?utm_source=client-site&amp;utm_medium=footer&amp;utm_campaign=made-by" target="_blank" rel="noopener noreferrer">CLINICBRAIN</a></p>
    </div>

    <p class="footer-areas">
      Εξυπηρετούμε: ${AREAS.map((a) => `<a href="${r("perioches/" + a.slug + ".html")}">${esc(a.name)}</a>`).join(" <span aria-hidden=\"true\">·</span> ")}
    </p>
  </footer>
  <script src="${r("main.js")}" defer></script>
</body>
</html>`;
}

// ====================================================================
//  PAGE: HOME
// ====================================================================
function pageHome() {
  const depth = 0;
  const r = (p) => rel(depth, p);
  const svcCards = SERVICES.map(
    (s, i) => `
        <a class="svc reveal" href="${r("ypiresies/" + s.slug + ".html")}">
          <span class="svc-icon" aria-hidden="true">${s.icon}</span>
          <span class="svc-num">${String(i + 1).padStart(2, "0")}</span>
          <h3>${esc(s.h1)}</h3>
          <p>${esc(s.lead)}</p>
          <span class="svc-more">Μάθετε περισσότερα →</span>
        </a>`
  ).join("");

  const ld = [
    { "@context": "https://schema.org", ...clinicLD },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: BIZ.name,
      url: BASE + "/",
      inLanguage: "el",
    },
    breadcrumbLD(depth, [{ name: "Αρχική", path: "index.html" }]),
  ];

  return head({
    depth,
    title: `Οδοντίατρος Σίνδος Θεσσαλονίκη | Dental Harmony Clinic — Δρ. Μ. Δήμου`,
    desc: `Dental Harmony Clinic — Δρ. Μαγδαληνή Δήμου, Χειρουργός Οδοντίατρος στη Σίνδο Θεσσαλονίκης. Αισθητική & αποκαταστατική οδοντιατρική, οδοντικά εμφυτεύματα, διαφανείς νάρθηκες, αισθητική προσώπου. Κατόπιν ραντεβού.`,
    canonical: "index.html",
    keywords: "οδοντίατρος Σίνδος, οδοντίατρος Θεσσαλονίκη, αισθητική οδοντιατρική, οδοντικά εμφυτεύματα, όψεις πορσελάνης, διαφανείς νάρθηκες, λεύκανση δοντιών, αισθητική προσώπου, Δρ Μαγδαληνή Δήμου",
    ld,
  }) +
    header(depth, "home") +
    `
  <main id="main">
    <section class="hero" id="hero">
      <div class="hero-inner container">
        <img class="hero-logo reveal" src="${r("assets/logo-mark.png")}" alt="${attr(BIZ.name)} — Where Science Meets Art" width="514" height="514" fetchpriority="high" />
        <h1 class="hero-title reveal">Dental Harmony<span class="hero-title-sub">Clinic</span></h1>
        <p class="hero-tagline reveal">Where Science Meets <em>Art.</em></p>
        <ul class="hero-pillars reveal">
          <li>${ICONS.tooth}<span>Οδοντιατρική</span></li>
          <li>${ICONS.face}<span>Αισθητική Ιατρική</span></li>
          <li><img class="ico ico-mark" src="${r("assets/icon-harmony.png")}" alt="" width="226" height="230" aria-hidden="true" /><span>Ολιστική Αντιμετώπιση</span></li>
        </ul>
        <p class="hero-lead reveal">Συνδυάζουμε την επιστημονική τεκμηρίωση με την αισθητική προσέγγιση — για ένα <em>χαμόγελο</em> υγιές, λειτουργικό και <em>αρμονικό</em>.</p>
        <div class="hero-actions reveal">
          <a href="${r("epikoinonia.html")}#booking" class="btn btn-primary" data-calendly>Κλείστε Ραντεβού</a>
          <a href="${r("ypiresies/index.html")}" class="btn btn-ghost">Οι Υπηρεσίες μας</a>
        </div>
        <a class="hero-scroll" href="#about" aria-label="Μετάβαση στην επόμενη ενότητα"><span class="hero-mouse" aria-hidden="true"></span>${ICONS.arrowDown}</a>
        <p class="hero-loc">${ICONS.pin}<span>${esc(BIZ.area)}, ${esc(BIZ.city)}ς</span></p>
      </div>
    </section>

    <div class="strip" aria-hidden="true">
      <div class="strip-track">
        <span>Αισθητική Οδοντιατρική</span><span class="dot">•</span>
        <span>Ψηφιακή Εμφυτευματολογία</span><span class="dot">•</span>
        <span>Αισθητική Προσώπου</span><span class="dot">•</span>
        <span>Εξατομικευμένη Φροντίδα</span><span class="dot">•</span>
        <span>Αισθητική Οδοντιατρική</span><span class="dot">•</span>
        <span>Ψηφιακή Εμφυτευματολογία</span><span class="dot">•</span>
        <span>Αισθητική Προσώπου</span><span class="dot">•</span>
        <span>Εξατομικευμένη Φροντίδα</span><span class="dot">•</span>
      </div>
    </div>

    <section class="about" id="about">
      <div class="container about-grid">
        <div class="about-media reveal">
          <img src="${r("assets/dr-dimou.jpg")}" alt="Δρ. Μαγδαληνή Δήμου, Χειρουργός Οδοντίατρος — Dental Harmony Clinic, Σίνδος Θεσσαλονίκης" width="984" height="1050" />
        </div>
        <div class="about-copy">
          <p class="eyebrow reveal">Η Γιατρός</p>
          <h2 class="section-title reveal">Δρ. Μαγδαληνή Δήμου</h2>
          <p class="about-role reveal">Χειρουργός Οδοντίατρος</p>
          <p class="reveal">Απόφοιτη της Οδοντιατρικής Σχολής του Αριστοτελείου Πανεπιστημίου Θεσσαλονίκης (ΑΠΘ), με ιδιαίτερο ενδιαφέρον στην αισθητική και αποκαταστατική οδοντιατρική, την ψηφιακή εμφυτευματολογία και την αισθητική ιατρική.</p>
          <p class="reveal">Με μετεκπαίδευση στην ψηφιακή εμφυτευματολογία και τη χειρουργική στόματος (Ελλάδα &amp; Γαλλικές Άλπεις) και μέλος του International Aesthetic Academy Institution (IAAI), συνδυάζει την επιστήμη με την αισθητική ματιά.</p>
          <p class="reveal">Βασική της φιλοσοφία είναι η εξατομικευμένη προσέγγιση κάθε ασθενούς, συνδυάζοντας την επιστημονική τεκμηρίωση, τη σύγχρονη τεχνολογία και την αισθητική αντίληψη, ώστε να προσφέρει φυσικά, λειτουργικά και μακροχρόνια αποτελέσματα.</p>
          <a href="${r("i-giatros.html")}" class="btn btn-ghost reveal">Το πλήρες βιογραφικό →</a>
        </div>
      </div>
    </section>

    <section class="services" id="services">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Υπηρεσίες</p>
          <h2 class="section-title">Ολοκληρωμένη φροντίδα,<br />με αισθητική ματιά</h2>
        </div>
        <div class="services-grid">${svcCards}
        </div>
      </div>
    </section>

    <section class="philosophy" id="philosophy">
      <div class="container philosophy-inner reveal">
        <p class="eyebrow">Η Φιλοσοφία μας</p>
        <span class="philosophy-mark" aria-hidden="true">&ldquo;</span>
        <blockquote>Βασική μας φιλοσοφία είναι η <em>εξατομικευμένη προσέγγιση</em> κάθε ασθενούς — συνδυάζοντας την επιστημονική τεκμηρίωση, τη σύγχρονη τεχνολογία και την αισθητική αντίληψη, ώστε να προσφέρουμε φυσικά, λειτουργικά και μακροχρόνια αποτελέσματα.</blockquote>
        <cite class="philosophy-cite">Δρ. Μαγδαληνή Δήμου · Χειρουργός Οδοντίατρος</cite>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: ABOUT
// ====================================================================
function pageAbout() {
  const depth = 0;
  const r = (p) => rel(depth, p);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Η Γιατρός", rel: "i-giatros.html", path: "i-giatros.html" },
  ];
  const ld = [
    breadcrumbLD(depth, trail),
    {
      "@context": "https://schema.org",
      "@type": "Physician",
      name: BIZ.doctor,
      jobTitle: BIZ.role,
      image: abs("assets/dr-dimou.jpg"),
      url: abs("i-giatros.html"),
      alumniOf: "Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (ΑΠΘ)",
      memberOf: "International Aesthetic Academy Institution (IAAI)",
      worksFor: { "@id": `${BASE}/#clinic` },
      sameAs: [BIZ.instagram, BIZ.tiktok, BIZ.facebook],
    },
  ];
  return head({
    depth,
    title: "Δρ. Μαγδαληνή Δήμου — Χειρουργός Οδοντίατρος | Dental Harmony Clinic",
    desc: "Γνωρίστε τη Δρ. Μαγδαληνή Δήμου, Χειρουργό Οδοντίατρο. Απόφοιτη ΑΠΘ, με μετεκπαίδευση στην ψηφιακή εμφυτευματολογία, τη χειρουργική στόματος & την αισθητική ιατρική.",
    canonical: "i-giatros.html",
    keywords: "Δρ Μαγδαληνή Δήμου, χειρουργός οδοντίατρος Σίνδος, βιογραφικό οδοντίατρος, ψηφιακή εμφυτευματολογία",
    image: "assets/dr-dimou.jpg",
    ld,
    type: "profile",
  }) +
    header(depth, "about") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="about about-page">
      <div class="container about-grid">
        <div class="about-media reveal">
          <img src="${r("assets/dr-dimou.jpg")}" alt="Δρ. Μαγδαληνή Δήμου, Χειρουργός Οδοντίατρος" width="984" height="1050" />
        </div>
        <div class="about-copy">
          <p class="eyebrow reveal">Η Γιατρός</p>
          <h1 class="section-title reveal">Δρ. Μαγδαληνή Δήμου</h1>
          <p class="about-role reveal">Χειρουργός Οδοντίατρος</p>
          <p class="reveal">Η Δρ. Μαγδαληνή Δήμου είναι απόφοιτη της Οδοντιατρικής Σχολής του Αριστοτελείου Πανεπιστημίου Θεσσαλονίκης (ΑΠΘ), με ιδιαίτερο ενδιαφέρον στην αισθητική και αποκαταστατική οδοντιατρική, την ψηφιακή εμφυτευματολογία και την αισθητική ιατρική.</p>
          <p class="reveal">Έχει πραγματοποιήσει μετεκπαίδευση στην Ψηφιακή Εμφυτευματολογία και τη Χειρουργική Στόματος, μέσα από εξειδικευμένα εκπαιδευτικά προγράμματα στην Ελλάδα και στις Γαλλικές Άλπεις, εστιάζοντας στις σύγχρονες ψηφιακές τεχνικές σχεδιασμού και τοποθέτησης οδοντικών εμφυτευμάτων.</p>
          <p class="reveal">Παράλληλα, έχει μετεκπαιδευτεί στην Αισθητική και Αναγεννητική Αισθητική Ιατρική στην Ελλάδα και την Ιταλία και είναι μέλος του International Aesthetic Academy Institution (IAAI), διευρύνοντας τις γνώσεις της στις σύγχρονες, επεμβατικές και μη, θεραπείες αισθητικής προσώπου.</p>
          <p class="reveal">Στο πλαίσιο της συνεχούς επιστημονικής της εξέλιξης, παρακολουθεί εξειδικευμένα σεμινάρια και εκπαιδευτικά προγράμματα στον τομέα της αισθητικής οδοντιατρικής, με έμφαση στις ολοκεραμικές όψεις πορσελάνης και στις όψεις ρητίνης, με στόχο την επίτευξη άρτιου αισθητικού και λειτουργικού αποτελέσματος.</p>
          <p class="reveal">Βασική της φιλοσοφία είναι η εξατομικευμένη προσέγγιση κάθε ασθενούς, συνδυάζοντας την επιστημονική τεκμηρίωση, τη σύγχρονη τεχνολογία και την αισθητική αντίληψη, ώστε να προσφέρει φυσικά, λειτουργικά και μακροχρόνια αποτελέσματα.</p>
        </div>
      </div>
    </section>

    <section class="creds">
      <div class="container">
        <div class="creds-grid">
          <div class="cred reveal"><span class="cred-k">ΑΠΘ</span><span class="cred-v">Οδοντιατρική Σχολή, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης</span></div>
          <div class="cred reveal"><span class="cred-k">Ψηφιακή Εμφυτευματολογία</span><span class="cred-v">Μετεκπαίδευση σε Ελλάδα &amp; Γαλλικές Άλπεις</span></div>
          <div class="cred reveal"><span class="cred-k">Αισθητική Ιατρική</span><span class="cred-v">Μετεκπαίδευση σε Ελλάδα &amp; Ιταλία — Μέλος IAAI</span></div>
          <div class="cred reveal"><span class="cred-k">Αισθητική Οδοντιατρική</span><span class="cred-v">Ολοκεραμικές όψεις πορσελάνης &amp; όψεις ρητίνης</span></div>
        </div>
      </div>
    </section>

    <section class="philosophy">
      <div class="container philosophy-inner reveal">
        <p class="eyebrow">Η Φιλοσοφία μας</p>
        <span class="philosophy-mark" aria-hidden="true">&ldquo;</span>
        <blockquote>Βασική μας φιλοσοφία είναι η <em>εξατομικευμένη προσέγγιση</em> κάθε ασθενούς — συνδυάζοντας την επιστημονική τεκμηρίωση, τη σύγχρονη τεχνολογία και την αισθητική αντίληψη.</blockquote>
        <cite class="philosophy-cite">Δρ. Μαγδαληνή Δήμου · Χειρουργός Οδοντίατρος</cite>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: SERVICES HUB
// ====================================================================
function pageServicesHub() {
  const depth = 1;
  const r = (p) => rel(depth, p);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Υπηρεσίες", rel: "ypiresies/index.html", path: "ypiresies/index.html" },
  ];
  const cards = SERVICES.map(
    (s, i) => `
        <a class="svc reveal" href="${r("ypiresies/" + s.slug + ".html")}">
          <span class="svc-icon" aria-hidden="true">${s.icon}</span>
          <span class="svc-num">${String(i + 1).padStart(2, "0")}</span>
          <h2>${esc(s.h1)}</h2>
          <p>${esc(s.lead)}</p>
          <span class="svc-more">Μάθετε περισσότερα →</span>
        </a>`
  ).join("");
  const ld = [
    breadcrumbLD(depth, trail),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.h1,
        url: abs("ypiresies/" + s.slug + ".html"),
      })),
    },
  ];
  return head({
    depth,
    title: "Υπηρεσίες Οδοντιατρικής & Αισθητικής | Dental Harmony Clinic, Σίνδος",
    desc: "Όλες οι υπηρεσίες του Dental Harmony Clinic: προσθετική & όψεις, οδοντικά εμφυτεύματα, χειρουργική στόματος, ορθοδοντική με νάρθηκες, ενδοδοντία, λεύκανση, παιδοδοντία & αισθητική προσώπου.",
    canonical: "ypiresies/index.html",
    keywords: "υπηρεσίες οδοντιατρείου, αισθητική οδοντιατρική, εμφυτεύματα, όψεις, λεύκανση, ορθοδοντική, αισθητική προσώπου Σίνδος Θεσσαλονίκη",
    ld,
  }) +
    header(depth, "services") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow reveal">Υπηρεσίες</p>
        <h1 class="page-title reveal">Ολοκληρωμένη οδοντιατρική &amp; αισθητική φροντίδα</h1>
        <p class="page-lead reveal">Από την πρόληψη και την αποκατάσταση μέχρι τον αισθητικό σχεδιασμό του χαμόγελου και του προσώπου — τα πάντα κάτω από μία στέγη, με εξατομικευμένη προσέγγιση.</p>
      </div>
    </section>
    <section class="services services--hub">
      <div class="container">
        <div class="services-grid">${cards}
        </div>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: SERVICE DETAIL
// ====================================================================
function pageService(s, idx) {
  const depth = 1;
  const r = (p) => rel(depth, p);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Υπηρεσίες", rel: "ypiresies/index.html", path: "ypiresies/index.html" },
    { name: s.nav, rel: "ypiresies/" + s.slug + ".html", path: "ypiresies/" + s.slug + ".html" },
  ];
  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
  const ld = [
    breadcrumbLD(depth, trail),
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: s.h1,
      description: s.desc,
      url: abs("ypiresies/" + s.slug + ".html"),
      provider: { "@id": `${BASE}/#clinic` },
    },
    faqLD(s.faq),
  ];
  return head({
    depth,
    title: s.title,
    desc: s.desc,
    canonical: "ypiresies/" + s.slug + ".html",
    keywords: s.keywords,
    ld,
    type: "article",
  }) +
    header(depth, "services") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="page-hero page-hero--svc">
      <div class="container">
        <span class="svc-hero-icon" aria-hidden="true">${s.icon}</span>
        <p class="eyebrow reveal">Υπηρεσία ${String(idx + 1).padStart(2, "0")}</p>
        <h1 class="page-title reveal">${esc(s.h1)}</h1>
        <p class="page-lead reveal">${esc(s.lead)}</p>
        <div class="hero-actions reveal"><a href="${r("epikoinonia.html")}#booking" class="btn btn-primary" data-calendly>Κλείστε Ραντεβού</a></div>
      </div>
    </section>

    <section class="svc-detail">
      <div class="container svc-detail-grid">
        <article class="svc-body">
          ${s.body.map((p) => `<p class="reveal">${p}</p>`).join("\n          ")}

          <h2 class="reveal">Τι περιλαμβάνει</h2>
          <ul class="ticks">
            ${s.includes.map((i) => `<li class="reveal">${esc(i)}</li>`).join("\n            ")}
          </ul>

          <h2 class="reveal">Συχνές ερωτήσεις</h2>
          <div class="faq">
            ${s.faq
              .map(
                ([q, a]) => `<details class="faq-item reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`
              )
              .join("\n            ")}
          </div>
        </article>

        <aside class="svc-aside">
          <div class="aside-card reveal">
            <h3>Κλείστε ραντεβού</h3>
            <p>Λειτουργούμε κατόπιν ραντεβού. Δείτε τις διαθέσιμες ώρες online ή επικοινωνήστε μαζί μας.</p>
            <a href="${r("epikoinonia.html")}#booking" class="btn btn-primary btn-block" data-calendly>Online Ραντεβού</a>
            <a href="tel:${BIZ.phoneIntl}" class="btn btn-ghost btn-block">${esc(BIZ.phoneDisplay)}</a>
            <a href="mailto:${BIZ.email}" class="btn btn-ghost btn-block">${esc(BIZ.email)}</a>
            <p class="aside-meta">${esc(BIZ.street)}, ${esc(BIZ.area)}<br />${esc(BIZ.city)}, ${esc(BIZ.postal)}</p>
          </div>
          <div class="aside-card reveal">
            <h3>Άλλες υπηρεσίες</h3>
            <nav class="aside-links">
              ${related.map((x) => `<a href="${r("ypiresies/" + x.slug + ".html")}">${esc(x.nav)} →</a>`).join("\n              ")}
            </nav>
          </div>
        </aside>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: AREA DETAIL
//  Τοπικές σελίδες προσγείωσης (local SEO). Δεν υπάρχουν στο μενού ούτε
//  σε σελίδα-κατηγορία — μόνο μία διακριτική γραμμή στο footer και το
//  sitemap τις καθιστούν προσβάσιμες/ανιχνεύσιμες.
// ====================================================================
function pageArea(a) {
  const depth = 1;
  const r = (p) => rel(depth, p);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: a.name, rel: "perioches/" + a.slug + ".html", path: "perioches/" + a.slug + ".html" },
  ];
  const localFaq = [
    [`Πού βρίσκεται το οδοντιατρείο;`, `Το Dental Harmony Clinic βρίσκεται στη ${BIZ.street}, ${BIZ.area}, ${BIZ.city}, Τ.Κ. ${BIZ.postal}, με εύκολη πρόσβαση από ${a.name}.`],
    [`Πώς κλείνω ραντεβού;`, `Καλέστε στο ${BIZ.phoneDisplay} ή στείλτε email στο ${BIZ.email}. Λειτουργούμε κατόπιν ραντεβού.`],
    [`Ποιες υπηρεσίες προσφέρετε;`, `Προσφέρουμε πλήρες φάσμα: αισθητική & αποκαταστατική οδοντιατρική, οδοντικά εμφυτεύματα, ορθοδοντική με διαφανείς νάρθηκες, ενδοδοντία, λεύκανση, παιδοδοντία και αισθητική προσώπου.`],
  ];
  const ld = [
    breadcrumbLD(depth, trail),
    { "@context": "https://schema.org", ...clinicLD, areaServed: a.name },
    faqLD(localFaq),
  ];
  return head({
    depth,
    title: a.title,
    desc: a.desc,
    canonical: "perioches/" + a.slug + ".html",
    keywords: a.keywords,
    ld,
  }) +
    header(depth) +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow reveal">Περιοχή εξυπηρέτησης</p>
        <h1 class="page-title reveal">${esc(a.h1)}</h1>
        <p class="page-lead reveal">${esc(a.blurb)}</p>
        <div class="hero-actions reveal">
          <a href="${r("epikoinonia.html")}#booking" class="btn btn-primary" data-calendly>Κλείστε Ραντεβού</a>
          <a href="tel:${BIZ.phoneIntl}" class="btn btn-ghost">Καλέστε ${esc(BIZ.phoneDisplay)}</a>
          <a href="${r("epikoinonia.html")}" class="btn btn-ghost">Επικοινωνία &amp; Χάρτης</a>
        </div>
      </div>
    </section>

    <section class="svc-detail">
      <div class="container svc-detail-grid">
        <article class="svc-body">
          <h2 class="reveal">Οι υπηρεσίες μας για κατοίκους ${esc(a.name)}</h2>
          <ul class="ticks two-col">
            ${SERVICES.map((s) => `<li class="reveal"><a href="${r("ypiresies/" + s.slug + ".html")}">${esc(s.h1)}</a></li>`).join("\n            ")}
          </ul>
          <h2 class="reveal">Συχνές ερωτήσεις</h2>
          <div class="faq">
            ${localFaq.map(([q, ans]) => `<details class="faq-item reveal"><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join("\n            ")}
          </div>
        </article>
        <aside class="svc-aside">
          <div class="aside-card reveal">
            <h3>Στοιχεία επικοινωνίας</h3>
            <p class="aside-meta">${esc(BIZ.street)}, ${esc(BIZ.area)}<br />${esc(BIZ.city)}, ${esc(BIZ.postal)}</p>
            <a href="tel:${BIZ.phoneIntl}" class="btn btn-primary btn-block">${esc(BIZ.phoneDisplay)}</a>
            <a href="mailto:${BIZ.email}" class="btn btn-ghost btn-block">${esc(BIZ.email)}</a>
            <p class="aside-meta">${esc(BIZ.hours)}</p>
          </div>
        </aside>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: BLOG HUB
// ====================================================================
function pageBlogHub() {
  const depth = 1;
  const r = (p) => rel(depth, p);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Blog", rel: "blog/index.html", path: "blog/index.html" },
  ];
  const posts = [...POSTS].sort((x, y) => (x.date < y.date ? 1 : -1));
  const cards = posts.map(
    (p) => `
        <a class="post-card reveal" href="${r("blog/" + p.slug + ".html")}">
          <span class="post-cat">${esc(p.cat)}</span>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.excerpt)}</p>
          <time datetime="${p.date}">${fmtDate(p.date)}</time>
        </a>`
  ).join("");
  const ld = [
    breadcrumbLD(depth, trail),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: BIZ.name + " — Blog",
      url: abs("blog/index.html"),
      inLanguage: "el",
    },
  ];
  return head({
    depth,
    title: "Blog — Οδοντιατρική & Αισθητική Ενημέρωση | Dental Harmony Clinic",
    desc: "Άρθρα & οδηγοί για την υγεία και την αισθητική του χαμόγελου: όψεις, εμφυτεύματα, ορθοδοντική με νάρθηκες, λεύκανση, φρονιμίτες & στοματική υγιεινή.",
    canonical: "blog/index.html",
    keywords: "blog οδοντιατρικής, οδηγοί δοντιών, στοματική υγιεινή, αισθητική χαμόγελου",
    ld,
  }) +
    header(depth, "blog") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow reveal">Blog</p>
        <h1 class="page-title reveal">Ενημέρωση για το χαμόγελό σας</h1>
        <p class="page-lead reveal">Χρήσιμοι οδηγοί και απαντήσεις σε συχνές ερωτήσεις, από τη Δρ. Μαγδαληνή Δήμου.</p>
      </div>
    </section>
    <section class="posts">
      <div class="container">
        <div class="posts-grid">${cards}
        </div>
      </div>
    </section>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: BLOG POST
// ====================================================================
function pagePost(p) {
  const depth = 1;
  const r = (pp) => rel(depth, pp);
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Blog", rel: "blog/index.html", path: "blog/index.html" },
    { name: p.title, rel: "blog/" + p.slug + ".html", path: "blog/" + p.slug + ".html" },
  ];
  const relatedSvc = SERVICES.find((s) => s.slug === p.related);
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = [
    breadcrumbLD(depth, trail),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.desc,
      datePublished: p.date,
      dateModified: p.date,
      inLanguage: "el",
      image: abs("assets/logo.jpg"),
      mainEntityOfPage: abs("blog/" + p.slug + ".html"),
      author: { "@type": "Person", name: BIZ.doctor },
      publisher: { "@id": `${BASE}/#clinic` },
    },
    faqLD(p.faq),
  ];
  // [τίτλος, κείμενο, λίστα?] — ο τρίτος όρος είναι προαιρετικά bullets
  const bodyHtml = p.body
    .map(([h, t, list]) => {
      const head = h ? `<h2 class="reveal">${esc(h)}</h2>\n          ` : "";
      const para = h ? `<p class="reveal">${esc(t)}</p>` : `<p class="reveal lead-p">${esc(t)}</p>`;
      const items = list
        ? `\n          <ul class="ticks">\n            ${list.map((i) => `<li class="reveal">${esc(i)}</li>`).join("\n            ")}\n          </ul>`
        : "";
      return head + para + items;
    })
    .join("\n          ");
  return head({
    depth,
    title: p.metaTitle,
    desc: p.desc,
    canonical: "blog/" + p.slug + ".html",
    keywords: p.keywords,
    ld,
    type: "article",
  }) +
    header(depth, "blog") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <article class="article">
      <header class="article-head">
        <div class="container article-head-inner">
          <span class="post-cat reveal">${esc(p.cat)}</span>
          <h1 class="page-title reveal">${esc(p.title)}</h1>
          <p class="article-meta reveal"><time datetime="${p.date}">${fmtDate(p.date)}</time> · ${esc(BIZ.doctor)}</p>
        </div>
      </header>
      <div class="container article-body">
        <div class="article-copy">
          ${bodyHtml}

          <h2 class="reveal">Συχνές ερωτήσεις</h2>
          <div class="faq">
            ${p.faq.map(([q, a]) => `<details class="faq-item reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n            ")}
          </div>

          ${relatedSvc ? `<div class="article-cta reveal">
            <p>Σχετική υπηρεσία: <a href="${r("ypiresies/" + relatedSvc.slug + ".html")}"><strong>${esc(relatedSvc.h1)}</strong></a>. Κλείστε ραντεβού στο <a href="tel:${BIZ.phoneIntl}">${esc(BIZ.phoneDisplay)}</a>.</p>
          </div>` : ""}

          <p class="article-disclaimer">Το παρόν άρθρο έχει ενημερωτικό χαρακτήρα και δεν υποκαθιστά την εξατομικευμένη ιατρική συμβουλή. Για την περίπτωσή σας, συμβουλευτείτε τον οδοντίατρό σας.</p>
        </div>
        <aside class="article-aside">
          <div class="aside-card reveal">
            <h3>Διαβάστε επίσης</h3>
            <nav class="aside-links">
              ${others.map((o) => `<a href="${r("blog/" + o.slug + ".html")}">${esc(o.title)} →</a>`).join("\n              ")}
            </nav>
          </div>
        </aside>
      </div>
    </article>
  </main>` +
    ctaBand(depth) +
    footer(depth);
}

// ====================================================================
//  PAGE: CONTACT
// ====================================================================
function pageContact() {
  const depth = 0;
  const trail = [
    { name: "Αρχική", rel: "index.html", path: "index.html" },
    { name: "Επικοινωνία", rel: "epikoinonia.html", path: "epikoinonia.html" },
  ];
  const ld = [breadcrumbLD(depth, trail), { "@context": "https://schema.org", ...clinicLD }];
  return head({
    depth,
    title: "Επικοινωνία & Ραντεβού | Dental Harmony Clinic — Σίνδος Θεσσαλονίκη",
    desc: `Επικοινωνήστε με το Dental Harmony Clinic. ${BIZ.street}, ${BIZ.area} ${BIZ.postal}, Θεσσαλονίκη. Τηλ. ${BIZ.phoneDisplay}, ${BIZ.email}. Λειτουργία κατόπιν ραντεβού.`,
    canonical: "epikoinonia.html",
    keywords: "επικοινωνία οδοντίατρος Σίνδος, ραντεβού οδοντίατρος Θεσσαλονίκη, τηλέφωνο οδοντιατρείο",
    ld,
  }) +
    header(depth, "contact") +
    crumbs(depth, trail) +
    `
  <main id="main">
    <section class="contact" id="contact">
      <div class="container contact-grid">
        <div class="contact-copy">
          <p class="eyebrow reveal">Επικοινωνία</p>
          <h1 class="section-title reveal">Κλείστε το ραντεβού σας</h1>
          <p class="contact-note reveal">Η λειτουργία του ιατρείου είναι <strong>κατόπιν ραντεβού</strong>. Επικοινωνήστε μαζί μας για να κανονίσουμε μαζί την επίσκεψή σας.</p>
          <ul class="contact-list">
            <li class="reveal"><span class="contact-label">Ωράριο</span><span class="contact-value">Δευτέρα – Παρασκευή, 09:00 – 21:00<br /><em>κατόπιν ραντεβού</em></span></li>
            <li class="reveal"><span class="contact-label">Διεύθυνση</span><span class="contact-value">${esc(BIZ.street)}, ${esc(BIZ.area)}<br />${esc(BIZ.city)}, Τ.Κ. ${esc(BIZ.postal)}</span></li>
            <li class="reveal"><span class="contact-label">Τηλέφωνο</span><span class="contact-value"><a href="tel:${BIZ.phoneIntl}">${esc(BIZ.phoneDisplay)}</a></span></li>
            <li class="reveal"><span class="contact-label">Email</span><span class="contact-value"><a href="mailto:${BIZ.email}">${esc(BIZ.email)}</a></span></li>
            <li class="reveal"><span class="contact-label">Social</span><span class="contact-value"><a href="${BIZ.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="${BIZ.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a> · <a href="${BIZ.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a><br /><em>${esc(BIZ.social)}</em></span></li>
          </ul>
          <div class="contact-actions reveal">
            <a href="#booking" class="btn btn-primary" data-calendly>Κλείστε Ραντεβού</a>
            <a href="tel:${BIZ.phoneIntl}" class="btn btn-ghost">Καλέστε μας</a>
            <a href="mailto:${BIZ.email}" class="btn btn-ghost">Στείλτε Email</a>
          </div>
        </div>
        <div class="contact-map reveal">
          <iframe title="Χάρτης — ${attr(BIZ.street + ", " + BIZ.area)}" src="https://www.google.com/maps?q=${encodeURIComponent(BIZ.street + ", " + BIZ.area + " " + BIZ.postal)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
      </div>
    </section>

    <section class="booking" id="booking">
      <div class="container">
        <p class="eyebrow reveal">Online κράτηση</p>
        <h2 class="section-title reveal">Διαλέξτε ημέρα &amp; ώρα</h2>
        <p class="contact-note reveal">Δείτε τις διαθέσιμες ώρες σε πραγματικό χρόνο και κλείστε το ραντεβού σας σε λίγα δευτερόλεπτα.</p>
        <div class="booking-embed reveal">
          <!-- Calendly inline widget begin -->
          <div class="calendly-inline-widget" data-url="${attr(BIZ.calendly)}" style="min-width:320px;height:700px;"></div>
          <noscript><p class="contact-note"><a href="${attr(BIZ.calendly)}" target="_blank" rel="noopener noreferrer">Κλείστε ραντεβού online →</a></p></noscript>
          <!-- Calendly inline widget end -->
        </div>
      </div>
    </section>
  </main>` +
    footer(depth);
}

// ---- utils ----------------------------------------------------------
function fmtDate(iso) {
  const months = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

// ====================================================================
//  SITEMAP + ROBOTS
// ====================================================================
function buildSitemap() {
  const urls = [
    { loc: "index.html", pr: "1.0", cf: "weekly" },
    { loc: "i-giatros.html", pr: "0.8", cf: "monthly" },
    { loc: "ypiresies/index.html", pr: "0.9", cf: "monthly" },
    ...SERVICES.map((s) => ({ loc: "ypiresies/" + s.slug + ".html", pr: "0.9", cf: "monthly" })),
    ...AREAS.map((a) => ({ loc: "perioches/" + a.slug + ".html", pr: "0.7", cf: "monthly" })),
    { loc: "blog/index.html", pr: "0.7", cf: "weekly" },
    ...POSTS.map((p) => ({ loc: "blog/" + p.slug + ".html", pr: "0.6", cf: "monthly", lm: p.date })),
    { loc: "epikoinonia.html", pr: "0.8", cf: "yearly" },
  ];
  const today = new Date().toISOString().slice(0, 10);
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${abs(u.loc)}</loc><lastmod>${u.lm || today}</lastmod><changefreq>${u.cf}</changefreq><priority>${u.pr}</priority></url>`
    )
    .join("\n");
  const ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${ns}">\n${body}\n</urlset>\n`;
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`;
}

// ====================================================================
//  RUN
// ====================================================================
let n = 0;
const write = (p, html) => { out(p, html); n++; };

write("index.html", pageHome());
write("i-giatros.html", pageAbout());
write("epikoinonia.html", pageContact());
write("ypiresies/index.html", pageServicesHub());
SERVICES.forEach((s, i) => write("ypiresies/" + s.slug + ".html", pageService(s, i)));
AREAS.forEach((a) => write("perioches/" + a.slug + ".html", pageArea(a)));
write("blog/index.html", pageBlogHub());
POSTS.forEach((p) => write("blog/" + p.slug + ".html", pagePost(p)));
out("sitemap.xml", buildSitemap());
out("robots.txt", buildRobots());

console.log(`✓ Generated ${n} HTML pages + sitemap.xml + robots.txt`);
