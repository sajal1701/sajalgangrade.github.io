# Sajal Gangrade — portfolio

[View the portfolio](https://sajal1701.github.io/sajalgangrade.github.io/) ·
[View the web résumé](https://sajal1701.github.io/sajalgangrade.github.io/resume.html)

A software engineering and data portfolio with selected projects, internship
experience, education, skills, and contact details. The résumé has a
**Print / Save as PDF** button.

## Editing the website

The website source is now directly editable. It uses plain HTML, CSS, and
JavaScript, without third-party packages, an npm install, or a generated bundle.
This replaces the earlier compiled React deployment; the original React source
was not present in the repository. The previous deployment remains in Git history.

- `index.html`: portfolio content, projects, experience, education, and links.
- `resume.html`: print-friendly résumé; update it alongside the portfolio.
- `assets/site.css`: desktop/mobile layout, focus states, reduced-motion styles.
- `assets/site.js`: mobile navigation, footer year, and résumé print action.
- `assets/favicon.svg`: personal SG favicon.
- `assets/*.png`: existing organisation logos.
- `scripts/build.py`: copies public files to an ignored preview directory.
- `docs/PORTFOLIO_UPDATE_PLAN.md`: original review and implementation status.

Content, navigation, and case-study disclosures work without JavaScript.
JavaScript progressively enhances mobile navigation and printing.

## Preview locally

Requires Python 3. Run from the repository root:

```bash
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000>. Stop with Ctrl+C. Rerun the copy command after
editing source. The production site serves the tracked root files, so no build
output needs to be committed.

For the managed preview environment, the ignored local hosting configuration
selects `dist`. It is preview-only and does not create or migrate hosting.

## Deployment: GitHub Pages

The existing GitHub Pages deployment publishes the `main` branch at:

<https://sajal1701.github.io/sajalgangrade.github.io/>

1. Edit the source files and verify locally.
2. Commit and push the actual page/assets to `main`.
3. Check the **pages build and deployment** run in GitHub Actions.
4. Open the public page once the deployment succeeds.

`.nojekyll` makes this a plain static site. All local assets and résumé links
use relative paths, including under the project Pages URL. When changing CSS
or JavaScript, update their version query in both HTML files to refresh caches.

**A README or planning-document edit alone does not change the page.**

To roll back, revert the relevant website commit and push the revert to
`main`. GitHub Pages republishes the restored files.

## Project evidence

[JobTrack](https://github.com/sajal1701/jobtrack) is a FastAPI, SQLite, and
JavaScript application with individual accounts, filtered applications and CSV
exports. The portfolio links the implementation and its account/API tests.
It is described as a local application; no public JobTrack demo is claimed.

The Agentic RAG card is a qualitative research case study. It describes methods
and limitations without unverified benchmark figures. Public source and
evaluation artefacts are not linked yet. The old unsupported cache project
claim is no longer featured.

## Before publishing content updates

- Keep internship dates and completed/in-progress education labels consistent.
- Keep GitHub, email, LinkedIn, and phone links consistent across both pages.
- Check project links, native case studies, mobile menu and keyboard focus.
- Confirm local image/style/script links and the printable résumé.
- Publish metrics only with supporting evidence.
- Use synthetic or approved project data and screenshots.
