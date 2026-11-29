# Medital Placement

Healthcare recruitment, hospital hiring, hospital lease & sale advisory, medical equipment desk, and healthcare insights built with React, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Build for production (automatically regenerates `public/robots.txt` and `public/sitemap.xml` before running `vite build`):

```bash
npm run build
```

## Deploying on Hostinger via GitHub

1. **Set your canonical domain (`SITE_URL`)**
   - Before pushing or in your Hostinger build environment variables, set `SITE_URL=https://yourdomain.com` (no trailing slash) so `robots.txt` and `sitemap.xml` use your exact live domain.
   - Or run locally before pushing:
     ```powershell
     $env:SITE_URL="https://yourdomain.com"; npm run build
     ```
2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Update Medital Placement UI, blog, SEO and Hostinger config"
   git push origin main
   ```
3. **Connect GitHub in Hostinger**
   - **Option A — Hostinger Node / Web App / Static Git Deployment**:
     - Connect your GitHub repository and select branch `main`.
     - Set **Build command**: `npm run build`
     - Set **Output / Publish directory**: `dist`
     - Add Environment Variable `SITE_URL=https://yourdomain.com`.
   - **Option B — Hostinger Shared / Business Hosting (Git in hPanel)**:
     - If deploying prebuilt files or using a GitHub Action to deploy `dist/` into `public_html/`, ensure `dist/.htaccess` is included (`public/.htaccess` is copied automatically into `dist/` by Vite).
4. **Verify after deployment**
   - Confirm `https://yourdomain.com/robots.txt` and `https://yourdomain.com/sitemap.xml` load properly.
   - Open deep routes directly (e.g., `/blog`, `/jobs/cardiology-mumbai`, `/hospital-lease-sale`) to verify `.htaccess` SPA routing returns HTTP 200.
   - Submit your `https://yourdomain.com/sitemap.xml` in Google Search Console.

## EmailJS Setup (2 Free Templates for All 4 Forms)

Add these public-safe variables to `.env` (locally) and your Hostinger/GitHub build environment variables (never put your EmailJS Private Key in `VITE_` variables):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_TEMPLATE_RECRUITMENT` (Template 1 — handles For Doctors & Hospital Hiring forms)
- `VITE_EMAILJS_TEMPLATE_ASSETS` (Template 2 — handles Sell/Lease Hospital & Medical Equipment forms)
