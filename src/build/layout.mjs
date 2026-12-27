import { SITE, NAV_EN, NAV_AM } from './site-config.mjs';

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

function buildClinicJsonLd(lang) {
  const isAm = lang === 'am';
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: isAm ? `${SITE.brandNameAm} (${SITE.brandNameEn})` : SITE.brandNameEn,
    alternateName: SITE.legacyName,
    url: isAm ? `${SITE.domain}/am/` : `${SITE.domain}/`,
    logo: `${SITE.domain}/assets/logo.svg`,
    image: `${SITE.domain}/assets/images/hero-vet-1200.webp`,
    telephone: '+251916707093',
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'CMC',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    sameAs: [SITE.legacyDomain + '/'],
  };
}

export function renderPage({
  lang = 'en',
  path = '/',
  altPath = '/am/',
  title,
  description,
  ogImage = '/assets/images/hero-vet-1200.webp',
  ogType = 'website',
  noindex = false,
  breadcrumbs = [],
  extraJsonLd = [],
  content = '',
}) {
  const isAm = lang === 'am';
  const navItems = isAm ? NAV_AM : NAV_EN;
  const canonicalUrl = `${SITE.domain}${path}`;
  const enUrl = isAm ? `${SITE.domain}${altPath}` : `${SITE.domain}${path}`;
  const amUrl = isAm ? `${SITE.domain}${path}` : `${SITE.domain}${altPath}`;
  const switchHref = altPath;
  const switchLabel = isAm ? 'English' : 'አማርኛ';
  const switchAria = isAm ? 'Switch language to English' : 'ቋንቋውን ወደ አማርኛ ቀይር';

  const jsonLdBlocks = [buildClinicJsonLd(lang)];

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

  const navLinksHtml = navItems
    .map((item) => {
      const isActive = path === item.href || (item.href !== '/' && item.href !== '/am/' && path.startsWith(item.href));
      return `<a href="${item.href}" class="px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
        isActive ? 'text-teal-700 bg-teal-50' : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100'
      }">${escapeHtml(item.label)}</a>`;
    })
    .join('\n          ');

  const mobileNavLinksHtml = navItems
    .map((item) => {
      const isActive = path === item.href || (item.href !== '/' && item.href !== '/am/' && path.startsWith(item.href));
      return `<a href="${item.href}" class="block rounded-lg px-3 py-2.5 text-base font-medium ${
        isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-800 hover:bg-slate-50'
      }">${escapeHtml(item.label)}</a>`;
    })
    .join('\n          ');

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
<html lang="${lang}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  ${gscMeta}

  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="am" href="${amUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${escapeHtml(SITE.brandNameEn)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE.domain}${ogImage}">
  <meta property="og:locale" content="${isAm ? 'am_ET' : 'en_US'}">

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
    ${isAm ? 'ወደ ዋናው ይዘት ይሂዱ' : 'Skip to main content'}
  </a>

  <!-- Top Utility Bar -->
  <div class="bg-navy-950 text-slate-200 text-xs sm:text-sm">
    <div class="container-site flex flex-wrap items-center justify-between gap-2 py-2">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span class="inline-flex items-center gap-1.5">
          <svg class="h-3.5 w-3.5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span>${isAm ? SITE.locationAm : SITE.locationEn}</span>
        </span>
        <span class="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
          <svg class="h-3.5 w-3.5 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>${isAm ? SITE.hoursAm : SITE.hoursEn}</span>
        </span>
      </div>
      <div class="flex items-center gap-4">
        <a href="${SITE.phoneHref}" data-track-location="topbar" class="inline-flex items-center gap-1.5 font-semibold text-white hover:text-teal-300 transition-colors">
          <svg class="h-3.5 w-3.5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span>${SITE.phoneDisplay}</span>
        </a>
        <a href="${switchHref}" aria-label="${switchAria}" class="rounded border border-slate-700 bg-navy-900 px-2.5 py-0.5 text-xs font-semibold text-teal-300 hover:border-teal-500 hover:text-white transition-colors">
          ${switchLabel}
        </a>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <header class="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
    <div class="container-site flex h-16 sm:h-18 items-center justify-between gap-4">
      <a href="${isAm ? '/am/' : '/'}" class="flex items-center gap-3 shrink-0">
        <img src="/assets/logo.svg" alt="${escapeHtml(SITE.brandNameEn)}" width="40" height="40" class="h-10 w-10">
        <div class="leading-tight">
          <span class="block font-display text-base sm:text-lg font-bold text-navy-900">${isAm ? SITE.brandNameAm : SITE.brandNameEn}</span>
          <span class="block text-[11px] font-medium text-teal-700">${isAm ? 'ሲኤምሲ፣ አዲስ አበባ' : 'CMC, Addis Ababa'}</span>
        </div>
      </a>

      <nav aria-label="${isAm ? 'ዋና ማውጫ' : 'Primary Navigation'}" class="hidden lg:flex items-center gap-1">
        ${navLinksHtml}
      </nav>

      <div class="hidden lg:flex items-center gap-3">
        <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="header" class="btn-outline py-2 px-3.5 text-xs">
          ${isAm ? 'ዋትስአፕ' : 'WhatsApp'}
        </a>
        <a href="${SITE.phoneHref}" data-track-location="header" class="btn-primary py-2 px-4 text-xs">
          ${isAm ? 'አሁን ይደውሉ' : 'Call Clinic'}
        </a>
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <a href="${switchHref}" aria-label="${switchAria}" class="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-navy-900">
          ${switchLabel}
        </a>
        <button id="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${isAm ? 'ማውጫ ክፈት' : 'Toggle navigation menu'}" class="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy-900 hover:bg-slate-100">
          <svg id="menu-icon-open" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg id="menu-icon-close" class="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-menu" class="hidden lg:hidden border-t border-slate-200 bg-white">
      <nav aria-label="${isAm ? 'የሞባይል ማውጫ' : 'Mobile Navigation'}" class="container-site py-4 space-y-1">
        ${mobileNavLinksHtml}
        <div class="pt-4 mt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
          <a href="${SITE.phoneHref}" data-track-location="mobile_menu" class="btn-primary text-center">${isAm ? 'ይደውሉ' : 'Call Now'}</a>
          <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="mobile_menu" class="btn-outline text-center">${isAm ? 'ዋትስአፕ' : 'WhatsApp'}</a>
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
            <img src="/assets/logo.svg" alt="${escapeHtml(SITE.brandNameEn)}" width="36" height="36" class="h-9 w-9">
            <span class="font-display text-lg font-bold text-white">${isAm ? SITE.brandNameAm : SITE.brandNameEn}</span>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed mb-4">
            ${
              isAm
                ? 'በሲኤምሲ፣ አዲስ አበባ ለውሾች፣ ለድመቶች እና ለሌሎች የቤት እንስሳት አስተማማኝ እና ርኅራኄ የተሞላበት የእንስሳት ሕክምና አገልግሎት።'
                : 'Compassionate, reliable veterinary care for dogs, cats, birds, and small companion animals in CMC, Addis Ababa.'
            }
          </p>
          <p class="text-xs text-slate-400">
            ${isAm ? 'ቀዳሚ ድረ-ገጻችንን ይጎብኙ፡' : 'Also visit our companion site:'}
            <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-400 hover:text-teal-300 underline underline-offset-2">tomvetclinic.com</a>
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">${isAm ? 'አገልግሎቶች' : 'Veterinary Services'}</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="${isAm ? '/am/services/consultations/' : '/services/consultations/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'ምርመራ እና ሕክምና' : 'Consultations & Medical Care'}</a></li>
            <li><a href="${isAm ? '/am/services/vaccination/' : '/services/vaccination/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'ክትባት እና መከላከያ' : 'Vaccination & Preventive Care'}</a></li>
            <li><a href="${isAm ? '/am/services/surgery/' : '/services/surgery/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'ቀዶ ሕክምና እና ቁስል እንክብካቤ' : 'Surgery & Wound Care'}</a></li>
            <li><a href="${isAm ? '/am/services/grooming/' : '/services/grooming/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'የቤት እንስሳት ጽዳት (Grooming)' : 'Pet Grooming & Hygiene'}</a></li>
            <li><a href="${isAm ? '/am/services/home-visits/' : '/services/home-visits/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'የቤት ለቤት ሕክምና' : 'Home-to-Home Visits'}</a></li>
            <li><a href="${isAm ? '/am/services/reproductive-care/' : '/services/reproductive-care/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'የመራቢያ ጤና አገልግሎት' : 'Reproductive Care'}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">${isAm ? 'ጠቃሚ መረጃዎች' : 'Clinic & Resources'}</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="${isAm ? '/am/about/' : '/about/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'ስለ እኛ' : 'About Us'}</a></li>
            <li><a href="${isAm ? '/am/supplies/' : '/supplies/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'የቤት እንስሳት ምግብ እና ቁሳቁሶች' : 'Pet Supplies & Nutrition'}</a></li>
            <li><a href="${isAm ? '/am/guides/' : '/guides/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'የቤት እንስሳት ጤና መመሪያዎች' : 'Pet Care Guides'}</a></li>
            <li><a href="${isAm ? '/am/contact/' : '/contact/'}" class="hover:text-teal-300 transition-colors">${isAm ? 'ያግኙን እና አቅጣጫ' : 'Contact & Directions'}</a></li>
            <li><a href="${switchHref}" class="text-teal-400 hover:text-teal-300 transition-colors">${isAm ? 'English Version' : 'በአማርኛ ይመልከቱ (Amharic)'}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">${isAm ? 'አድራሻ እና ሰዓት' : 'Contact & Hours'}</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2.5">
              <svg class="h-4 w-4 text-teal-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>${isAm ? SITE.locationAm : SITE.locationEn}</span>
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
              <span>${isAm ? SITE.hoursAm : SITE.hoursEn}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; ${new Date().getFullYear()} ${isAm ? SITE.brandNameAm : SITE.brandNameEn}. ${isAm ? 'መብቱ በሕግ የተጠበቀ ነው።' : 'All rights reserved.'}</p>
        <p>${isAm ? 'ሲኤምሲ፣ አዲስ አበባ፣ ኢትዮጵያ' : 'CMC, Addis Ababa, Ethiopia'}</p>
      </div>
    </div>
  </footer>

  <!-- Sticky Mobile Action Bar -->
  <div class="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md p-2.5 lg:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
    <div class="grid grid-cols-3 gap-2">
      <a href="${SITE.phoneHref}" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg bg-teal-600 py-2.5 text-xs font-semibold text-white">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
        <span>${isAm ? 'ይደውሉ' : 'Call'}</span>
      </a>
      <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg bg-navy-900 py-2.5 text-xs font-semibold text-white">
        <span>${isAm ? 'ዋትስአፕ' : 'WhatsApp'}</span>
      </a>
      <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="sticky_mobile" class="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2.5 text-xs font-semibold text-navy-900">
        <span>${isAm ? 'አቅጣጫ' : 'Directions'}</span>
      </a>
    </div>
  </div>

  <script src="/assets/main.js" defer></script>
</body>
</html>`;
}

