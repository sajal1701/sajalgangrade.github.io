# Sajal Gangrade — portfolio

Portfolio of software engineering, data and analytics work, experience, and
education.

[View the portfolio](https://sajal1701.github.io/sajalgangrade.github.io/)

## Project code

[JobTrack](https://github.com/sajal1701/jobtrack) is a FastAPI, SQLite and
JavaScript application for tracking job applications, with account ownership,
CSV export and automated tests. See its repository for setup, implementation,
validation and current limitations. A hosted JobTrack demo is not provided here.

The portfolio page also describes a Distributed Cache System and an Agentic RAG
Chatbot. Their project cards do not yet link supporting code or evaluations;
adding that evidence is a priority in the update plan below.

## Portfolio update plan

See [the prioritized portfolio review](docs/PORTFOLIO_UPDATE_PLAN.md) for exact
section changes, role alignment, project evidence requirements and README work.
The review was prepared on 31 October 2026 from the published source artifacts.

## Repository structure

- `index.html` — entry page loaded by GitHub Pages.
- `assets/` — compiled JavaScript, CSS and image assets.
- `vite.svg` — existing default favicon.
- `docs/PORTFOLIO_UPDATE_PLAN.md` — findings and prioritized next changes.

This checkout contains the deployed build, not the original React/TypeScript
source, package manifest or dependency lockfile. There is no reproducible build
command in this repository yet. Restore those source files before changing the
interactive page; editing a minified asset directly is difficult to maintain.

GitHub Pages serves the existing static site at the project URL above. Restoring
the source and documenting a verified build/deployment workflow are planned
changes. The current entry point uses relative asset paths.
