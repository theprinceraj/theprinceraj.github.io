<div align="center">
  <h1>theprinceraj.in</h1>
  <p><b>One portfolio, two sides: one for recruiters, one for clients</b></p>
  <p>
    <img src="https://avatars.githubusercontent.com/u/116755566?v=4" alt="Avatar" width="100" />
  </p>
</div>

---

## 🚀 Overview

The source of my two portfolio sites. They share one design, one codebase and one deployment.

| Site | For | Address |
| --- | --- | --- |
| Recruiter | Hiring teams: projects, experience, writing | [theprinceraj.in](https://theprinceraj.in) |
| Freelance | Clients: work, services, testimonials | [freelance.theprinceraj.in](https://freelance.theprinceraj.in) |

![Recruiter site](public/images/share-recruiter.png)

![Freelance site](public/images/share-freelance.png)

## ✨ Features

- **A card with two heads.** Spades for recruiters, hearts for clients. Click it and it turns over to the other site
- **Daylight that moves.** Each screen is an hour of the day, and the window light and shadows change as you scroll
- **One card all the way down.** It turns to show each project, role, service and testimonial
- **An envelope for new clients.** They fill in a short slip and it opens as a ready email
- Blog index with topic filters, a sponsor page and a 404 page in the same style
- Works on desktop and mobile, with a keyboard, and with reduced motion
- `sitemap.xml`, `robots.txt`, `rss.xml`, `llms.txt`, `llms.full.txt` and JSON-LD generated from the site content

## 🛠️ Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack) and [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- CSS Modules for the design, with [Tailwind CSS](https://tailwindcss.com/) for the base styles
- Canvas and CSS transforms for the light and the card, with no animation library
- [Lucide](https://lucide.dev/) icons
- [Bun](https://bun.sh/) as the package manager

## 📁 Project Structure

```
├── .github/                  # GitHub Pages redirect site and its workflow
├── public/                   # Static files served as-is (link preview images, resume and patent PDFs)
├── src/
│   ├── app/                  # Pages, layout, and the sitemap/robots/rss/llms routes
│   │   ├── page.tsx          # Recruiter homepage
│   │   └── freelance/        # Freelance homepage
│   ├── assets/               # Icons and images imported by components
│   ├── components/daylight/  # The current design: card, light, menu and every section
│   ├── content/              # All site content (see below)
│   ├── lib/                  # Builders for rss.xml, llms.txt and llms.full.txt
│   └── sections/             # The previous design, kept for reference
├── next.config.mjs           # Includes the rewrite that serves the freelance subdomain
└── package.json
```

The previous site is on the [`old-portfolio-design`](https://github.com/theprinceraj/theprinceraj.github.io/tree/old-portfolio-design) branch.

## 📝 Editing Content

Projects, experience, services, quotes and posts live in `src/content/`. Headings and short intros sit in the page files under `src/app/`.

| File | What it holds |
| --- | --- |
| `home-content.ts` | Both homepages: projects, experience, services, quotes, resume link |
| `site-content.ts` | Site origin, email, blog posts, social and sponsor links, full testimonials |
| `projects.ts` | Every project in full, used by the llms files |
| `structured-data.ts` | JSON-LD, link preview images and page metadata |
| `llms-content.ts` | Profile text, expertise, patent, professional and freelance work used only by the llms files |

`sitemap.xml`, `robots.txt`, `rss.xml`, `llms.txt` and `llms.full.txt` are built from this content on every build. Do not add copies of them to `public/`.

## 🧑‍💻 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 20+ with npm)

### Installation

```bash
$ git clone https://github.com/theprinceraj/theprinceraj.github.io.git
$ cd theprinceraj.github.io
$ bun install
```

### Development

```bash
$ bun run dev
```

- Recruiter site: [http://localhost:4000](http://localhost:4000)
- Freelance site: [http://freelance.localhost:4000](http://freelance.localhost:4000)

### Build for Production

```bash
$ bun run build
$ bun run start
```

## 🚢 Deployment

The site is deployed by **Vercel**, which builds every push and publishes `main` to [theprinceraj.in](https://theprinceraj.in) and [freelance.theprinceraj.in](https://freelance.theprinceraj.in). Both addresses use the same deployment; a rewrite in `next.config.mjs` serves `/freelance` at the root of the freelance subdomain. The text routes (`rss.xml`, `llms.txt`, `llms.full.txt`) use `export const dynamic = "force-static"` so they are prerendered at build time.

**GitHub Pages** does not host the site. It serves only `.github/pages-redirect/`, which sends visitors from `prince.is-a.dev` (and `theprinceraj.github.io`) to the same path on theprinceraj.in. Pages stays enabled because this repo holds the `prince.is-a.dev` domain, and other repos' Pages sites, such as [`/qoody/`](https://prince.is-a.dev/qoody/), are served under it. `.github/workflows/pages-redirect.yml` redeploys the redirect only when those files change.

## 📄 License

This project is open source and available under the MIT License.

---

<div align="center">
  <sub>Made with ❤️ by <a href="https://github.com/theprinceraj">theprinceraj</a></sub>
</div>
