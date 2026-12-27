import { SITE } from './site-config.mjs';
import { escapeHtml, renderPage } from './layout.mjs';
import { SERVICES } from '../data/services.mjs';
import { GUIDES } from '../data/guides.mjs';

export function buildHomePage(lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';
  const featuredGuides = GUIDES.slice(0, 3);

  const serviceCards = SERVICES.map((s) => {
    const t = s[lang];
    return `
      <a href="${prefix}/services/${s.slug}/" class="card-surface group flex flex-col justify-between">
        <div>
          <div class="mb-4 overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
            <img src="${s.image}" alt="${escapeHtml(isAm ? s.imageAltAm : s.imageAltEn)}" width="800" height="600" loading="lazy" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
          </div>
          <h3 class="text-lg font-bold text-navy-900 group-hover:text-teal-700 transition-colors mb-2">${escapeHtml(t.name)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(t.summary)}</p>
        </div>
        <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
          <span>${isAm ? 'ዝርዝሩን ይመልከቱ' : 'Learn more'}</span>
          <span aria-hidden="true">&rarr;</span>
        </span>
      </a>`;
  }).join('');

  const guideCards = featuredGuides
    .map((g) => {
      const t = g[lang];
      return `
      <a href="${prefix}/guides/${g.slug}/" class="card-surface group flex flex-col justify-between">
        <div>
          <span class="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 mb-3">${escapeHtml(t.readTime)}</span>
          <h3 class="text-lg font-bold text-navy-900 group-hover:text-teal-700 transition-colors mb-2">${escapeHtml(t.title)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(t.summary)}</p>
        </div>
        <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
          <span>${isAm ? 'መመሪያውን ያንብቡ' : 'Read guide'}</span>
          <span aria-hidden="true">&rarr;</span>
        </span>
      </a>`;
    })
    .join('');

  const content = `
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-b from-navy-50/80 via-white to-white border-b border-slate-200/70">
      <div class="container-site py-12 sm:py-16 lg:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-6 space-y-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-teal-700">
              <span class="h-2 w-2 rounded-full bg-teal-600"></span>
              <span>${isAm ? 'ሲኤምሲ፣ አዲስ አበባ • በየቀኑ 8:00 AM – 6:00 PM' : 'CMC, Addis Ababa • Open Daily 8:00 AM – 6:00 PM'}</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight">
              ${
                isAm
                  ? 'የቤተሰብዎ አካል ለሆኑ የቤት እንስሳት አስተማማኝ የእንስሳት ሕክምና'
                  : 'Veterinary Care for the Pets Who Are Part of Your Family'
              }
            </h1>

            <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              ${
                isAm
                  ? 'በሲኤምሲ፣ አዲስ አበባ የሚገኘው ቶም የእንስሳት ሕክምና ክሊኒክ ለውሾች፣ ለድመቶች፣ ለአዕዋፍ እና ለሌሎች ትናንሽ የቤት እንስሳት ምርመራ፣ ክትባት፣ ቀዶ ሕክምና፣ ጽዳት እና የቤት ለቤት አገልግሎት ይሰጣል።'
                  : 'Located in CMC, Addis Ababa, TOM Animal Clinic provides medical consultations, vaccinations, surgery, grooming, and home-to-home veterinary visits for dogs, cats, birds, and small pets.'
              }
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a href="${SITE.phoneHref}" data-track-location="hero" class="btn-primary">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>${isAm ? `ይደውሉ (${SITE.phoneDisplay})` : `Call ${SITE.phoneDisplay}`}</span>
              </a>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="hero" class="btn-navy">
                <span>${isAm ? 'በዋትስአፕ ያግኙን' : 'WhatsApp Us'}</span>
              </a>
              <a href="${prefix}/services/" class="btn-outline">
                <span>${isAm ? 'አገልግሎቶችን ይመልከቱ' : 'View Services'}</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-100 aspect-[16/10]">
              <img src="/assets/images/hero-vet-1200.webp" alt="${
                isAm ? 'በቶም የእንስሳት ሕክምና ክሊኒክ ውስጥ የእንስሳት ሐኪም ውሻን ሲመረምር' : 'Veterinarian gently examining a golden-brown dog in a bright clinic room'
              }" width="1200" height="675" fetchpriority="high" class="h-full w-full object-cover">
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
            <p class="font-semibold">${isAm ? 'አድራሻ' : 'Clinic Location'}</p>
            <p class="text-slate-300 text-xs">${isAm ? SITE.locationAm : SITE.locationEn}</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <div>
            <p class="font-semibold">${isAm ? 'የሥራ ሰዓት' : 'Working Hours'}</p>
            <p class="text-slate-300 text-xs">${isAm ? SITE.hoursAm : SITE.hoursEn}</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </div>
          <div>
            <p class="font-semibold">${isAm ? 'ቀጥታ ስልክ እና ዋትስአፕ' : 'Direct Phone & WhatsApp'}</p>
            <a href="${SITE.phoneHref}" data-track-location="trust_strip" class="text-teal-300 hover:text-white text-xs font-semibold">${SITE.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Services -->
    <section class="section-padding bg-white">
      <div class="container-site">
        <div class="max-w-2xl mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-3">
            ${isAm ? 'ዋና ዋና የእንስሳት ሕክምና አገልግሎቶቻችን' : 'Our Veterinary Services'}
          </h2>
          <p class="text-slate-600">
            ${
              isAm
                ? 'ከመደበኛ የጤና ምርመራ እና ክትባት እስከ ቀዶ ሕክምና እና የቤት ለቤት አገልግሎት ድረስ ለቤት እንስሳዎ የተሟላ እንክብካቤ እንሰጣለን።'
                : 'From routine wellness exams and vaccinations to surgical care, grooming, and mobile house calls in Addis Ababa.'
            }
          </p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${serviceCards}
        </div>
      </div>
    </section>

    <!-- Why Choose TOM Animal Clinic -->
    <section class="section-padding bg-slate-50 border-y border-slate-200/70">
      <div class="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm aspect-[4/3] bg-white">
            <img src="/assets/images/cat-care-800.webp" alt="${
              isAm ? 'ድመት በክሊኒክ ውስጥ በጥንቃቄ ስትመረመር' : 'Healthy tabby cat calmly examined at the veterinary clinic'
            }" width="800" height="600" loading="lazy" class="h-full w-full object-cover">
          </div>
        </div>
        <div class="lg:col-span-7 space-y-6">
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900">
            ${isAm ? 'በቶም የእንስሳት ሕክምና ክሊኒክ የምንከተለው አሠራር' : 'How We Care for Your Pets'}
          </h2>
          <p class="text-slate-600">
            ${
              isAm
                ? 'ጥሩ የእንስሳት ሕክምና የሚጀምረው እንስሳውን እና ባለቤቱን በጥሞና በማዳመጥ ነው ብለን እናምናለን።'
                : 'We believe reliable veterinary care starts with listening carefully to pet owners, examining each animal patiently, and explaining clear next steps.'
            }
          </p>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-xl bg-white p-5 border border-slate-200/80">
              <h3 class="font-bold text-navy-900 mb-1.5">${isAm ? 'ግልጽ የሐኪም ምክር' : 'Clear, Honest Communication'}</h3>
              <p class="text-sm text-slate-600">${isAm ? 'ስለ እንስሳዎ ጤና፣ ስለሚያስፈልጉ ምርመራዎች እና ስለ ሕክምና አማራጮች በግልጽ እናስረዳለን።' : 'We explain findings, treatment options, and home care instructions in plain, practical language.'}</p>
            </div>
            <div class="rounded-xl bg-white p-5 border border-slate-200/80">
              <h3 class="font-bold text-navy-900 mb-1.5">${isAm ? 'መከላከያን ያስቀደመ እንክብካቤ' : 'Preventive-First Focus'}</h3>
              <p class="text-sm text-slate-600">${isAm ? 'ወቅታዊ ክትባት፣ የትላትል መድኃኒት እና የጥገኛ ተዋሕስያን መከላከያ በሽታዎችን አስቀድሞ ለመከላከል ይረዳል።' : 'Custom vaccination schedules, deworming, and parasite control keep pets healthier long-term.'}</p>
            </div>
            <div class="rounded-xl bg-white p-5 border border-slate-200/80">
              <h3 class="font-bold text-navy-900 mb-1.5">${isAm ? 'የቤት ለቤት አማራጭ' : 'Home-to-Home Option'}</h3>
              <p class="text-sm text-slate-600">${isAm ? 'መጓዝ ለማይችሉ፣ ለታመሙ ወይም ለትናንሽ ቡችላዎች በቤትዎ ድረስ በመምጣት አገልግሎት እንሰጣለን።' : 'House calls are available in Addis Ababa when pets are too stressed, young, or unwell to travel.'}</p>
            </div>
            <div class="rounded-xl bg-white p-5 border border-slate-200/80">
              <h3 class="font-bold text-navy-900 mb-1.5">${isAm ? 'በሲኤምሲ ቀላል ተደራሽነት' : 'Accessible in CMC'}</h3>
              <p class="text-sm text-slate-600">${isAm ? 'በሲኤምሲ፣ አዲስ አበባ በቀላሉ የሚገኝ ክሊኒክ እና ቀጥታ የስልክ/ዋትስአፕ ግንኙነት።' : 'Conveniently located in CMC, Addis Ababa with direct phone and WhatsApp access.'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pet Supplies Banner -->
    <section class="section-padding bg-white">
      <div class="container-site">
        <div class="rounded-2xl bg-navy-900 text-white p-8 sm:p-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-8 space-y-3">
            <span class="inline-block rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300">
              ${isAm ? 'በክሊኒኩ የሚገኙ ቁሳቁሶች' : 'On-Site Pet Supplies'}
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-white">
              ${isAm ? 'የቤት እንስሳት ምግብ፣ መጫወቻዎች እና የንጽሕና ቁሳቁሶች' : 'Pet Food, Treats, Accessories & Hygiene Supplies'}
            </h2>
            <p class="text-slate-300 max-w-2xl">
              ${
                isAm
                  ? 'ከሕክምና አገልግሎት በተጨማሪ ለውሾች እና ለድመቶች የሚሆኑ የተመጣጠኑ ምግቦችን፣ መጫወቻዎችን እና የንጽሕና መጠበቂያዎችን በክሊኒካችን ማግኘት ይችላሉ።'
                  : 'Alongside veterinary care, our CMC clinic stocks pet food, nutritional treats, accessories, toys, and hygiene supplies. Message us on WhatsApp to check current stock.'
              }
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a href="${prefix}/supplies/" class="btn-primary">${isAm ? 'ቁሳቁሶችን ይመልከቱ' : 'Explore Supplies'}</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_banner" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors">
              ${isAm ? 'በዋትስአፕ ይጠይቁ' : 'Ask on WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Educational Guides -->
    <section class="section-padding bg-slate-50 border-t border-slate-200/70">
      <div class="container-site">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
              ${isAm ? 'የቤት እንስሳት ጤና መመሪያዎች' : 'Pet Care Guides for Addis Ababa Owners'}
            </h2>
            <p class="text-slate-600">
              ${isAm ? 'ውሻዎን እና ድመትዎን በተሻለ ሁኔታ ለመንከባከብ የሚረዱ ተግባራዊ ጽሑፎች።' : 'Practical veterinary information on vaccinations, parasite prevention, and everyday pet care.'}
            </p>
          </div>
          <a href="${prefix}/guides/" class="text-sm font-semibold text-teal-700 hover:text-teal-800">
            ${isAm ? 'ሁሉንም መመሪያዎች ይመልከቱ →' : 'View all guides →'}
          </a>
        </div>
        <div class="grid gap-6 md:grid-cols-3">
          ${guideCards}
        </div>
      </div>
    </section>

    <!-- Final Contact / Directions CTA -->
    <section class="section-padding bg-white border-t border-slate-200/70">
      <div class="container-site">
        <div class="rounded-2xl border border-teal-200 bg-teal-50/60 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div class="space-y-3 max-w-2xl">
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900">
              ${isAm ? 'ወደ ክሊኒካችን ለመምጣት ወይም ምክር ለማግኘት ዝግጁ ነዎት?' : 'Need Veterinary Advice or Planning a Visit in CMC?'}
            </h2>
            <p class="text-slate-700">
              ${
                isAm
                  ? `በየቀኑ ከጠዋቱ 2:00 እስከ 12:00 (8:00 AM – 6:00 PM) ክፍት ነን። ለአስቸኳይ ጉዳዮች ወይም ለቤት ለቤት አገልግሎት ከመምጣትዎ በፊት በ${SITE.phoneDisplay} ይደውሉ።`
                  : `We are open daily from 8:00 AM to 6:00 PM in CMC, Addis Ababa. Call or message us on WhatsApp at ${SITE.phoneDisplay} before arriving for urgent cases or home visits.`
              }
            </p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="${SITE.phoneHref}" data-track-location="final_cta" class="btn-primary">${isAm ? `ይደውሉ ${SITE.phoneDisplay}` : `Call ${SITE.phoneDisplay}`}</a>
            <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="final_cta" class="btn-outline">${isAm ? 'በካርታ አቅጣጫ ይመልከቱ' : 'Get Directions'}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: isAm ? '/am/' : '/',
    altPath: isAm ? '/' : '/am/',
    title: isAm
      ? 'ቶም የእንስሳት ሕክምና ክሊኒክ | በሲኤምሲ፣ አዲስ አበባ'
      : 'TOM Animal Clinic | Veterinary Clinic in CMC, Addis Ababa',
    description: isAm
      ? 'በሲኤምሲ፣ አዲስ አበባ ለውሾች፣ ለድመቶች እና ለቤት እንስሳት ምርመራ፣ ክትባት፣ ቀዶ ሕክምና፣ ጽዳት እና የቤት ለቤት ሕክምና አገልግሎት። በ0916 707 093 ይደውሉ።'
      : 'Trusted veterinary clinic in CMC, Addis Ababa offering consultations, dog & cat vaccinations, surgery, grooming, home visits, and pet supplies. Call 0916 707 093.',
    content,
  });
}

export function buildAboutPage(lang) {
  const isAm = lang === 'am';
  const prefix = isAm ? '/am' : '';
  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          ${isAm ? 'ስለ ቶም የእንስሳት ሕክምና ክሊኒክ' : 'About TOM Animal Clinic'}
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          ${
            isAm
              ? 'በሲኤምሲ፣ አዲስ አበባ ለውሾች፣ ለድመቶች፣ ለአዕዋፍ እና ለትናንሽ የቤት እንስሳት ሙያዊ እና ርኅራኄ የተሞላበት የእንስሳት ሕክምና አገልግሎት እንሰጣለን።'
              : 'Serving companion animals and pet owners in CMC, Addis Ababa with attentive medical care, preventive health guidance, and practical veterinary support.'
          }
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-10 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
          <h2 class="text-2xl font-bold text-navy-900">${isAm ? 'የእኛ የሕክምና አቀራረብ' : 'Our Approach to Animal Care'}</h2>
          <p>
            ${
              isAm
                ? 'ጥሩ የእንስሳት ሕክምና የሚጀምረው በመረዳት ነው። በቶም የእንስሳት ሕክምና ክሊኒክ (በቀድሞ ድረ-ገጻችን Tom Vet Clinic በመባልም የምንታወቀው) ትኩረታችን ሕመምን ማከም ብቻ ሳይሆን የእንስሳት ባለቤቶችን በጥሞና መስማት፣ የእያንዳንዱን እንስሳ ሁኔታ መገምገም እና ግልጽ የሆነ የቀጣይ እንክብካቤ መመሪያ መስጠት ነው።'
                : 'At TOM Animal Clinic (also known online through our companion site Tom Vet Clinic), we believe good veterinary care starts with understanding. We focus not only on treating illness, but also on listening carefully to pet owners, assessing each animal’s individual needs, and explaining clear next steps.'
            }
          </p>
          <p>
            ${
              isAm
                ? 'በአዲስ አበባ ኃላፊነት የተሞላበት የቤት እንስሳት አያያዝ እንዲዳብር በክትባት፣ በጥገኛ ተዋሕስያን መከላከያ፣ በመራቢያ ጤና ምክክር እና በዕለት ተዕለት የጤና እንክብካቤ ዙሪያ ትምህርታዊ መረጃዎችን እናቀርባለን።'
                : 'We are committed to supporting responsible pet ownership in Addis Ababa through preventive medicine, timely vaccinations, parasite control, reproductive health guidance, and practical education for pet families.'
            }
          </p>

          <h2 class="text-2xl font-bold text-navy-900 pt-2">${isAm ? 'ከ tomvetclinic.com ጋር ያለው ግንኙነት' : 'Continuity With tomvetclinic.com'}</h2>
          <p>
            ${
              isAm
                ? `ይህ ድረ-ገጽ (tomanimalclinic.com.et) እና ቀዳሚው ድረ-ገጻችን <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-700 font-semibold underline">tomvetclinic.com</a> ሁለቱም በሲኤምሲ፣ አዲስ አበባ የሚገኘውን አንዱን ክሊኒካችንን የሚወክሉ ሲሆን አንድ ዓይነት የስልክ (${SITE.phoneDisplay}) እና የኢሜይል (${SITE.email}) አድራሻ ይጠቀማሉ።`
                : `Both <strong>tomanimalclinic.com.et</strong> and our existing website <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-700 font-semibold underline">tomvetclinic.com</a> represent the same veterinary clinic in CMC, Addis Ababa, sharing the same phone number (${SITE.phoneDisplay}) and email (${SITE.email}).`
            }
          </p>
        </div>

        <aside class="lg:col-span-5 space-y-6">
          <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm aspect-[4/3]">
            <img src="/assets/images/vaccination-care-800.webp" alt="${isAm ? 'ቡችላ በክሊኒክ ውስጥ የጤና ምርመራ ሲደረግለት' : 'Puppy receiving a gentle health check at the clinic'}" width="800" height="600" loading="lazy" class="h-full w-full object-cover">
          </div>
          <div class="card-surface bg-navy-900 text-white border-navy-800">
            <h3 class="text-lg font-bold text-white mb-3">${isAm ? 'ክሊኒካችንን ያግኙ' : 'Visit or Contact Our Clinic'}</h3>
            <ul class="space-y-2 text-sm text-slate-300 mb-5">
              <li><strong class="text-white">${isAm ? 'አድራሻ፡' : 'Location:'}</strong> ${isAm ? SITE.locationAm : SITE.locationEn}</li>
              <li><strong class="text-white">${isAm ? 'ሰዓት፡' : 'Hours:'}</strong> ${isAm ? SITE.hoursAm : SITE.hoursEn}</li>
              <li><strong class="text-white">${isAm ? 'ስልክ / ዋትስአፕ፡' : 'Phone / WhatsApp:'}</strong> ${SITE.phoneDisplay}</li>
            </ul>
            <div class="flex flex-wrap gap-3">
              <a href="${SITE.phoneHref}" data-track-location="about_sidebar" class="btn-primary text-xs">${isAm ? 'አሁን ይደውሉ' : 'Call Clinic'}</a>
              <a href="${prefix}/contact/" class="inline-flex items-center justify-center rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800">${isAm ? 'ያግኙን' : 'Contact Page'}</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: isAm ? '/am/about/' : '/about/',
    altPath: isAm ? '/about/' : '/am/about/',
    title: isAm ? 'ስለ እኛ | ቶም የእንስሳት ሕክምና ክሊኒክ (ሲኤምሲ፣ አዲስ አበባ)' : 'About Us | TOM Animal Clinic in CMC, Addis Ababa',
    description: isAm
      ? 'በሲኤምሲ፣ አዲስ አበባ ስለሚገኘው ቶም የእንስሳት ሕክምና ክሊኒክ፣ ስለ አገልግሎት አቀራረባችን እና ለቤት እንስሳት ስላለን ቁርጠኝነት ይወቁ።'
      : 'Learn about TOM Animal Clinic in CMC, Addis Ababa, our compassionate approach to veterinary medicine, and our commitment to responsible pet care.',
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'ስለ እኛ' : 'About Us', href: isAm ? '/am/about/' : '/about/' },
    ],
    content,
  });
}

export function buildSuppliesPage(lang) {
  const isAm = lang === 'am';
  const categories = [
    {
      title: isAm ? 'የቤት እንስሳት ምግብ እና ንጥረ-ምግቦች' : 'Pet Food & Nutritional Treats',
      desc: isAm
        ? 'ለቡችላዎች፣ ለጎለመሱ ውሾች እና ለድመቶች የተዘጋጁ የተመጣጠኑ ምግቦች እና ጤናማ ማቆያዎች።'
        : 'Balanced food options and nutritional treats selected for puppies, adult dogs, kittens, and adult cats.',
    },
    {
      title: isAm ? 'የንጽሕና እና የፀጉር እንክብካቤ ቁሳቁሶች' : 'Hygiene & Coat Care Supplies',
      desc: isAm
        ? 'ለእንስሳት ቆዳ ተስማሚ የሆኑ ሻምፖዎች፣ ብሩሾች እና የመደበኛ ንጽሕና መጠበቂያ ቁሳቁሶች።'
        : 'Pet-safe shampoos, brushes, and everyday hygiene essentials to keep skin and coats clean.',
    },
    {
      title: isAm ? 'መጫወቻዎች እና መለዋወጫዎች' : 'Accessories & Toys',
      desc: isAm
        ? 'ማሰሪያዎች፣ አንገትጌዎች፣ የምግብ ሳህኖች እና የቤት እንስሳዎን ንቁ የሚያደርጉ መጫወቻዎች።'
        : 'Collars, leashes, feeding bowls, and enrichment toys for daily exercise and comfort.',
    },
  ];

  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          ${isAm ? 'የቤት እንስሳት ምግብ እና ቁሳቁሶች' : 'Pet Supplies & Nutrition in CMC, Addis Ababa'}
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          ${
            isAm
              ? 'በክሊኒካችን ውስጥ ለውሾች እና ለድመቶች የሚያስፈልጉ መሠረታዊ ምግቦችን፣ የንጽሕና መጠበቂያዎችን እና ቁሳቁሶችን ማግኘት ይችላሉ። የዕቃዎቹን መኖር ለማረጋገጥ በዋትስአፕ ወይም በስልክ ይጠይቁን።'
              : 'Alongside veterinary medical care, TOM Animal Clinic carries essential pet food, treats, hygiene supplies, and accessories on-site. Message us on WhatsApp or call to check current availability.'
          }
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
                <h2 class="text-xl font-bold text-navy-900 mb-3">${escapeHtml(c.title)}</h2>
                <p class="text-sm text-slate-600 leading-relaxed mb-6">${escapeHtml(c.desc)}</p>
              </div>
              <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_card" class="btn-outline text-xs w-full">
                ${isAm ? 'በዋትስአፕ መኖሩን ይጠይቁ' : 'Check Availability on WhatsApp'}
              </a>
            </div>`
            )
            .join('')}
        </div>

        <div class="rounded-2xl bg-slate-50 border border-slate-200 p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 class="text-xl font-bold text-navy-900 mb-2">${isAm ? 'ስለ ምግብ ወይም ቁሳቁስ ምክር ይፈልጋሉ?' : 'Need Guidance on Choosing the Right Food or Product?'}</h3>
            <p class="text-sm text-slate-600">${isAm ? 'በሲኤምሲ ክሊኒካችን ሲመጡ ወይም በ0916 707 093 ሲደውሉ እንደ እንስሳዎ ዕድሜ እና ጤና ተስማሚ ምርጫ እንመክራለን።' : 'Call 0916 707 093 or visit our CMC clinic so we can recommend options suited to your pet’s age and dietary needs.'}</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="${SITE.phoneHref}" data-track-location="supplies_cta" class="btn-primary">${isAm ? 'ይደውሉ' : 'Call Clinic'}</a>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="supplies_cta" class="btn-navy">${isAm ? 'ዋትስአፕ' : 'WhatsApp'}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: isAm ? '/am/supplies/' : '/supplies/',
    altPath: isAm ? '/supplies/' : '/am/supplies/',
    title: isAm ? 'የቤት እንስሳት ምግብ እና ቁሳቁሶች | ቶም የእንስሳት ክሊኒክ' : 'Pet Supplies, Food & Accessories in Addis Ababa | TOM Animal Clinic',
    description: isAm
      ? 'በሲኤምሲ፣ አዲስ አበባ የውሻ እና የድመት ምግብ፣ መጫወቻዎች እና የንጽሕና ቁሳቁሶች በቶም የእንስሳት ሕክምና ክሊኒክ።'
      : 'Find pet food, nutritional treats, hygiene products, and accessories at TOM Animal Clinic in CMC, Addis Ababa. Check stock via WhatsApp: 0916 707 093.',
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'የቤት እንስሳት ቁሳቁሶች' : 'Pet Supplies', href: isAm ? '/am/supplies/' : '/supplies/' },
    ],
    content,
  });
}

export function buildContactPage(lang) {
  const isAm = lang === 'am';
  const content = `
    <section class="bg-navy-50/70 border-b border-slate-200/80 py-12 sm:py-16">
      <div class="container-site max-w-4xl">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">
          ${isAm ? 'ያግኙን እና አድራሻ' : 'Contact TOM Animal Clinic'}
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed">
          ${
            isAm
              ? 'ጥያቄ ካለዎት፣ አስቸኳይ ሁኔታ ካጋጠመዎት ወይም የቤት ለቤት አገልግሎት ከፈለጉ በቀጥታ በስልክ ወይም በዋትስአፕ ያግኙን።'
              : 'Reach us directly by phone, WhatsApp, or email. Please call ahead before arriving for urgent cases or to arrange a home-to-home veterinary visit.'
          }
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="container-site grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7 grid gap-6 sm:grid-cols-2">
          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">${isAm ? 'ስልክ' : 'Phone'}</h2>
            <p class="text-sm text-slate-600 mb-4">${isAm ? 'በሥራ ሰዓት በቀጥታ ያናግሩን።' : 'Speak directly with our clinic team during working hours.'}</p>
            <a href="${SITE.phoneHref}" data-track-location="contact_card" class="btn-primary w-full text-center">${SITE.phoneDisplay}</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">${isAm ? 'ዋትስአፕ (WhatsApp)' : 'WhatsApp'}</h2>
            <p class="text-sm text-slate-600 mb-4">${isAm ? 'መልዕክት ይላኩ ወይም ስለ አገልግሎት ይጠይቁ።' : 'Send a message to ask about services, supplies, or visits.'}</p>
            <a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer" data-track-location="contact_card" class="btn-navy w-full text-center">${isAm ? 'በዋትስአፕ ይጻፉ' : 'Message on WhatsApp'}</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">${isAm ? 'ኢሜይል' : 'Email'}</h2>
            <p class="text-sm text-slate-600 mb-3">${isAm ? 'ለአጠቃላይ ጥያቄዎች እና መረጃዎች።' : 'For general inquiries and documentation.'}</p>
            <a href="mailto:${SITE.email}" class="text-sm font-semibold text-teal-700 hover:underline break-all">${SITE.email}</a>
          </div>

          <div class="card-surface">
            <h2 class="text-lg font-bold text-navy-900 mb-2">${isAm ? 'የሥራ ሰዓት' : 'Working Hours'}</h2>
            <p class="text-sm font-medium text-navy-900 mb-1">${isAm ? SITE.hoursAm : SITE.hoursEn}</p>
            <p class="text-xs text-slate-500">${isAm ? 'አስቀድመው በመደወል ተገኝነትን ያረጋግጡ።' : 'We recommend calling ahead to confirm availability before visiting.'}</p>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="card-surface h-full flex flex-col justify-between bg-slate-50/70">
            <div>
              <h2 class="text-xl font-bold text-navy-900 mb-3">${isAm ? 'የክሊኒኩ አድራሻ' : 'Clinic Location'}</h2>
              <p class="text-base font-medium text-slate-800 mb-2">${isAm ? SITE.locationAm : SITE.locationEn}</p>
              <p class="text-sm text-slate-600 leading-relaxed mb-6">
                ${
                  isAm
                    ? 'ክሊኒካችን በአዲስ አበባ፣ ሲኤምሲ አካባቢ ይገኛል። ትክክለኛውን አቅጣጫ ለማግኘት ከታች ያለውን የጉግል ካርታ ማስፈንጠሪያ ይጠቀሙ ወይም ሲደርሱ በ0916 707 093 ይደውሉ።'
                    : 'Our clinic is located in the CMC area of Addis Ababa. Use Google Maps directions below or call 0916 707 093 for local landmark guidance when you are nearby.'
                }
              </p>
            </div>
            <div class="space-y-3">
              <a href="${SITE.mapsHref}" target="_blank" rel="noopener noreferrer" data-track-location="contact_directions" class="btn-primary w-full text-center">
                ${isAm ? 'በጉግል ካርታ አቅጣጫ ይክፈቱ' : 'Open Directions in Google Maps'}
              </a>
              <p class="text-xs text-slate-500 text-center">
                ${isAm ? 'ቀዳሚ ድረ-ገጽ፡' : 'Companion website:'} <a href="${SITE.legacyDomain}/" target="_blank" rel="noopener" class="text-teal-700 underline">tomvetclinic.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang,
    path: isAm ? '/am/contact/' : '/contact/',
    altPath: isAm ? '/contact/' : '/am/contact/',
    title: isAm ? 'ያግኙን | ቶም የእንስሳት ሕክምና ክሊኒክ (ሲኤምሲ፣ አዲስ አበባ)' : 'Contact & Directions | TOM Animal Clinic in CMC, Addis Ababa',
    description: isAm
      ? 'በሲኤምሲ፣ አዲስ አበባ የሚገኘውን ቶም የእንስሳት ሕክምና ክሊኒክ በስልክ 0916 707 093፣ በዋትስአፕ ወይም በኢሜይል ያግኙ።'
      : 'Contact TOM Animal Clinic in CMC, Addis Ababa. Phone & WhatsApp: 0916 707 093. Email: info@tomvetclinic.com. Open daily 8:00 AM – 6:00 PM.',
    breadcrumbs: [
      { name: isAm ? 'ዋና ገጽ' : 'Home', href: isAm ? '/am/' : '/' },
      { name: isAm ? 'ያግኙን' : 'Contact', href: isAm ? '/am/contact/' : '/contact/' },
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
          The page you are looking for may have moved or does not exist. You can return to our homepage, browse veterinary services, or contact us directly.
        </p>
        <p class="text-slate-600">
          የፈለጉት ገጽ አልተገኘም። ወደ ዋናው ገጽ መመለስ ወይም አገልግሎቶቻችንን መመልከት ይችላሉ።
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <a href="/" class="btn-primary">English Homepage</a>
          <a href="/am/" class="btn-navy">ወደ አማርኛ ዋና ገጽ</a>
          <a href="/contact/" class="btn-outline">Contact (${SITE.phoneDisplay})</a>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    lang: 'en',
    path: '/404.html',
    altPath: '/am/',
    title: 'Page Not Found | TOM Animal Clinic',
    description: 'The requested page could not be found on TOM Animal Clinic.',
    noindex: true,
    content,
  });
}

