<<<<<<< HEAD
# Mercer.studio — Premium Developer Portfolio

A world-class, agency-grade developer portfolio built to convert visitors into
clients. Minimal, modern, and premium — inspired by Apple, Stripe, and Vercel.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and
**Framer Motion**. Fully static, SEO-optimized, accessible, and fast.

## ✨ Features

- **6 polished pages** — Home, About, Services, Work, Process, Contact
- **Dark / light mode** with no flash-of-incorrect-theme (FOUC-free)
- **Rich motion** — scroll reveals, animated counters, 3D-tilt project cards,
  magnetic buttons, marquees, floating gradient orbs, and smooth page
  transitions (all respect `prefers-reduced-motion`)
- **Generated project "screenshots"** — on-brand browser mockups rendered in
  code, so there are zero external images to slow the site down
- **Case-study portfolio** with filterable archive, features, tech, metrics,
  live-demo and source-code links
- **Fully responsive** from 320px to ultrawide
- **SEO** — per-page metadata, Open Graph image (generated at build), Twitter
  cards, JSON-LD structured data, `sitemap.xml`, `robots.txt`
- **Accessible** — semantic HTML, skip link, focus-visible rings, ARIA labels,
  keyboard-friendly interactions
- **Static export** — deploy anywhere (Vercel, Netlify, GitHub Pages, S3)

## 🧱 Tech Stack

| Area       | Choice                      |
| ---------- | --------------------------- |
| Framework  | Next.js 16 (App Router)     |
| Language   | TypeScript                  |
| Styling    | Tailwind CSS v4             |
| Animation  | Framer Motion 12            |
| Fonts      | Inter, Sora, JetBrains Mono |
| Icons      | Hand-authored inline SVGs   |

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build the static site:

```bash
npm run build    # outputs static HTML to ./out
```

## 📁 Project Structure

```
src/
├── app/                  # Routes (App Router) + SEO files
│   ├── layout.tsx        # Root layout, fonts, theme, metadata
│   ├── template.tsx      # Per-navigation page transition
│   ├── page.tsx          # Home
│   ├── about/ services/ portfolio/ process/ contact/
│   ├── sitemap.ts robots.ts opengraph-image.tsx not-found.tsx
│   └── globals.css       # Design tokens + base styles
├── components/
│   ├── layout/           # Navbar, Footer, ThemeToggle, PageHeader, Logo
│   ├── ui/               # Reusable primitives (Button, Reveal, Counter, …)
│   ├── sections/         # Home-page sections (Hero, Services, Process, …)
│   ├── projects/         # Project cards, showcases, generated mockups
│   ├── contact/          # Contact form
│   └── seo/              # JSON-LD
├── config/site.ts        # ⭐ Single source of truth — edit your details here
├── data/                 # Projects, services, process, testimonials, stack
└── lib/                  # utils, motion variants, theme provider
```

## 🎨 Making It Yours

1. **`src/config/site.ts`** — name, role, brand, URL, email, socials, stats.
2. **`src/data/projects.ts`** — your case studies (each drives a card + a
   full case-study layout and a generated mockup visual).
3. **`src/data/services.ts` / `process.ts` / `testimonials.ts` / `stack.ts`**
   — your offering, workflow, social proof, and tools.
4. **Colors** — tweak the accent tokens near the top of `globals.css`.

The contact form works without a backend: on submit it opens the visitor's
email client pre-filled. To wire up a real endpoint, replace `handleSubmit`
in `src/components/contact/ContactForm.tsx` with a `fetch()` call.

## 📄 License

Personal portfolio template — free to adapt for your own use.
=======
# websolutions
>>>>>>> 4e4c39122cde1799d85cb4e842c05f85259439ae
