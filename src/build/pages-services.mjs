import { SITE } from './site-config.mjs';
import { escapeHtml, renderPage } from './layout.mjs';
import { SERVICES } from '../data/services.mjs';

export function buildServicesIndexPage(lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';

  const cards = SERVICES.map((s) => {
    const t = s[lang];
    return `
      <article class="card-surface flex flex-col justify-between">
        <div>
          <div class="mb-4 overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
            <img src="${s.image}" alt="${escapeHtml(isAm ? s.imageAltAm : s.imageAltEn)}" width="800" height="600" loading="lazy" class="h-full w-full object-cover">
          </div>
          <h2 class="text-xl font-bold text-navy-900 mb-2">${escapeHtml(t.name)}</h2>
          <p class="text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(t.summary)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a href="${prefix}/services/${s.slug}/" class="btn-primary text-xs">${isAm ? 'ዝርዝሩን ይመልከቱ' : 'View Service Details'}</a>
          <a href="${SITE.phoneHref}" data-track-location="services_index" class="text-xs font-semibold text-teal-700 hover:underline">${SITE.phoneDisplay}</a>
        </div>
      </article>`;
  }).join('');

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          ${isAm ? 'የእንስሳት ሕክምና አገልግሎቶቻችን' : 'Veterinary Services in CMC, Addis Ababa'}
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          ${
            isAm
              ? 'ለውሾች፣ ለድመቶች፣ ለአዕዋፍ እና ለትናንሽ የቤት እንስሳት የሚሰጡ የተሟላ የሕክምና፣ የመከላከያ፣ የቀዶ ሕክምና፣ የጽዳት እና የቤት ለቤት አገልግሎቶች።'
              : 'Comprehensive veterinary care for dogs, cats, birds, and small companion animals — from preventive vaccinations and checkups to surgery, grooming, and mobile home visits.'
          }
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site">
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${cards}
        </div>
      </div>
    </section>

    <section class="pb-16">
      <div class="container-site">
        <div class="rounded-2xl bg-navy-900 text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div class="space-y-2">
            <h2 class="text-2xl font-bold text-white">${isAm ? 'የትኛው አገልግሎት እንደሚያስፈልግዎ እርግጠኛ አይደሉም?' : 'Not Sure Which Service Your Pet Needs?'}</h2>
            <p class="text-sm text-slate-300">${isAm ? 'በ0916 707 093 ይደውሉ ወይም በዋትስአፕ ይጻፉልን — የእንስሳዎን ሁኔታ ነግረውን ትክክለኛውን አማራጭ እንጠቁምዎታለን።' : 'Call 0916 707 093 or message us on WhatsApp and describe your pet’s symptoms or needs.'}</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="${SITE.phoneHref}" data-track-location="services_bottom" class="btn-primary">${isAm ? 'አሁን ይደውሉ' : 'Call Clinic'}</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="services_bottom" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800">${isAm ? 'ዋትስአፕ' : 'WhatsApp'}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: isAm ? '/am/services/' : '/services/',
    altPath: isAm ? '/services/' : '/am/services/',
    title: isAm ? 'አገልግሎቶቻችን | ቶም የእንስሳት ሕክምና ክሊኒክ' : 'Veterinary Services in Addis Ababa | TOM Animal Clinic',
    description: isAm
      ? 'በሲኤምሲ፣ አዲስ አበባ የሚሰጡ የእንስሳት ሕክምና አገልግሎቶች፡ ምርመራ፣ ክትባት፣ ቀዶ ሕክምና፣ ጽዳት፣ የመራቢያ ጤና እና የቤት ለቤት ሕክምና።'
      : 'Explore veterinary consultations, dog and cat vaccinations, surgery, grooming, reproductive care, and home visits at TOM Animal Clinic in CMC, Addis Ababa.',
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'አገልግሎቶች' : 'Services', href: isAm ? '/am/services/' : '/services/' },
    ],
    content,
  });
}

export function buildServiceDetailPage(service, lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';
  const t = service[lang];
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const expectList = t.whatToExpect.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const prepList = t.preparation.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

  const relatedCards = related
    .map((r) => {
      const rt = r[lang];
      return `
      <a href="${prefix}/services/${r.slug}/" class="card-surface group block">
        <h3 class="font-bold text-navy-900 group-hover:text-teal-700 mb-1.5">${escapeHtml(rt.shortTitle)}</h3>
        <p class="text-xs text-slate-600">${escapeHtml(rt.summary)}</p>
      </a>`;
    })
    .join('');

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site grid gap-8 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="inline-block rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-semibold text-teal-700">
            ${isAm ? 'ሲኤምሲ፣ አዲስ አበባ • 8:00 AM – 6:00 PM' : 'CMC, Addis Ababa • Open Daily 8:00 AM – 6:00 PM'}
          </span>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900">${escapeHtml(t.name)}</h1>
          <p class="text-lg text-slate-600 leading-relaxed">${escapeHtml(t.intro)}</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="${SITE.phoneHref}" data-track-location="service_hero_${service.slug}" class="btn-primary">${isAm ? `ይደውሉ (${SITE.phoneDisplay})` : `Call ${SITE.phoneDisplay}`}</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_hero_${service.slug}" class="btn-navy">${isAm ? 'በዋትስአፕ ይጠይቁ' : 'Enquire on WhatsApp'}</a>
          </div>
        </div>
        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-md aspect-[4/3] bg-white">
            <img src="${service.image}" alt="${escapeHtml(isAm ? service.imageAltAm : service.imageAltEn)}" width="800" height="600" class="h-full w-full object-cover">
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-8 space-y-8 prose-article">
          <div>
            <h2 class="!mt-0">${isAm ? 'ይህ አገልግሎት ለማን ይሰጣል?' : 'Which Pets This Service Is For'}</h2>
            <p>${escapeHtml(t.petsServed)}</p>
          </div>

          <div>
            <h2>${isAm ? 'በአገልግሎቱ ወቅት ምን ይጠብቃሉ?' : 'What to Expect'}</h2>
            <ul>${expectList}</ul>
          </div>

          <div>
            <h2>${isAm ? 'ከመምጣትዎ በፊት እንዴት ይዘጋጃሉ?' : 'How to Prepare'}</h2>
            <ul>${prepList}</ul>
          </div>
        </div>

        <aside class="lg:col-span-4 space-y-6">
          <div class="card-surface bg-teal-50/70 border-teal-200">
            <h3 class="text-lg font-bold text-navy-900 mb-2">${isAm ? 'ቀጣይ እርምጃ' : 'Next Step'}</h3>
            <p class="text-sm text-slate-700 mb-4">${escapeHtml(t.ctaText)}</p>
            <div class="space-y-2.5">
              <a href="${SITE.phoneHref}" data-track-location="service_sidebar_${service.slug}" class="btn-primary w-full text-center">${isAm ? `ይደውሉ ${SITE.phoneDisplay}` : `Call ${SITE.phoneDisplay}`}</a>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_sidebar_${service.slug}" class="btn-navy w-full text-center">${isAm ? 'ዋትስአፕ መልዕክት' : 'Message on WhatsApp'}</a>
              <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_sidebar_${service.slug}" class="btn-outline w-full text-center">${isAm ? 'አቅጣጫ ይመልከቱ' : 'Get Directions'}</a>
            </div>
          </div>
        </aside>
      </div>

      <div class="container-site mt-14 pt-10 border-t border-slate-200">
        <h2 class="text-xl font-bold text-navy-900 mb-6">${isAm ? 'ሌሎች ተዛማጅ አገልግሎቶች' : 'Related Veterinary Services'}</h2>
        <div class="grid gap-6 sm:grid-cols-3">
          ${relatedCards}
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: `${prefix}/services/${service.slug}/`,
    altPath: isAm ? `/services/${service.slug}/` : `/am/services/${service.slug}/`,
    title: t.metaTitle,
    description: t.metaDescription,
    ogImage: service.image,
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'አገልግሎቶች' : 'Services', href: `${prefix}/services/` },
      { name: t.shortTitle, href: `${prefix}/services/${service.slug}/` },
    ],
    content,
  });
}

