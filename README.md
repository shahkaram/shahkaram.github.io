# Dr. Seyed Abbas Shah Karam — Bilingual Academic & MedTech R&D Portfolio (EN / FA)

Bilingual (English & Persian RTL) academic, research, and engineering portfolio built with **Astro** and **Tailwind CSS**, automatically built and deployed via **GitHub Actions** to **GitHub Pages**.

## Routes

- `/` — English Portfolio (Default for international audience)
- `/cv` — English Printable Academic & Engineering CV
- `/fa` — Persian (RTL) Portfolio (`Vazirmatn` typography)
- `/fa/cv` — Persian (RTL) Printable CV

## Project Architecture

```text
├── .github/workflows/deploy.yml     # Automated CI/CD deployment to GitHub Pages
├── public/
│   ├── favicon.svg                  # Custom SK monogram icon
│   └── images/portrait.jpg          # Optimized high-resolution portrait
└── src/
    ├── data/
    │   ├── types.ts                 # Shared links, verified DOIs & TypeScript schema
    │   ├── en.ts                    # Complete English CV & portfolio data
    │   └── fa.ts                    # Complete Persian CV & portfolio data
    ├── layouts/BaseLayout.astro     # Bilingual RTL/LTR shell, hreflang SEO, JSON-LD & Dark Mode
    ├── components/
    │   ├── PortfolioPage.astro      # Shared bilingual landing page template
    │   ├── CvPage.astro             # Shared bilingual print-ready CV template
    │   ├── BeamformingDemo.astro    # Interactive DAS vs. Fast/2-Stage DMAS comparison simulator
    │   ├── ProjectsSection.astro    # Filterable engineering & R&D project showcase
    │   ├── PublicationsSection.astro # Filterable publications hub with DOIs & 1-click BibTeX
    │   └── TimelineSection.astro    # Tabbed Experience, Education, Service/Honors & References
    └── pages/
        ├── index.astro & cv.astro
        ├── fa/index.astro & fa/cv.astro
        └── robots.txt.ts
```

## Updating Content & Deploying

Edit `src/data/en.ts` and/or `src/data/fa.ts` (and `src/data/types.ts` for shared links), then run:

```bash
npm run build
git add .
git commit -m "Update bilingual CV content"
git push origin main
```
