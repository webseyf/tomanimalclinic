import { SITE, NAV_ITEMS } from './site-config.mjs';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildAnalyticsSnippet() {
  if (!SITE.ga4Id) {
    return `<!-- Google Analytics 4: Add your real GA4 Measurement ID in src/build/site-config.mjs (ga4Id) before deployment -->`;
  }
  return `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(SITE.ga4Id)}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${escapeHtml(SITE.ga4Id)}');
  </script>`;
}

function buildClinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: `${SITE.brandName} (${SITE.brandNameAm})`,
    alternateName: SITE.legacyName,
    url: `${SITE.domain}/`,
    logo: `${SITE.domain}/assets/images/legacy-logo.webp`,
    image: `${SITE.domain}/assets/images/facility-surgery-1200.webp`,
    telephone: '+251916707093',
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'CMC',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.latitude,
      longitude: SITE.longitude,
    },
    hasMap: SITE.mapsHref,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    sameAs: [SITE.legacyDomain + '/', SITE.tiktokUrl],
  };
}

export function renderPage({
  path = '/',
  title,
  description,
  ogImage = '/assets/images/facility-surgery-1200.webp',
  ogType = 'website',
  noindex = false,
  breadcrumbs = [],
  extraJsonLd = [],
  content = '',
}) {
  const canonicalUrl = `${SITE.domain}${path}`;
  const jsonLdBlocks = [buildClinicJsonLd()];

  if (breadcrumbs.length > 0) {
    jsonLdBlocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE.domain}${b.href}`,
      })),
    });
  }

  for (const block of extraJsonLd) {
    jsonLdBlocks.push(block);
  }

  const gscMeta = SITE.gscVerification
    ? `<meta name="google-site-verification" content="${escapeHtml(SITE.gscVerification)}">`
    : `<!-- Google Search Console: Add verification token in src/build/site-config.mjs if using meta-tag verification -->`;

  const navLinksHtml = NAV_ITEMS.map((item) => {
    const isActive = path === item.href || (item.href !== '/' && path.startsWith(item.href));
    return `<a href="${item.href}" class="px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
      isActive ? 'text-teal-700 bg-teal-50' : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100'
    }">${escapeHtml(item.label)}</a>`;
  }).join('\n          ');

  const mobileNavLinksHtml = NAV_ITEMS.map((item) => {
    const isActive = path === item.href || (item.href !== '/' && path.startsWith(item.href));
    return `<a href="${item.href}" class="block rounded-lg px-3 py-2.5 text-base font-medium ${
      isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
    }">${escapeHtml(item.label)}</a>`;
  }).join('\n          ');

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav aria-label="Breadcrumb" class="border-b border-slate-200/70 bg-slate-50/70">
      <div class="container-site py-3">
        <ol class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
          ${breadcrumbs
            .map((b, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return isLast
                ? `<li class="font-medium text-navy-900" aria-current="page">${escapeHtml(b.name)}</li>`
                : `<li class="flex items-center gap-2"><a href="${b.href}" class="hover:text-teal-700 transition-colors">${escapeHtml(b.name)}</a><span aria-hidden="true" class="text-slate-400">/</span></li>`;
            })
            .join('')}
        </ol>
      </div>
    </nav>`
      : '';

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  ${gscMeta}

  <link rel="canonical" href="${canonicalUrl}">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${escapeHtml(SITE.brandName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE.domain}${ogImage}">
  <meta property="og:locale" content="en_ET">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE.domain}${ogImage}">

  <link rel="icon" type="image/svg+xml" href="/assets/logo.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">

  ${jsonLdBlocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n  ')}
  ${buildAnalyticsSnippet()}
</head>
<body class="min-h-screen flex flex-col bg-white text-slate-800 pb-16 lg:pb-0">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white">
    Skip to main content
  </a>

  <!-- Top Utility Bar -->
  <div class="bg-navy-950 text-slate-200 text-xs sm:text-sm">
    <div class="container-site flex flex-wrap items-center justify-between gap-2 py-2">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span class="inline-flex items-center gap-1.5">
          <svg class="h-3.5 w-3.5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span><strong class="text-teal-300 font-semibold">ሰላም!</strong> ${SITE.location}</span>
        </span>
        <span class="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
          <svg class="h-3.5 w-3.5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>${SITE.hours}</span>
        </span>
      </div>
      <div class="flex items-center gap-4">
        <a href="${SITE.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="hidden md:inline-flex items-center gap-1 text-xs text-slate-300 hover:text-teal-300 transition-colors">
          <span>TikTok ${SITE.tiktokHandle}</span>
        </a>
        <a href="${SITE.phoneHref}" data-track-location="topbar" class="inline-flex items-center gap-1.5 font-semibold text-white hover:text-teal-300 transition-colors">
          <svg class="h-3.5 w-3.5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span>ይደውሉ ${SITE.phoneDisplay}</span>
        </a>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <header class="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
    <div class="container-site flex h-16 sm:h-18 items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-3 shrink-0">
        <img src="/assets/images/legacy-logo.webp" alt="${escapeHtml(SITE.brandName)}" width="42" height="42" class="h-10 w-10 object-contain rounded-lg bg-navy-50 p-0.5">
        <div class="leading-tight">
          <span class="block font-display text-base sm:text-lg font-bold text-navy-900">${SITE.brandName}</span>
          <span class="block text-[11px] font-medium text-teal-700">የእንስሳት ሕክምና • ${SITE.locationAm}</span>
        </div>
      </a>

      <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-1">
        ${navLinksHtml}
      </nav>

      <div class="hidden lg:flex items-center gap-2.5">
        <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="header" class="btn-outline py-2 px-3.5 text-xs">
          WhatsApp
        </a>
        <a href="${SITE.phoneHref}" data-track-location="header" class="btn-primary py-2 px-4 text-xs">
          Call ${SITE.phoneDisplay}
        </a>
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <a href="${SITE.phoneHref}" data-track-location="header_mobile" class="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white">
          Call
        </a>
        <button id="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation menu" class="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy-900 hover:bg-slate-100">
          <svg id="menu-icon-open" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg id="menu-icon-close" class="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-menu" class="hidden lg:hidden border-t border-slate-200 bg-white">
      <nav aria-label="Mobile Navigation" class="container-site py-4 space-y-1">
        ${mobileNavLinksHtml}
        <div class="pt-4 mt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
          <a href="${SITE.phoneHref}" data-track-location="mobile_menu" class="btn-primary text-center">Call Now (ይደውሉ)</a>
          <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="mobile_menu" class="btn-outline text-center">WhatsApp</a>
        </div>
      </nav>
    </div>
  </header>

  ${breadcrumbHtml}

  <main id="main-content" class="flex-1">
    ${content}
  </main>

  <!-- Footer -->
  <footer class="bg-navy-950 text-slate-300 border-t border-navy-800">
    <div class="container-site py-12 sm:py-16">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <img src="/assets/images/legacy-logo.webp" alt="${escapeHtml(SITE.brandName)}" width="40" height="40" class="h-10 w-10 object-contain rounded-lg bg-white p-0.5">
            <div>
              <span class="block font-display text-lg font-bold text-white">${SITE.brandName}</span>
              <span class="block text-xs text-teal-400">${SITE.brandNameAm}</span>
            </div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed mb-4">
            Compassionate, diagnostic-backed veterinary care for dogs, cats, birds, and small pets in CMC, Addis Ababa.
          </p>
          <p class="text-xs text-slate-400">
            Also visit our companion site:
            <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-400 hover:text-teal-300 underline underline-offset-2">tomvetclinic.com</a>
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">አገልግሎቶች • Services</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="/services/consultations/" class="hover:text-teal-300 transition-colors">Consultations & Diagnostics</a></li>
            <li><a href="/services/vaccination/" class="hover:text-teal-300 transition-colors">Vaccination & Prevention</a></li>
            <li><a href="/services/surgery/" class="hover:text-teal-300 transition-colors">Surgery & Wound Care</a></li>
            <li><a href="/services/grooming/" class="hover:text-teal-300 transition-colors">Pet Grooming & Hygiene</a></li>
            <li><a href="/services/home-visits/" class="hover:text-teal-300 transition-colors">Home-to-Home Visits (የቤት ለቤት)</a></li>
            <li><a href="/services/reproductive-care/" class="hover:text-teal-300 transition-colors">Reproductive Care</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">ክሊኒክ • Clinic & Guides</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="/about/" class="hover:text-teal-300 transition-colors">About Us (ስለ እኛ)</a></li>
            <li><a href="/supplies/" class="hover:text-teal-300 transition-colors">Pet Supplies & Nutrition</a></li>
            <li><a href="/guides/" class="hover:text-teal-300 transition-colors">Pet Care Guides (መመሪያዎች)</a></li>
            <li><a href="/contact/" class="hover:text-teal-300 transition-colors">Contact & Directions (ያግኙን)</a></li>
            <li><a href="${SITE.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="text-teal-400 hover:text-teal-300 transition-colors">TikTok ${SITE.tiktokHandle}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">ያግኙን • Contact & Hours</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2.5">
              <svg class="h-4 w-4 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>${SITE.location} (${SITE.locationAm})</span>
            </li>
            <li class="flex items-start gap-2.5">
              <svg class="h-4 w-4 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <a href="${SITE.phoneHref}" data-track-location="footer" class="font-semibold text-white hover:text-teal-300">${SITE.phoneDisplay}</a>
            </li>
            <li class="flex items-start gap-2.5">
              <svg class="h-4 w-4 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              <a href="mailto:${SITE.email}" class="hover:text-teal-300">${SITE.email}</a>
            </li>
            <li class="flex items-start gap-2.5">
              <svg class="h-4 w-4 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>${SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; ${new Date().getFullYear()} ${SITE.brandName} (${SITE.brandNameAm}). All rights reserved.</p>
        <p>CMC, Addis Ababa, Ethiopia</p>
      </div>
    </div>
  </footer>

  <!-- Floating Call & WhatsApp Buttons -->
  <div class="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex flex-col gap-2.5">
    <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="floating_fab" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" class="group flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-teal-600">
      <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.484-5.266-4.688-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.156.328-.313.5-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.5.125.688-.078.188-.219.797-.922 1.016-1.234.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z"/></svg>
    </a>
    <a href="${SITE.phoneHref}" data-track-location="floating_fab" aria-label="Call ${SITE.phoneDisplay}" title="Call ${SITE.phoneDisplay}" class="group flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-teal-700">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
    </a>
  </div>

  <!-- Sticky Mobile Action Bar -->
  <div class="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md p-2.5 lg:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
    <div class="grid grid-cols-3 gap-2">
      <a href="${SITE.phoneHref}" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg bg-teal-600 py-2.5 text-xs font-semibold text-white">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
        <span>ይደውሉ (Call)</span>
      </a>
      <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg bg-navy-900 py-2.5 text-xs font-semibold text-white">
        <span>WhatsApp</span>
      </a>
      <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2.5 text-xs font-semibold text-navy-900">
        <span>አቅጣጫ (Map)</span>
      </a>
    </div>
  </div>

  <script src="/assets/main.js" defer></script>
</body>
</html>`;
}
