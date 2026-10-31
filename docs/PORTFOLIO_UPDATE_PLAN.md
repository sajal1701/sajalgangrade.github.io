# Portfolio review and prioritized update plan

## Implementation update — 31 October 2026

The public page has now been rebuilt as editable HTML, CSS, and JavaScript,
replacing the old compiled React bundle. Selected projects lead the page;
JobTrack links to its repository and tests, with architecture, decisions, and
limitations. The research card describes the local-LLM work without inventing
benchmark results or a public code link. Experience and education are separate,
GitHub links use `sajal1701`, and the expired current-intern badge is removed.
A printable web résumé, native keyboard-accessible case studies, mobile menu,
page metadata, and a personal favicon have been added.

The review below is the historical assessment of the previous version.
Remaining evidence work includes a real JobTrack walkthrough, public research
code/evaluation artefacts, and a data analytics case study. The editable static
site is an intentional replacement for the missing React source; it does not
claim to recover the original project. See the README for current commands.

Reviewed 31 October 2026 against portfolio commit
[`57ab022`](https://github.com/sajal1701/sajalgangrade.github.io/commit/57ab02236a92bc19c7f549245a357c6afba7184c).
This is a source/content review, not a browser accessibility audit or a measured
performance assessment. The published URL returned HTTP 200 during review.

## Overall assessment

The page lists relevant experience, but gives a reviewer little evidence to
inspect. Its two project summaries have no repository, demo, screenshot, or
case-study links. Several current-status labels contradict the displayed dates.
The first improvements should make the work credible, inspectable, and easy to
match to a role. A new visual theme is lower priority.

The brief targets software, data, and graduate roles, with Brisbane relevance.
No specific application shortlist, job descriptions, or email contents were
provided or accessed. The employer sources below are representative benchmarks,
not a claim that these are current suitable vacancies or that eligibility is met.

## Role alignment

| Role family | Evidence to surface | Current gap | Best first response |
| --- | --- | --- | --- |
| Graduate software/backend | Working code, API/database design, automated tests, debugging and tradeoffs | Cache project only asserts scalability and low latency | Lead with a runnable JobTrack case study and link implementation/tests |
| Data engineering/analytics | Data source, schema, transformations, data quality checks, SQL and stakeholder decision | Internship bullets describe pipelines/dashboards without a public artifact | Add one synthetic or approved public-data pipeline case study with SQL and a dashboard interpretation |
| Data science/AI | Baseline, labels, split strategy, metrics, error analysis, reproducibility | Chatbot claims improved factual accuracy without an evaluation | Publish a retrieval evaluation with baselines; distinguish retrieval quality from answer quality |
| Graduate programs | Clear qualification timing, collaboration and learning examples, usable contact/resume | A 2026 education date is ambiguous; leadership is only a list | Confirm education status and add one concise collaboration example plus a current resume link |

Why these signals: [Cohort's Brisbane graduate position description](https://cohortgo.com/pdf/Graduate_Software_Engineer_Position_Description.pdf)
emphasizes review, automated testing, delivery and communication.
[Atlassian early careers](https://www.atlassian.com/company/careers/earlycareers)
describes practical software problem-solving and data-driven product decisions.
[CommBank Technology & AI](https://www.commbank.com.au/about-us/careers/graduate-intern-programs/technology.html)
describes data engineering, modelling and business-facing analytics. CommBank's
listed engineering/data locations are not evidence of Brisbane availability.
These are role-signal comparisons, not a recommendation to apply without
checking live openings, location and eligibility.

## Prioritized changes

| Priority | Exact location | Finding | Change and completion criterion |
| --- | --- | --- | --- |
| P0 | Repository root | Only deployment artifacts are tracked: `index.html`, hashed JS/CSS, logos and `vite.svg`; no source, package manifest or lockfile | Restore the real React/TypeScript source and original dependency lockfile from the development project/history. Document install/build/deploy commands after verifying them. A clean checkout must build the same site. Do not hand-edit the minified bundle. |
| P0 | Hero `.hero-pills`; Journey `protiviti` entry | Hero says `Currently: Protiviti — Data & Analytics Intern`; entry has `current: true`, `Now`, present-tense bullets, but dates end Jan 2026 | Confirm the actual employment status. If those dates are correct, remove Current/Now and use past tense. Keep any later role separate with verified dates. |
| P0 | Hero `.hero-contact` and Contact GitHub button | Both point to `github.com/SajalGangrade`, whereas this repository and JobTrack belong to `sajal1701` | Confirm which profile should represent you. If `sajal1701` is primary, update both hrefs AND visible labels to `https://github.com/sajal1701`. Test them while signed out. A different username is a mismatch to resolve, not proof of a broken account. |
| P1 | `#projects`, currently after the long Journey | Two cards contain generic claims, with no clickable proof | Move Selected Projects immediately after the hero; make JobTrack the first software case study. Every featured card needs Code, a screenshot or recorded walkthrough, scope, one design decision, validation evidence and limitations. Only label a link Live demo after deploying and checking it. |
| P1 | `#projects` — Distributed Cache System | Says scalable, high concurrency and low latency without workload/results | Link actual source and tests. Add LRU/TTL/concurrency semantics and a reproducible workload. Report throughput and p50/p95 only after measuring, with hardware, command, request count and concurrency. If source is unavailable, remove from featured work until inspectable. |
| P1 | `#projects` — Agentic RAG Chatbot | Claims improved factual accuracy without baseline or evaluation | Link the actual chatbot repository, document corpus and retrieval/generation boundary. Add baseline comparison, labelled queries, citation/error examples, cost/latency method. Do not describe the separate lexical RAGBench project as an agentic chatbot. |
| P1 | Hero and `#contact` | No resume download; positioning starts `Journey` rather than the intended role | Add View projects, Download resume and Contact actions. Confirm resume dates/links before uploading. State target role and location; publish availability/work rights only if accurate and deliberately provided. |
| P2 | `#journey` | Internship detail is hidden behind clickable `div` cards; source has no keyboard toggle semantics | Separate Education and Experience. Show the strongest two evidence bullets by default. Use a real button with `aria-expanded`/`aria-controls` for optional detail; verify keyboard and focus behavior. |
| P2 | Experience bullets | `500K+ daily`, `millions`, `1,000+ users` and `Led development` have no visible substantiation | Keep figures only with an explainable basis and an accurate personal contribution. Attach approved/redacted artifacts where possible; otherwise use precise qualitative scope. Never publish client data or confidential screenshots. |
| P2 | `#skills` | Long tools list is not connected to work | Group into Software, Data, Delivery; link each featured skill to a case study. Move tools with only introductory exposure into Learning, or omit them. Do not add technologies solely for keywords. |
| P2 | `index.html` head | Generic `sajal-portfolio` title, default Vite favicon, no description | Use `Sajal Gangrade | Software & Data Projects`, a factual description, a personal favicon and verified share metadata. Check the actual project Pages URL before setting canonical/OG URLs. |
| P3 | Site and deployment | No tracked test/build workflow or browser evidence | After restoring source, add clean build CI, internal-link checks, mobile/keyboard review and a screenshot. Record measured accessibility/performance results only after running the relevant audits. |

## Exact section order and draft content

1. **Hero (`#about`)**: name, `Software & data engineering portfolio`, short
   value statement, confirmed location/qualification timing, three actions.
   Suggested body: “Projects in backend services, application data, and retrieval
   evaluation, with code, design decisions, and reproducible checks.” This is
   proposed positioning; do not imply commercial deployment or graduation.
2. **Selected projects (`#projects`)**: JobTrack; one evidenced data/analytics
   project; cache/chatbot only when their source and supporting evidence exist.
3. **Experience (`#experience`, replacing the mixed Journey emphasis)**: title,
   organization, actual dates, contribution, technical decision, observable
   outcome. Example structure: “Implemented [component] using [tools]; validated
   [behavior] with [method]; collaborated with [team/stakeholder].” Brackets are
   authoring prompts, not publishable claims.
4. **Education (`#education`)**: exact degree names and confirmed completion or
   expected completion month/year. Do not infer graduation from the `2026` label.
5. **Skills (`#skills`)**: short evidence-linked groups, not an inventory.
6. **Collaboration (`#about-more`)**: one leadership example describing personal
   action, constraints and learning; verify any attendance/award claims.
7. **Contact (`#contact`)**: consistent email, LinkedIn, primary GitHub, resume.
   Update navigation labels/anchors to match the new sections.

## Project evidence to prepare first

### 1. JobTrack — software engineering anchor

Draft card copy:

> A job application tracker built with FastAPI, SQLite and JavaScript. Accounts
> have private records and filtered CSV exports. The API supports validated
> partial updates; tests cover cross-account access and CSV text preservation.

Use [the public repository](https://github.com/sajal1701/jobtrack),
[API implementation](https://github.com/sajal1701/jobtrack/blob/main/jobtrack/api.py),
[ownership/auth tests](https://github.com/sajal1701/jobtrack/blob/main/tests/test_auth.py),
and [CSV/edit tests](https://github.com/sajal1701/jobtrack/blob/main/tests/test_api.py)
as evidence. These files were inspected locally; tests were not rerun for this
portfolio review. Do not call this a deployed production service.

Prepare:
- A real screenshot with synthetic applications only and a short recording of
  registration, adding a record, filtering and downloading CSV.
- A small browser → FastAPI → SQLite diagram and an explanation of parameterized
  queries, ownership and session cookies.
- A link to an actual successful CI run for the referenced revision, rather than
  a hardcoded badge/test count that may become stale.
- A tradeoff paragraph: SQLite for local simplicity; HTTPS/persistent storage
  needed for hosting; password reset and browser detail editing remain gaps.
- A contribution note explaining what you designed, changed, tested and learned,
  and any assistance used. Commit volume is not a substitute for this evidence.

### 2. Data evidence — choose based on the application

For data science/AI roles, RAGBench is a candidate already present in the local
workspace. Its README describes BM25 vs TF-IDF, Recall@k/MRR@k/nDCG@k, and a tiny
synthetic dataset. Its publication, current correctness and results were not
verified in this review. Before featuring it, publish/verify the repository,
run the documented CLI, attach the exact dataset/config/result artifact, and
show one failed query with an explanation. Do not equate lexical retrieval
scores with chatbot factuality or claim real financial-domain performance.

For data analyst/engineering roles, add or adapt one genuine public-data project
with: dataset source/license and snapshot date, schema, SQL transformation,
null/duplicate checks, a reproducible run command, one dashboard screenshot,
and a short explanation of a decision the analysis supports. Include sampling,
missingness and interpretation limitations. This is work to do, not evidence
currently established by the portfolio.

### 3. Existing cache/chatbot projects — evidence gate

Before either card remains featured, supply its repository and a one-command
example. For cache: eviction boundary and concurrent-access tests, plus measured
workload details if claiming speed. For chatbot: retrieval baseline, answer
citation examples, evaluation labels and failure cases. If either project cannot
be shared, use a permitted synthetic reconstruction and label it explicitly.

## README changes

The README previously contained only the Pages URL. This commit replaces it with
an overview, portfolio link, verified JobTrack code link, deployment structure,
source/build limitation and a link to this review. It avoids inventing local
`npm` commands because this checkout has no `package.json` or original source.

After source recovery, extend that README in this exact order:

1. Screenshot with useful alt text and the verified live URL.
2. Two or three selected project links, each with a one-sentence problem/result.
3. Source structure and actual prerequisites, package manager and lockfile.
4. Verified install, development, build and preview commands.
5. GitHub Pages deployment steps, project base path and rollback procedure.
6. Content-maintenance checklist: dates, resume, links, privacy and evidence.
7. Validation commands and links to real CI results; attribution and asset rights.

## Execution sequence and acceptance gates

- **First content session:** resolve internship/profile/education facts; prepare
  resume; recover source. Acceptance: no contradictory status labels, consistent
  contact routes, buildable checkout. Status corrections require confirmed facts.
- **Second session:** move projects up and add JobTrack case study, code links
  and synthetic-data screenshot. Acceptance: a reviewer can inspect code,
  validation and limitations without searching your GitHub profile.
- **Third session:** produce one data evidence pack and replace vague cache/RAG
  claims with verifiable material. Acceptance: another person can reproduce a
  result and see at least one failure case.
- **Final presentation pass:** keyboard/mobile checks, metadata and deployment
  CI. Acceptance: navigation and expandable details work by keyboard, links are
  checked, the resume opens, and a clean build publishes the intended Pages path.

Review the page once for each role family before applying. Feature software
behavior and tests for software roles; data lineage, SQL and interpretation for
data roles; collaboration and accurate qualification timing for graduate roles.
Do not use fabricated metrics, backdated commits or an unverified availability
statement to make the page appear current.
