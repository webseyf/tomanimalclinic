import { SITE } from './site-config.mjs';
import { escapeHtml, renderPage } from './layout.mjs';
import { GUIDES } from '../data/guides.mjs';
import { SERVICES } from '../data/services.mjs';

export function buildGuidesIndexPage(lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';

  const cards = GUIDES.map((g) => {
    const t = g[lang];
    return `
      <article class="card-surface flex flex-col justify-between">
        <div>
          <div class="mb-4 overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
            <img src="${g.image}" alt="${escapeHtml(isAm ? g.imageAltAm : g.imageAltEn)}" width="800" height="600" loading="lazy" class="h-full w-full object-cover">
          </div>
          <span class="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 mb-2">${escapeHtml(t.readTime)}</span>
          <h2 class="text-xl font-bold text-navy-900 mb-2">${escapeHtml(t.title)}</h2>
          <p class="text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(t.summary)}</p>
        </div>
        <a href="${prefix}/guides/${g.slug}/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800">
          <span>${isAm ? 'ሙሉውን መመሪያ ያንብቡ' : 'Read full guide'}</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </article>`;
  }).join('');

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          ${isAm ? 'የቤት እንስሳት ጤና እና እንክብካቤ መመሪያዎች' : 'Pet Care & Veterinary Guides'}
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          ${
            isAm
              ? 'በአዲስ አበባ ለሚኖሩ የውሻ እና የድመት ባለቤቶች የተዘጋጁ ጠቃሚ የክትባት፣ የጥገኛ ተዋሕስያን መከላከያ እና የጤና እንክብካቤ መረጃዎች።'
              : 'Practical, locally relevant pet care guides for dog and cat owners in Addis Ababa — covering vaccinations, parasite prevention, early illness signs, and puppy or kitten care.'
          }
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        ${cards}
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: `${prefix}/guides/`,
    altPath: isAm ? '/guides/' : '/am/guides/',
    title: isAm ? 'የቤት እንስሳት ጤና መመሪያዎች | ቶም የእንስሳት ሕክምና ክሊኒክ' : 'Pet Care Guides & Resources | TOM Animal Clinic Addis Ababa',
    description: isAm
      ? 'ስለ ውሻ እና ድመት ክትባት፣ የትላትልና ቁንጫ መከላከያ እንዲሁም የቡችላ እንክብካቤ በአዲስ አበባ የተዘጋጁ ጽሑፎች።'
      : 'Educational guides on dog and cat vaccination in Ethiopia, parasite prevention, puppy care, and recognizing when your pet needs a vet in Addis Ababa.',
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'የጤና መመሪያዎች' : 'Pet Care Guides', href: `${prefix}/guides/` },
    ],
    content,
  });
}

export function buildGuideArticlePage(guide, lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';
  const t = guide[lang];
  const relatedService = SERVICES.find((s) => s.slug === guide.relatedServiceSlug) || SERVICES[0];
  const relatedServiceT = relatedService[lang];

  const sectionsHtml = t.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : '';
      return `<h2>${escapeHtml(sec.h2)}</h2>${paras}${bullets}`;
    })
    .join('');

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t.title,
    description: t.metaDescription,
    image: `${SITE.domain}${guide.image}`,
    datePublished: guide.datePublished,
    inLanguage: lang,
    publisher: {
      '@type': 'Organization',
      name: SITE.brandNameEn,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/assets/logo.svg`,
      },
    },
  };

  const content = `
    <article>
      <header class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
        <div class="container-site max-w-4xl space-y-4">
          <div class="flex flex-wrap items-center gap-3 text-xs font-semibold text-teal-700">
            <span class="rounded-full bg-teal-100/80 px-3 py-1">${escapeHtml(t.readTime)}</span>
            <span class="text-slate-500">${isAm ? 'ሲኤምሲ፣ አዲስ አበባ' : 'CMC, Addis Ababa'}</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight">${escapeHtml(t.title)}</h1>
          <p class="text-lg text-slate-600 leading-relaxed">${escapeHtml(t.summary)}</p>
        </div>
      </header>

      <div class="section-padding">
        <div class="container-site max-w-4xl">
          <div class="mb-8 overflow-hidden rounded-2xl border border-slate-200 aspect-[16/9] bg-slate-100">
            <img src="${guide.image}" alt="${escapeHtml(isAm ? guide.imageAltAm : guide.imageAltEn)}" width="1200" height="675" class="h-full w-full object-cover">
          </div>

          <div class="prose-article">
            ${sectionsHtml}
          </div>

          <!-- Related Service & CTA Box -->
          <div class="mt-12 rounded-2xl border border-teal-200 bg-teal-50/60 p-6 sm:p-8 space-y-4">
            <h2 class="text-xl font-bold text-navy-900">${isAm ? 'ቀጣይ እርምጃ እና ተዛማጅ አገልግሎት' : 'Need Veterinary Support?'}</h2>
            <p class="text-sm text-slate-700">
              ${
                isAm
                  ? `ለተጨማሪ ምርመራ ወይም የክትባት ቀጠሮ <a href="${prefix}/services/${relatedService.slug}/" class="font-semibold text-teal-700 underline">${escapeHtml(relatedServiceT.name)}</a> ገጻችንን ይመልከቱ ወይም በቀጥታ በ${SITE.phoneDisplay} ይደውሉ።`
                  : `Explore our <a href="${prefix}/services/${relatedService.slug}/" class="font-semibold text-teal-700 underline">${escapeHtml(relatedServiceT.name)}</a> page or contact TOM Animal Clinic directly at ${SITE.phoneDisplay}.`
              }
            </p>
            <div class="flex flex-wrap gap-3">
              <a href="${SITE.phoneHref}" data-track-location="guide_cta_${guide.slug}" class="btn-primary text-xs">${isAm ? `ይደውሉ ${SITE.phoneDisplay}` : `Call ${SITE.phoneDisplay}`}</a>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="guide_cta_${guide.slug}" class="btn-navy text-xs">${isAm ? 'ዋትስአፕ' : 'WhatsApp'}</a>
              <a href="${prefix}/services/${relatedService.slug}/" class="btn-outline text-xs">${escapeHtml(relatedServiceT.shortTitle)}</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;

  return renderPage({
    lang,
    path: `${prefix}/guides/${guide.slug}/`,
    altPath: isAm ? `/guides/${guide.slug}/` : `/am/guides/${guide.slug}/`,
    title: t.metaTitle,
    description: t.metaDescription,
    ogImage: guide.image,
    ogType: 'article',
    extraJsonLd: [articleJsonLd],
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'የጤና መመሪያዎች' : 'Pet Care Guides', href: `${prefix}/guides/` },
      { name: t.shortTitle, href: `${prefix}/guides/${guide.slug}/` },
    ],
    content,
  });
}

