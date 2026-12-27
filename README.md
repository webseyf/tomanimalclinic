# TOM Animal Clinic (`tomanimalclinic.com.et`)

Bilingual (English & Amharic) static commercial website for **TOM Animal Clinic** in CMC, Addis Ababa, Ethiopia.

- **Primary Domain:** `https://tomanimalclinic.com.et/`
- **Companion Legacy Website:** `https://tomvetclinic.com/` (untouched; linked naturally for brand continuity)
- **Production Output:** `dist/` (100% static HTML5, minified Tailwind CSS, vanilla JS, optimized WebP images — no Node.js, PHP, or MySQL required at runtime)

---

## Project Structure

```text
c:\dev\TomAnimalClinic\
├── dist/                      # Upload-ready static production output (upload contents to Plesk)
├── src/
│   ├── assets/
│   │   ├── images/            # Compressed WebP veterinary photography
│   │   └── logo.svg           # Brand mark & favicon
│   ├── build/
│   │   ├── build.mjs          # Static site generator, sitemap.xml, robots.txt, .htaccess
│   │   ├── layout.mjs         # Shared header, footer, hreflang, canonical, JSON-LD, sticky mobile CTA
│   │   ├── pages-guides.mjs   # Pet care guides index & article pages
│   │   ├── pages-main.mjs     # Home, About, Supplies, Contact, 404
│   │   ├── pages-services.mjs # Services overview & individual service pages
│   │   └── site-config.mjs    # Verified business details, navigation, GA4/GSC IDs
│   ├── data/
│   │   ├── guides.mjs         # Bilingual (EN/AM) educational articles
│   │   └── services.mjs       # Bilingual (EN/AM) veterinary service details
│   ├── js/
│   │   └── main.js            # Mobile navigation & GA4 conversion click tracking
│   └── styles/
│       └── input.css          # Tailwind CSS v4 source & custom design tokens
├── DEPLOYMENT.md              # Step-by-step Plesk Obsidian upload & SSL guide
├── package.json
└── README.md
```

---

## Local Development & Building

```powershell
npm install
npm run build
```

Running `npm run build` compiles and minifies Tailwind CSS (`dist/assets/styles.css`), copies optimized assets, generates all 34 bilingual pages + `404.html`, and writes `sitemap.xml`, `robots.txt`, and `.htaccess` inside `dist/`.

To preview `dist/` locally before uploading:

```powershell
python -m http.server 8080 --directory dist
```

Then open `http://localhost:8080/`.

---

## Configuring Google Analytics 4 & Search Console

Before or after publishing:

1. Open `src/build/site-config.mjs`.
2. Set `ga4Id` to your real GA4 Measurement ID (e.g., `'G-XXXXXXXXXX'`).
3. Set `gscVerification` if you choose HTML meta-tag verification in Google Search Console (or verify via DNS TXT record).
4. Re-run `npm run build` and upload the updated `dist/` files.

Conversion events automatically tracked by `src/js/main.js` when `ga4Id` is set:
- `phone_call_click` (`tel:+251916707093`)
- `whatsapp_click` (`https://wa.me/251916707093`)
- `directions_click` (Google Maps links)

---

## Updating Content

- **Clinic details / hours / phone:** Edit `src/build/site-config.mjs`.
- **Services:** Edit `src/data/services.mjs`.
- **Educational guides:** Edit `src/data/guides.mjs`.
- Always run `npm run build` after editing `src/` so `dist/` is regenerated.

---

## Information Requiring Clinic Confirmation

Before final launch, confirm the following with the clinic owner:
1. **Exact street/landmark & Google Maps pin coordinates** in CMC, Addis Ababa (currently linked to a general CMC search query).
2. **Veterinarian names, qualifications, and genuine clinic photos** if a dedicated Veterinary Team section or real clinic interior photos are desired later.
3. **Working hours confirmation** (currently listed conservatively as `Daily: 8:00 AM – 6:00 PM` based on consistent information from `tomvetclinic.com`).
4. **GA4 & Google Search Console IDs** once properties are created for `tomanimalclinic.com.et`.

