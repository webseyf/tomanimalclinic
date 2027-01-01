import { SITE } from './site-config.mjs';
import { escapeHtml, renderPage } from './layout.mjs';
import { SERVICES } from '../data/services.mjs';

const SERVICE_IMAGES = {
  consultations: '/assets/images/facility-lab-800.webp',
  vaccination: '/assets/images/vaccination-care-800.webp',
  surgery: '/assets/images/facility-surgery-800.webp',
  grooming: '/assets/images/grooming-care-800.webp',
  'home-visits': '/assets/images/clinic-exterior-van-800.webp',
  'reproductive-care': '/assets/images/cat-care-800.webp',
};

const AMHARIC_TAGS = {
  consultations: 'ምርመራ እና ሕክምና',
  vaccination: 'ክትባት እና መከላከያ',
  surgery: 'ቀዶ ሕክምና እና ቁስል',
  grooming: 'ጽዳት እና ውበት',
  'home-visits': 'የቤት ለቤት ሕክምና',
  'reproductive-care': 'የመራቢያ ጤና',
};

export function buildServicesIndexPage() {
  const cards = SERVICES.map((s) => {
    const t = s.en;
    const img = SERVICE_IMAGES[s.slug] || s.image;
    const amTag = AMHARIC_TAGS[s.slug] || '';
    return `
      <article class="card-surface flex flex-col justify-between">
        <div>
          <div class="mb-4 overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
            <img src="${img}" alt="${escapeHtml(s.imageAltEn)}" width="800" height="600" loading="lazy" class="h-full w-full object-cover">
          </div>
          ${amTag ? `<span class="inline-block text-xs font-semibold text-teal-700 mb-1">${amTag}</span>` : ''}
          <h2 class="text-xl font-bold text-navy-900 mb-2">${escapeHtml(t.name)}</h2>
          <p class="text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(t.summary)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a href="/services/${s.slug}/" class="btn-primary text-xs">View Service Details</a>
          <a href="${SITE.phoneHref}" data-track-location="services_index" class="text-xs font-semibold text-teal-700 hover:underline">${SITE.phoneDisplay}</a>
        </div>
      </article>`;
  }).join('');

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">አገልግሎቶቻችን • Veterinary Services</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          Veterinary Services in CMC, Addis Ababa
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          Comprehensive veterinary care for dogs, cats, birds, and small companion animals — from preventive vaccinations and lab/X-ray diagnostics to surgery, grooming, and mobile home visits.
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
            <h2 class="text-2xl font-bold text-white">Not Sure Which Service Your Pet Needs?</h2>
            <p class="text-sm text-slate-300">Call ${SITE.phoneDisplay} or message us on WhatsApp and describe your pet’s symptoms or needs.</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="${SITE.phoneHref}" data-track-location="services_bottom" class="btn-primary">Call Clinic</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="services_bottom" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: '/services/',
    title: 'Veterinary Services in Addis Ababa | TOM Animal Clinic',
    description:
      'Explore veterinary consultations, digital X-ray & lab diagnostics, dog and cat vaccinations, surgery, grooming, reproductive care, and home visits at TOM Animal Clinic in CMC, Addis Ababa.',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services/' },
    ],
    content,
  });
}

export function buildServiceDetailPage(service) {
  const t = service.en;
  const img = SERVICE_IMAGES[service.slug] || service.image;
  const amTag = AMHARIC_TAGS[service.slug] || '';
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const expectList = t.whatToExpect.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const prepList = t.preparation.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

  const relatedCards = related
    .map((r) => {
      const rt = r.en;
      return `
      <a href="/services/${r.slug}/" class="card-surface group block">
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
            ${amTag ? `${amTag} • ` : ''}CMC, Addis Ababa • Daily 8:00 AM – 6:00 PM
          </span>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900">${escapeHtml(t.name)}</h1>
          <p class="text-lg text-slate-600 leading-relaxed">${escapeHtml(t.intro)}</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="${SITE.phoneHref}" data-track-location="service_hero_${service.slug}" class="btn-primary">Call ${SITE.phoneDisplay}</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_hero_${service.slug}" class="btn-navy">Enquire on WhatsApp</a>
          </div>
        </div>
        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-md aspect-[4/3] bg-white">
            <img src="${img}" alt="${escapeHtml(service.imageAltEn)}" width="800" height="600" class="h-full w-full object-cover">
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-8 space-y-8 prose-article">
          <div>
            <h2 class="!mt-0">Which Pets This Service Is For</h2>
            <p>${escapeHtml(t.petsServed)}</p>
          </div>

          <div>
            <h2>What to Expect</h2>
            <ul>${expectList}</ul>
          </div>

          <div>
            <h2>How to Prepare</h2>
            <ul>${prepList}</ul>
          </div>
        </div>

        <aside class="lg:col-span-4 space-y-6">
          <div class="card-surface bg-teal-50/70 border-teal-200">
            <h3 class="text-lg font-bold text-navy-900 mb-2">Next Step (ቀጣይ እርምጃ)</h3>
            <p class="text-sm text-slate-700 mb-4">${escapeHtml(t.ctaText)}</p>
            <div class="space-y-2.5">
              <a href="${SITE.phoneHref}" data-track-location="service_sidebar_${service.slug}" class="btn-primary w-full text-center">Call ${SITE.phoneDisplay}</a>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_sidebar_${service.slug}" class="btn-navy w-full text-center">Message on WhatsApp</a>
              <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="service_sidebar_${service.slug}" class="btn-outline w-full text-center">Get Directions</a>
            </div>
          </div>
        </aside>
      </div>

      <div class="container-site mt-14 pt-10 border-t border-slate-200">
        <h2 class="text-xl font-bold text-navy-900 mb-6">Related Veterinary Services</h2>
        <div class="grid gap-6 sm:grid-cols-3">
          ${relatedCards}
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: `/services/${service.slug}/`,
    title: t.metaTitle,
    description: t.metaDescription,
    ogImage: img,
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services/' },
      { name: t.shortTitle, href: `/services/${service.slug}/` },
    ],
    content,
  });
}
