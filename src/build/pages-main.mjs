import fs from 'node:fs';
import path from 'node:path';
import { SITE } from './site-config.mjs';
import { escapeHtml, renderPage } from './layout.mjs';
import { SERVICES } from '../data/services.mjs';
import { GUIDES } from '../data/guides.mjs';

function loadTikTokVideos() {
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), 'src', 'assets', 'videos', 'videos.json'), 'utf8');
    const all = JSON.parse(raw);
    // Pick the 4 strongest clinical/pet-care videos (exclude generic #2026recap)
    const curated = all.filter((v) => !v.title.includes('2026recap')).slice(0, 4);
    return curated.length > 0 ? curated : all.slice(0, 4);
  } catch {
    return [];
  }
}

export function buildHomePage() {
  const featuredGuides = GUIDES.slice(0, 3);
  const videos = loadTikTokVideos();

  const amharicTags = {
    consultations: 'ምርመራ እና ሕክምና',
    vaccination: 'ክትባት እና መከላከያ',
    surgery: 'ቀዶ ሕክምና እና ቁስል',
    grooming: 'ጽዳት እና ውበት',
    'home-visits': 'የቤት ለቤት ሕክምና',
    'reproductive-care': 'የመራቢያ ጤና',
  };

  const serviceImages = {
    consultations: '/assets/images/facility-lab-800.webp',
    vaccination: '/assets/images/vaccination-care-800.webp',
    surgery: '/assets/images/facility-surgery-800.webp',
    grooming: '/assets/images/grooming-care-800.webp',
    'home-visits': '/assets/images/clinic-exterior-van-800.webp',
    'reproductive-care': '/assets/images/cat-care-800.webp',
  };

  const serviceCards = SERVICES.map((s) => {
    const t = s.en;
    const img = serviceImages[s.slug] || s.image;
    const amTag = amharicTags[s.slug] || '';
    return `
      <a href="/services/${s.slug}/" class="card-surface group flex flex-col justify-between">
        <div>
          <div class="mb-4 overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
            <img src="${img}" alt="${escapeHtml(s.imageAltEn)}" width="800" height="600" loading="lazy" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
          </div>
          ${amTag ? `<span class="inline-block text-xs font-semibold text-teal-700 mb-1">${amTag}</span>` : ''}
          <h3 class="text-lg font-bold text-navy-900 group-hover:text-teal-700 transition-colors mb-2">${escapeHtml(t.name)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(t.summary)}</p>
        </div>
        <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
          <span>Learn more &amp; book</span>
          <span aria-hidden="true">&rarr;</span>
        </span>
      </a>`;
  }).join('');

  const facilities = [
    {
      img: '/assets/images/facility-xray-800.webp',
      tag: 'ራጅ ክፍል • X-Ray Room',
      title: 'Digital Veterinary X-Ray',
      desc: 'Dedicated imaging room for fast skeletal, chest, and abdominal diagnostics for dogs and cats.',
    },
    {
      img: '/assets/images/facility-surgery-800.webp',
      tag: 'ቀዶ ሕክምና • Surgery & Monitoring',
      title: 'Surgical & Treatment Suite',
      desc: 'Equipped with stainless-steel operating table, patient vital monitor, oxygen support, and sterile autoclave.',
    },
    {
      img: '/assets/images/facility-lab-800.webp',
      tag: 'የምርመራ ላብራቶሪ • Diagnostic Lab',
      title: 'In-House Blood & Microscopy Lab',
      desc: 'Mindray hematology & chemistry analyzers and dual microscopes for rapid, accurate test results.',
    },
    {
      img: '/assets/images/facility-lab-2-800.webp',
      tag: 'የናሙና ምርመራ • Clinical Testing',
      title: 'Centrifuge & Sample Analysis',
      desc: 'On-site blood, parasite, and stool testing so your pet starts the right treatment without delay.',
    },
  ];

  const facilityCards = facilities
    .map(
      (f) => `
      <div class="card-surface p-4 flex flex-col">
        <div class="mb-3 overflow-hidden rounded-xl bg-slate-100 aspect-square">
          <img src="${f.img}" alt="${escapeHtml(f.title)}" width="800" height="800" loading="lazy" class="h-full w-full object-cover">
        </div>
        <span class="text-xs font-semibold text-teal-700 mb-1">${escapeHtml(f.tag)}</span>
        <h3 class="text-base font-bold text-navy-900 mb-1">${escapeHtml(f.title)}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(f.desc)}</p>
      </div>`
    )
    .join('');

  const videoCards = videos
    .map((v, idx) => {
      const poster = `/assets/videos/${v.cover.replace('.jpg', '-poster.webp')}`;
      const cleanTitle = v.title.replace(/#\S+/g, '').trim() || `Clinic Care Moment ${idx + 1}`;
      return `
      <div class="card-surface p-3 flex flex-col justify-between">
        <div>
          <div class="overflow-hidden rounded-xl bg-navy-950 aspect-[3/4] mb-3">
            <video controls preload="none" playsinline poster="${poster}" class="h-full w-full object-cover">
              <source src="/assets/videos/${v.file}" type="video/mp4">
            </video>
          </div>
          <p class="text-sm font-semibold text-navy-900 line-clamp-2 mb-1">${escapeHtml(cleanTitle)}</p>
        </div>
        <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-teal-700 hover:underline">
          Watch on TikTok (${SITE.tiktokHandle}) &rarr;
        </a>
      </div>`;
    })
    .join('');

  const guideCards = featuredGuides
    .map((g) => {
      const t = g.en;
      return `
      <a href="/guides/${g.slug}/" class="card-surface group flex flex-col justify-between">
        <div>
          <span class="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 mb-3">${escapeHtml(t.readTime)}</span>
          <h3 class="text-lg font-bold text-navy-900 group-hover:text-teal-700 transition-colors mb-2">${escapeHtml(t.title)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(t.summary)}</p>
        </div>
        <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
          <span>Read guide</span>
          <span aria-hidden="true">&rarr;</span>
        </span>
      </a>`;
    })
    .join('');

  const content = `
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-b from-navy-50/90 via-white to-white border-b border-slate-200/70">
      <div class="container-site py-12 sm:py-16 lg:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-6 space-y-5">
            <div class="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-teal-700">
              <span class="h-2 w-2 rounded-full bg-teal-600"></span>
              <span>ሰላም! • CMC, Addis Ababa • Open Daily 8:00 AM – 6:00 PM</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight">
              Veterinary Care for the Pets Who Are Part of Your Family
            </h1>

            <p class="text-sm sm:text-base font-semibold text-teal-700">
              የቤተሰብዎ አካል ለሆኑ ውሾች እና ድመቶች አስተማማኝ የእንስሳት ሕክምና — በሲኤምሲ፣ አዲስ አበባ።
            </p>

            <p class="text-base text-slate-600 leading-relaxed max-w-xl">
              From routine vaccinations and in-house lab &amp; X-ray diagnostics to soft-tissue surgery, grooming, and home-to-home vet visits (የቤት ለቤት ሕክምና), TOM Animal Clinic keeps Addis Ababa pets healthy.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a href="${SITE.phoneHref}" data-track-location="hero" class="btn-primary">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>Call ${SITE.phoneDisplay} (ይደውሉ)</span>
              </a>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="hero" class="btn-navy">
                <span>WhatsApp Us</span>
              </a>
              <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="hero" class="btn-outline">
                <span>Directions (አቅጣጫ)</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-navy-950 aspect-[4/3] sm:aspect-[16/11]">
              <video id="hero-video" autoplay muted loop playsinline poster="/assets/videos/tomvet-1-poster.webp" class="h-full w-full object-cover">
                <source src="/assets/videos/tomvet-1.mp4" type="video/mp4">
              </video>
              <button id="hero-video-mute-btn" type="button" aria-pressed="false" aria-label="Unmute video" class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/80 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold text-white border border-white/20 hover:bg-navy-900 transition-colors cursor-pointer">
                <svg id="hero-icon-muted" class="h-4 w-4 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>
                <svg id="hero-icon-unmuted" class="hidden h-4 w-4 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
                <span id="hero-video-mute-label">Unmute</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust & Quick Info Strip -->
    <section class="bg-navy-900 text-white py-6">
      <div class="container-site grid gap-4 sm:grid-cols-3 text-sm">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
          <div>
            <p class="font-semibold">CMC, Addis Ababa (ሲኤምሲ)</p>
            <p class="text-slate-300 text-xs">Easy access for CMC, Ayat, Summit &amp; Bole</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <div>
            <p class="font-semibold">${SITE.hours}</p>
            <p class="text-slate-300 text-xs">Call ahead before urgent arrivals</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </div>
          <div>
            <p class="font-semibold">Direct Vet Line &amp; WhatsApp</p>
            <a href="${SITE.phoneHref}" data-track-location="trust_strip" class="text-teal-300 hover:text-white text-xs font-semibold">${SITE.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- TikTok Video Showcase (Section 2 - Real Clinic Videos) -->
    ${
      videoCards
        ? `<section class="section-padding bg-white border-b border-slate-200/70">
      <div class="container-site">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">ከክሊኒካችን በቪዲዮ • Real Care in Action</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
              See Our Team Caring for Pets in Addis Ababa
            </h2>
            <p class="text-slate-600">
              Real clinic moments and pet care tips from our TikTok (<a href="${SITE.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-semibold hover:underline">${SITE.tiktokHandle}</a>).
            </p>
          </div>
          <a href="${SITE.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline text-xs">Follow ${SITE.tiktokHandle}</a>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          ${videoCards}
        </div>
      </div>
    </section>`
        : ''
    }

    <!-- Core Services -->
    <section class="section-padding bg-slate-50">
      <div class="container-site">
        <div class="max-w-2xl mb-10">
          <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">አገልግሎቶቻችን • Our Veterinary Services</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-3">
            Complete Care for Dogs, Cats &amp; Companion Pets
          </h2>
          <p class="text-slate-600">
            From routine checkups and vaccinations to surgical care, grooming, and mobile home visits across Addis Ababa.
          </p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${serviceCards}
        </div>
      </div>
    </section>

    <!-- Clinic Facilities Gallery (Uploaded Real Facility Photos) -->
    <section id="facilities" class="section-padding bg-white border-y border-slate-200/70">
      <div class="container-site">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">የክሊኒካችን መሣሪያዎች • Modern Clinic Facilities</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
              Equipped for Accurate Diagnosis &amp; Safe Treatment
            </h2>
            <p class="text-slate-600">
              Our CMC facility includes a dedicated X-Ray room, surgical &amp; monitoring suite, and in-house blood &amp; microscopy laboratory.
            </p>
          </div>
          <a href="${SITE.phoneHref}" data-track-location="facilities" class="btn-primary text-xs">Call to Book a Checkup</a>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          ${facilityCards}
        </div>
      </div>
    </section>

    <!-- Pet Supplies Banner -->
    <section class="py-12 bg-slate-50 border-y border-slate-200/70">
      <div class="container-site">
        <div class="rounded-2xl bg-navy-900 text-white p-8 sm:p-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-8 space-y-3">
            <span class="inline-block rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300">
              የቤት እንስሳት ምግብ እና ቁሳቁሶች • On-Site Pet Supplies
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-white">
              Pet Food, Treats, Accessories &amp; Hygiene Supplies
            </h2>
            <p class="text-slate-300 max-w-2xl">
              Alongside medical care, our CMC clinic stocks quality pet food, nutritional treats, collars, toys, and hygiene supplies. Message us on WhatsApp to check what’s in stock today.
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a href="/supplies/" class="btn-primary">Explore Supplies</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_banner" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Educational Guides -->
    <section class="section-padding bg-white">
      <div class="container-site">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">የጤና መመሪያዎች • Pet Care Guides</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
              Practical Advice for Addis Ababa Pet Owners
            </h2>
            <p class="text-slate-600">
              Local veterinary guides on vaccinations, parasite prevention, and everyday pet health.
            </p>
          </div>
          <a href="/guides/" class="text-sm font-semibold text-teal-700 hover:text-teal-800">
            View all guides &rarr;
          </a>
        </div>
        <div class="grid gap-6 md:grid-cols-3">
          ${guideCards}
        </div>
      </div>
    </section>

    <!-- Meet Our Team & Clinic Exterior / Mobile Van -->
    <section class="section-padding bg-slate-50 border-t border-slate-200/70">
      <div class="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-md bg-white aspect-[3/4]">
            <img src="/assets/images/clinic-team-800.webp" alt="Veterinary team at TOM Animal Clinic reception in Addis Ababa" width="800" height="1066" loading="lazy" class="h-full w-full object-cover">
          </div>
        </div>
        <div class="lg:col-span-7 space-y-6">
          <span class="block text-xs font-bold uppercase tracking-wider text-teal-700">የክሊኒካችን ቡድን • Our Team &amp; Mobile Clinic</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900">
            Friendly Veterinary Care — At Our CMC Clinic or Your Doorstep
          </h2>
          <p class="text-slate-600 leading-relaxed">
            Whether you bring your dog or cat to our CMC clinic or book a home-to-home visit in Addis Ababa, our team takes time to listen, examine gently, and guide you clearly.
          </p>
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white aspect-[16/9]">
            <img src="/assets/images/clinic-exterior-van-1200.webp" alt="TOM Veterinary Clinic storefront and mobile veterinary service van in Addis Ababa" width="1200" height="675" loading="lazy" class="h-full w-full object-cover">
          </div>
          <div class="flex flex-wrap gap-3">
            <a href="${SITE.phoneHref}" data-track-location="team_section" class="btn-primary">Call ${SITE.phoneDisplay}</a>
            <a href="/services/home-visits/" class="btn-outline">Home-to-Home Vet Visits &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Google Reviews, Feedback & Live CMC Map -->
    <section class="section-padding bg-white border-t border-slate-200/70">
      <div class="container-site grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div class="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/60 p-8 space-y-6">
          <div class="space-y-3">
            <span class="block text-xs font-bold uppercase tracking-wider text-teal-700">የደንበኞች አስተያየት • Google Reviews &amp; Location</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900">
              Visit Us in CMC or Share Your Feedback
            </h2>
            <p class="text-sm text-slate-700 leading-relaxed">
              Visited TOM Animal Clinic with your pet? Read verified Google Maps reviews from Addis Ababa pet owners or share your experience directly on Google.
            </p>
            <div class="pt-2 space-y-1.5 text-sm text-slate-800">
              <p><strong>Location:</strong> ${SITE.location} (${SITE.locationAm})</p>
              <p><strong>Hours:</strong> ${SITE.hours}</p>
              <p><strong>Phone / WhatsApp:</strong> <a href="${SITE.phoneHref}" class="font-semibold text-teal-700 underline">${SITE.phoneDisplay}</a></p>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a href="${SITE.googleReviewHref}" target="_blank" rel="noopener noreferrer" data-track-location="google_review" class="btn-primary text-center">
              Leave a Google Review (አስተያየት ይስጡ)
            </a>
            <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="final_cta" class="btn-navy text-center">
              Read Reviews &amp; Open Directions
            </a>
          </div>
        </div>
        <div class="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 shadow-sm min-h-[340px] bg-slate-100">
          <iframe
            title="TOM Animal Clinic Location in CMC, Addis Ababa"
            src="${SITE.mapsEmbedHref}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="h-full w-full min-h-[340px] border-0"
            allowfullscreen>
          </iframe>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: '/',
    title: 'TOM Animal Clinic | Veterinary Clinic in CMC, Addis Ababa',
    description:
      'TOM Animal Clinic in CMC, Addis Ababa — veterinary consultations, digital X-ray, lab diagnostics, dog & cat vaccinations, surgery, grooming, and home visits. Call 0916 707 093.',
    content,
  });
}

export function buildAboutPage() {
  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">ስለ እኛ • About TOM Animal Clinic</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          Compassionate, Diagnostic-Backed Veterinary Care in CMC, Addis Ababa
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          Serving dogs, cats, birds, and small companion animals with attentive examinations, modern equipment, and clear guidance for Ethiopian pet families.
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-10 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
          <h2 class="text-2xl font-bold text-navy-900">Our Approach to Animal Care (የእኛ የሕክምና አቀራረብ)</h2>
          <p>
            At TOM Animal Clinic (also known online through our companion site Tom Vet Clinic), we believe good veterinary care starts with understanding. We focus not only on treating illness, but also on listening carefully to pet owners, assessing each animal’s individual needs, and explaining clear next steps.
          </p>
          <p>
            Our CMC clinic combines hands-on clinical experience with in-house diagnostic tools — including digital X-ray imaging, hematology &amp; chemistry analyzers, and microscopy — so pets receive timely answers and focused treatment.
          </p>

          <h2 class="text-2xl font-bold text-navy-900 pt-2">Continuity With tomvetclinic.com</h2>
          <p>
            Both <strong>tomanimalclinic.com.et</strong> and our existing website <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-700 font-semibold underline">tomvetclinic.com</a> represent the same veterinary clinic in CMC, Addis Ababa, sharing the same phone number (${SITE.phoneDisplay}) and email (${SITE.email}).
          </p>
        </div>

        <aside class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm aspect-[3/4]">
            <img src="/assets/images/clinic-team-800.webp" alt="TOM Animal Clinic veterinary doctors in Addis Ababa" width="800" height="1066" loading="lazy" class="h-full w-full object-cover">
          </div>
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm aspect-square">
            <img src="/assets/images/facility-lab-800.webp" alt="TOM Animal Clinic diagnostic laboratory in CMC, Addis Ababa" width="800" height="800" loading="lazy" class="h-full w-full object-cover">
          </div>
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm aspect-[16/9]">
            <img src="/assets/images/legacy-clinic-800.webp" alt="TOM Animal Clinic / Tom Vet Clinic care in Addis Ababa" width="800" height="450" loading="lazy" class="h-full w-full object-cover">
          </div>
          <div class="card-surface bg-navy-900 text-white border-navy-800">
            <h3 class="text-lg font-bold text-white mb-3">Visit or Contact Our Clinic</h3>
            <ul class="space-y-2 text-sm text-slate-300 mb-5">
              <li><strong class="text-white">Location:</strong> ${SITE.location}</li>
              <li><strong class="text-white">Hours:</strong> ${SITE.hours}</li>
              <li><strong class="text-white">Phone / WhatsApp:</strong> ${SITE.phoneDisplay}</li>
            </ul>
            <div class="flex flex-wrap gap-3">
              <a href="${SITE.phoneHref}" data-track-location="about_sidebar" class="btn-primary text-xs">Call Clinic</a>
              <a href="/contact/" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800">Contact Page</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  `;

  return renderPage({
    path: '/about/',
    title: 'About Us | TOM Animal Clinic in CMC, Addis Ababa',
    description:
      'Learn about TOM Animal Clinic in CMC, Addis Ababa — our compassionate approach, X-ray & lab facilities, and commitment to responsible pet care in Ethiopia.',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'About Us', href: '/about/' },
    ],
    content,
  });
}

export function buildSuppliesPage() {
  const categories = [
    {
      tag: 'ምግብ እና ንጥረ-ምግብ',
      title: 'Pet Food & Nutritional Treats',
      desc: 'Balanced food options and nutritional treats selected for puppies, adult dogs, kittens, and adult cats.',
    },
    {
      tag: 'የንጽሕና ቁሳቁሶች',
      title: 'Hygiene & Coat Care Supplies',
      desc: 'Pet-safe shampoos, brushes, and everyday hygiene essentials to keep skin and coats clean.',
    },
    {
      tag: 'መጫወቻ እና መለዋወጫ',
      title: 'Accessories & Toys',
      desc: 'Collars, leashes, feeding bowls, and enrichment toys for daily exercise and comfort.',
    },
  ];

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">የቤት እንስሳት ምግብ እና ቁሳቁሶች • On-Site Supplies</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          Pet Supplies &amp; Nutrition in CMC, Addis Ababa
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          Alongside veterinary medical care, TOM Animal Clinic carries essential pet food, treats, hygiene supplies, and accessories on-site. Message us on WhatsApp or call to check current stock.
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site">
        <div class="grid gap-6 md:grid-cols-3 mb-12">
          ${categories
            .map(
              (c) => `
            <div class="card-surface flex flex-col justify-between">
              <div>
                <span class="inline-block text-xs font-semibold text-teal-700 mb-1">${c.tag}</span>
                <h2 class="text-xl font-bold text-navy-900 mb-3">${escapeHtml(c.title)}</h2>
                <p class="text-sm text-slate-600 leading-relaxed mb-6">${escapeHtml(c.desc)}</p>
              </div>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_card" class="btn-outline text-xs w-full">
                Check Availability on WhatsApp
              </a>
            </div>`
            )
            .join('')}
        </div>

        <div class="rounded-2xl bg-slate-50 border border-slate-200 p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 class="text-xl font-bold text-navy-900 mb-2">Need Guidance on Choosing the Right Food or Product?</h3>
            <p class="text-sm text-slate-600">Call ${SITE.phoneDisplay} or visit our CMC clinic so we can recommend options suited to your pet’s age and dietary needs.</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="${SITE.phoneHref}" data-track-location="supplies_cta" class="btn-primary">Call Clinic</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_cta" class="btn-navy">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: '/supplies/',
    title: 'Pet Supplies, Food & Accessories in Addis Ababa | TOM Animal Clinic',
    description:
      'Find pet food, nutritional treats, hygiene products, and accessories at TOM Animal Clinic in CMC, Addis Ababa. Check stock via WhatsApp: 0916 707 093.',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Pet Supplies', href: '/supplies/' },
    ],
    content,
  });
}

export function buildContactPage() {
  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <span class="block text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">ያግኙን • Contact &amp; Directions</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          Contact TOM Animal Clinic
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          Reach us directly by phone, WhatsApp, or email. Please call ahead before arriving for urgent cases or to arrange a home-to-home veterinary visit.
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7 grid gap-6 sm:grid-cols-2">
          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">Phone (ስልክ)</h2>
            <p class="text-sm text-slate-600 mb-4">Speak directly with our clinic team during working hours.</p>
            <a href="${SITE.phoneHref}" data-track-location="contact_card" class="btn-primary w-full text-center">${SITE.phoneDisplay}</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">WhatsApp (ዋትስአፕ)</h2>
            <p class="text-sm text-slate-600 mb-4">Send a message to ask about services, supplies, or visits.</p>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="contact_card" class="btn-navy w-full text-center">Message on WhatsApp</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">Email (ኢሜይል)</h2>
            <p class="text-sm text-slate-600 mb-3">For general inquiries and documentation.</p>
            <a href="mailto:${SITE.email}" class="text-sm font-semibold text-teal-700 hover:underline break-all">${SITE.email}</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">Working Hours (የሥራ ሰዓት)</h2>
            <p class="text-sm font-medium text-navy-900 mb-1">${SITE.hours}</p>
            <p class="text-xs text-slate-500">We recommend calling ahead to confirm availability before visiting.</p>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="card-surface h-full flex flex-col justify-between bg-slate-50/70">
            <div>
              <h2 class="text-xl font-bold text-navy-900 mb-3">Clinic Location (አድራሻ)</h2>
              <p class="text-base font-medium text-slate-800 mb-2">${SITE.location} (${SITE.locationAm})</p>
              <p class="text-sm text-slate-600 leading-relaxed mb-6">
                Our clinic is located in the CMC area of Addis Ababa. Use Google Maps directions below or call ${SITE.phoneDisplay} for local landmark guidance when you are nearby.
              </p>
            </div>
            <div class="space-y-3">
              <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="contact_directions" class="btn-primary w-full text-center">
                Open Directions in Google Maps
              </a>
              <a href="${SITE.googleReviewHref}" target="_blank" rel="noopener noreferrer" data-track-location="contact_review" class="btn-outline w-full text-center">
                Leave a Google Review (አስተያየት ይስጡ)
              </a>
              <p class="text-xs text-slate-500 text-center">
                Companion website: <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-700 underline">tomvetclinic.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="container-site mt-10">
        <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-slate-100 h-80 sm:h-96">
          <iframe
            title="TOM Animal Clinic Google Map in CMC, Addis Ababa"
            src="${SITE.mapsEmbedHref}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="h-full w-full border-0"
            allowfullscreen>
          </iframe>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: '/contact/',
    title: 'Contact & Directions | TOM Animal Clinic in CMC, Addis Ababa',
    description:
      'Contact TOM Animal Clinic in CMC, Addis Ababa. Phone & WhatsApp: 0916 707 093. Email: info@tomvetclinic.com. Open daily 8:00 AM – 6:00 PM.',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Contact', href: '/contact/' },
    ],
    content,
  });
}

export function build404Page() {
  const content = `
    <section class="section-padding">
      <div class="container-site max-w-2xl text-center space-y-6">
        <span class="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700">404</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900">Page Not Found / ገጹ አልተገኘም</h1>
        <p class="text-slate-600">
          The page you are looking for may have moved or does not exist. Return to our homepage, browse veterinary services, or contact us directly.
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <a href="/" class="btn-primary">Back to Homepage</a>
          <a href="/services/" class="btn-navy">View Services</a>
          <a href="/contact/" class="btn-outline">Contact (${SITE.phoneDisplay})</a>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    path: '/404.html',
    title: 'Page Not Found | TOM Animal Clinic',
    description: 'The requested page could not be found on TOM Animal Clinic.',
    noindex: true,
    content,
  });
}
