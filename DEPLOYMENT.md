# Plesk Obsidian Deployment Guide (`tomanimalclinic.et`)

This website is a pure static build located in `dist/`. It requires **no Node.js runtime, no PHP execution, and no MySQL database**.

## 1. Pre-Upload Safety Check

- **Verify the document root** for `tomanimalclinic.et` in Plesk (**Websites & Domains → Hosting Settings**). Confirm its folder path (typically `/httpdocs` for a primary domain, or a dedicated folder such as `/tomanimalclinic.et` if hosted alongside other domains).
- **Do NOT upload into or overwrite** any folder belonging to `tomvetclinic.com` or any other existing website.

## 2. Upload Production Files

1. Log in to **Plesk Obsidian**.
2. Open **Files** (File Manager) for the `tomanimalclinic.et` domain, or connect via **FTP/SFTP**.
3. Navigate into the verified document root for `tomanimalclinic.et`.
4. Upload the **contents** of `c:\dev\TomAnimalClinic\dist\` (not the `dist` folder itself) so that `index.html`, `robots.txt`, `sitemap.xml`, `.htaccess`, `404.html`, `am/`, `services/`, `guides/`, `assets/`, etc. sit directly inside the document root.

## 3. Enable SSL (HTTPS)

1. In Plesk, go to **Websites & Domains → SSL/TLS Certificates** for `tomanimalclinic.et`.
2. Issue a free **Let's Encrypt** certificate covering `tomanimalclinic.et` and `www.tomanimalclinic.et`.
3. In **Hosting Settings**, enable **Permanent SEO-safe 301 redirect from HTTP to HTTPS**.

## 4. Post-Publish Verification

1. Visit `https://tomanimalclinic.et/` and `https://tomanimalclinic.et/am/` on mobile and desktop.
2. Verify the language switcher toggles cleanly between English and Amharic on every page.
3. Verify `https://tomanimalclinic.et/sitemap.xml` and `https://tomanimalclinic.et/robots.txt` load with HTTP 200.
4. Visit a nonexistent URL (e.g., `https://tomanimalclinic.et/test-404`) to confirm `404.html` renders.
5. Submit `https://tomanimalclinic.et/sitemap.xml` in **Google Search Console**.

