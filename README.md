# Kuber Technologies website

The website for **Kuber Technologies** (www.kuber.co.zw), the trading name of
**Kuber Intelligent Tech Systems (Pvt) Ltd**, Bulawayo, Zimbabwe.

Websites, business email, hosting and domains, software development and IT support
for Zimbabwean businesses.

Empowering Smart Business Growth 

## Tech stack

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- Tailwind CSS with [shadcn/ui](https://ui.shadcn.com/) components
- Framer Motion for animation
- Deployed on Vercel (`vercel.json` rewrites every route to `index.html`)

## Running locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Where things live

| What | Where |
|---|---|
| Pages (Home, Services, Pricing, About, Contact, legal) | `src/pages/` |
| Homepage sections | `src/components/home/` |
| Navbar and footer | `src/components/layout/` |
| Business email plans and prices | `src/content/emailPlans.ts` |
| Domain prices | `src/pages/Pricing.tsx` |
| Page titles and descriptions (SEO) | the `<Seo>` tag at the top of each page |
| Site-wide SEO, social preview, structured data | `index.html` |
| Sitemap and robots | `public/sitemap.xml`, `public/robots.txt` |
| Logos used on the site | `src/assets/brand/` |
| Favicons and social preview image | `public/` |
| Full logo pack and the script that builds it | `brand/` |

## Contact form

The contact form does not use a server. It opens the visitor's email app (to
`info@kuber.co.zw`) or WhatsApp with the enquiry filled in. Links such as
`/contact?service=email&plan=business` pre-select the service and message.

## SEO checklist when adding a page

1. Add the route in `src/App.tsx`.
2. Add `<Seo title="…" description="…" path="/your-path" />` at the top of the page.
3. Add the URL to `public/sitemap.xml` and update `<lastmod>`.
4. After deploying, submit the sitemap again in Google Search Console.

## Logo pack

```sh
python brand/build_logo_pack.py brand/source/kuber-logo-master-1080.png
```

Rebuilds `brand/kuber-logo-pack/` (and the `.zip`), plus the logo, favicon and
social image files the website uses. Requires Python 3 with Pillow.
