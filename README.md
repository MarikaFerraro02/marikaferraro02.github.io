# Marika Ferraro · Marketing & Business Strategy

A bilingual editorial portfolio for Marika Ferraro, a Business Management, Marketing and Strategy graduate based in Turin. The portfolio includes English and Italian homepages, a dedicated bilingual Projects listing, four bilingual case studies, side-by-side education and experience, certifications, original illustrations, and conditional résumé and contact actions.

## Technology

Hugo Extended **0.154.5**, Go HTML templates, Markdown, TOML, CSS and vanilla JavaScript. No Node or other package manager is required. Hugo renders complete standalone pages and minifies and fingerprints CSS and JavaScript. Language switching works with regular links. JavaScript saves an explicit language choice in local storage and recalls it on visits to the bare English homepage URL.

The local reference checkout showed a dependency-free Hugo setup with Markdown, native permalinks, custom layouts, a fingerprinted stylesheet and a GitHub Actions Pages build. This project uses those patterns and adds native Hugo multilingual output and custom typography and artwork. It has its own source and deployment configuration.

## Local development and preview

Install Hugo Extended 0.154.5 using the matching binary for your OS from the [Hugo release](https://github.com/gohugoio/hugo/releases/tag/v0.154.5), then put it on your PATH. Verify the version with `hugo version`.

```bash
hugo server -D
```

Open `http://localhost:1313/`. Italian is at `/it/`.

```bash
hugo --gc --minify --panicOnWarning --printI18nWarnings --printPathWarnings
python3 -m http.server 8080 --directory public
```

Open `http://localhost:8080/` to preview the production output. Python 3 is only required for this preview command. Run `node --check assets/js/site.js` if Node is available for a JavaScript syntax check. The project has no package-based linter or test runner. If Hugo’s default cache is read-only, append `--cacheDir /path/to/writable/cache` to the Hugo commands.

## Source map

| Path | Purpose |
| --- | --- |
| `hugo.toml` | Languages, output and base URL |
| `data/profile.toml` | Name, LinkedIn, portrait path, email, optional logos and per-language CV paths |
| `data/en.toml`, `data/it.toml` | Hero, biography, education, honors, experience, interests, certifications, and section copy |
| `i18n/` | Shared interface labels and accessibility strings |
| `content/_index.en.md`, `content/_index.it.md` | Localized homepage titles and SEO descriptions |
| `content/projects/` | Localized section indexes and case study content |
| `layouts/projects/` | Native section listing and case study templates |
| `layouts/` | Shared shell, homepage, case study and asset/link partials |
| `assets/css/site.css`, `assets/js/site.js` | Design tokens, responsive styles and navigation behavior |
| `static/images/`, `static/files/` | Illustrations and approved downloadable assets |
| `.github/workflows/pages.yaml` | GitHub Pages build and deployment on pushes to main or manual dispatch |

## Edit content and visuals

- Edit shared profile values in `data/profile.toml` and language-specific text in both language files. Update the localized homepage front matter when changing its SEO title or description.
- Add matching `[[education]]` and `[[experience]]` entries to the two locale files, most recent first in each group. Use `homepage = false` to retain an education entry in data while keeping it off the homepage. The master’s entry uses `honors = true` so its visible grade and the homepage SEO grade come from `[honors]`. Other grades are kept in the content data.
- Experience entries use `organization`, `role`, `period`, `type`, `duration`, `location`, `arrangement` and `description`. Optional arrays `responsibilities` and `achievements` render only when populated. Use a slash-prefixed Hugo project path such as `/projects/ai-in-marketing` in the optional `project` field to link to the current language.
- Add a `[[certifications]]` entry in both languages with `title`, `issuer`, and `date`. Optional `url` enables a verification link. A `language` and `level` pair also appears in the certified language summary. Use `lang` to identify titles in the original language, such as `fr`. Additional approved language entries can use `[[languages]]` with `language` and `level`.
- Put an approved institutional logo under `static/images/logos/` and set its key in the `[logos]` table of `data/profile.toml`, for example `unito = "images/logos/unito.svg"`. Education, experience and certification entries accept a `logo` key, and project front matter accepts a list such as `logo = ["cdvm", "dierre"]`. The names remain readable without logos. Confirm usage rights before adding files.
- Put an approved portrait in `static/images/` and set `portrait = "images/marika-ferraro.webp"`. A roughly 3:4 crop works best. Edit `portraitAlt` in both language files. A stone-arch illustration appears when the portrait path is blank or missing.
- Put approved CV PDFs in `static/files/` as `marika-ferraro-cv-en.pdf` and `marika-ferraro-cv-it.pdf`. Set `cv.en` and `cv.it` in the `[cv]` table to the matching `files/…` paths. Each download appears after its configured file exists. The Hero and Contact section show download actions when the matching file exists and offer LinkedIn as the fallback.
- Set `email` only when there is an approved professional address. Additional approved professional profiles can use `[[socials]]` with `label` and `url` in `data/profile.toml`.
- Edit the CSS custom properties at the top of `assets/css/site.css` to change the palette, type families and spacing. The site uses Georgia and a system sans stack with no external font requests. Licensed local WOFF2 fonts can be added under `static/fonts/` and registered with `@font-face` in the stylesheet. Use a URL relative to the emitted CSS directory such as `../fonts/display.woff2` for Pages compatibility.

## Public routes

| Page | English | Italian |
| --- | --- | --- |
| Homepage | `/` | `/it/` |
| Projects listing | `/projects/` | `/it/projects/` |
| Case study | `/projects/<slug>/` | `/it/projects/<slug>/` |

The previous `/work/` and `/it/work/` paths and their case-study URLs have Hugo alias redirects. The homepage retains the old `#work` fragment at the compact Projects CTA and `#resume` in Contact. Home, Projects and case-study language switches use the equivalent static page.

## Add a case study

Create matching `content/projects/project-slug.en.md` and `content/projects/project-slug.it.md` files. Matching names connect the translations. The list template automatically includes each published case study. Set the same unique numerical `weight` in both languages to establish card order, display number and previous/next navigation. The localized listing headline and SEO description are in the section’s `_index.en.md` and `_index.it.md` files. Provide a localized `title`, `description` and `category`. Optional front matter includes `subtitle`, `context`, `organization`, `year`, `recognition`, `officialTitle`, `related` (an array of Hugo project paths), `cover` and `coverAlt`. The cover frame is 8:5. The supplied artwork is conceptual. Use a path such as `images/example.svg` and supply localized alternative text when the cover conveys information. Markdown below the front matter becomes the project overview.

Optional TOML front matter goes after the main fields and before the closing `+++`. Repeat `[[sections]]` to add any available context, challenge, objectives, methodology, strategy, proposed solution, outcomes or learnings. The order follows the file.

```toml
[[sections]]
title = "Strategic approach"
body = "Approved text in Markdown."

[[images]]
src = "images/example.webp"
width = 1200
height = 800
alt = "Describe what the image communicates."
caption = "Optional caption."

[download]
path = "files/approved-presentation.pdf"
label = "Download the presentation"
```

Publish only approved materials. Any file under `static/` can be directly retrieved if the site is published. The sitemap lists rendered pages, and the generated robots rules discourage crawlers from requesting downloads. Keep private or unpublished material outside the project.

## GitHub Pages

After approval, use a separate GitHub repository and select **GitHub Actions** as the source in **Settings → Pages**. Push the source to its `main` branch to trigger **Build and deploy portfolio** under **Actions**. You can also run the workflow manually. The workflow retrieves the configured Pages URL and passes it to Hugo, including any repository subpath. Build output goes to `public/` and case study URLs lead to actual directories containing HTML files.

No production domain is assumed. To build for a confirmed domain locally, set `baseURL` in `hugo.toml` or pass it at build time.

```bash
hugo --minify --panicOnWarning --baseURL https://example.com/portfolio/
```

Use a trailing slash. The workflow uses the URL returned by Pages, so change the domain in the Pages settings when publishing. A confirmed HTTPS base enables canonical and language alternate tags and populates the sitemap and robots sitemap directive with the production URLs. For a test with a repository subpath, serve `--destination` as a subdirectory matching that path.

## Content verification

### Confirmed and integrated

- Marika Ferraro, Turin and the supplied LinkedIn profile.
- Master’s degree completed at the University of Turin, 2024–November 2026. **110/110 e lode con menzione accademica** (110/110 cum laude with academic commendation).
- Bachelor’s degree at SAA – School of Management, September 2021–2024. Final grade of 100/110. The secondary school record includes the institution and period.
- University of Turin Strategic Marketing research internship, February–November 2026. Seven firms, including three FMCG companies, six interviews and written responses from the seventh firm. Methods include thematic coding and cross-case analysis.
- Randstad Italia HR internship, February–May 2024 in Chieri. Junior Achievement Italia educational program, February–June 2019 in Sicily, with the Marketing Director role in the student team.
- Third place in the ninth edition of CDVM Talent, the documented academic research topics, the ProfessionAI Excel certification and the B1 English and French certifications.

### Awaiting confirmation or approval

- Exact master’s graduation date, the official bachelor’s thesis title, abstracts, findings, and permitted supporting or downloadable documents.
- Original PortaNova presentation, additional business model details and individual team contributions. The portfolio brief confirms the name PortaNova, rental-market focus, five-person team and third place on November 26, 2025. Verify permission before publishing additional challenge materials.
- Any additional verified Randstad outcomes and optional authentic Sìcultura materials from 2019. The Sìcultura concept, marketing role and Catania competition presentation are documented in the portfolio brief.
- Professional portrait, both CVs, approved email, current career objectives, and approval of the bilingual positioning and biography.
- Any subsequent changes to tools or language proficiency. The current CV lists native Italian and B1 English and French.
- Licensed institutional logos, approved authentic project photographs and the final GitHub Pages repository and domain.

## Validation

The strict Hugo build and JavaScript syntax check can run without network access. The twelve primary portfolio routes are the homepage, listing and four case studies in each language. For browser QA, check those routes at 320, 375, 390, 768, 1024, 1440 and 1920 px. Check anchors, language switching, menu and keyboard focus, reduced motion, overflow and console. Run Lighthouse on a production preview for performance, accessibility, best practices and SEO.
