# Dr. Seyed Abbas Shah Karam — Academic & MedTech R&D Portfolio

Personal academic, research, and engineering portfolio built with **Astro** and **Tailwind CSS**, automatically built and deployed via **GitHub Actions** to **GitHub Pages**.

## Project Architecture

```text
├── .github/workflows/deploy.yml   # Automated CI/CD deployment to GitHub Pages
├── public/
│   ├── favicon.svg                # Custom SK monogram icon
│   └── images/github-avatar.png   # Profile portrait (replace with high-res headshot anytime)
└── src/
    ├── data/profile.ts            # Single source of truth for CV, publications, projects & BibTeX
    ├── layouts/BaseLayout.astro   # SEO, JSON-LD Person schema, Dark/Light mode & Navigation
    ├── components/
    │   ├── BeamformingDemo.astro  # Interactive DAS vs. Fast/2-Stage DMAS comparison simulator
    │   ├── ProjectsSection.astro  # Filterable R&D & hardware-software project showcase
    │   ├── PublicationsSection.astro # Filterable publications hub with 1-click BibTeX copy
    │   └── TimelineSection.astro  # Tabbed Experience, Education/Teaching, Awards & References
    └── pages/
        ├── index.astro            # Main landing page
        ├── cv.astro               # Print-ready Academic CV (/cv)
        └── robots.txt.ts          # Automatic robots.txt referencing generated sitemap
```

## Quick Updates & Maintenance

1. **Update Content (Papers, Projects, Experience, Google Scholar URL):**
   Edit `src/data/profile.ts` — all sections and `/cv` update automatically.
2. **Replace Portrait Photo:**
   Place your high-resolution portrait in `public/images/portrait.jpg` and update `avatar` in `src/data/profile.ts`.
3. **Add a Downloadable PDF CV:**
   Place your PDF file in `public/CV_Seyed_Abbas_Shah_Karam.pdf` and update `pdfCvUrl` in `src/data/profile.ts` (currently points to the built-in printable `/cv` page).
4. **Local Development & Deployment:**
   ```bash
   npm run dev      # Preview locally at localhost:4321
   npm run build    # Verify production static build into ./dist
   git add . && git commit -m "Update portfolio" && git push origin main
   ```
   Every push to `main` triggers GitHub Actions and publishes the updated site automatically.
