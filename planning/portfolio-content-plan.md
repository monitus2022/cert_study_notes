# Portfolio Content Plan — AI Engineer Resume Notes

> Handoff document for the next agent. Read this fully before editing either site or either project README.
>
> Status: planning
> Owner: Tommy Cheung
> Last updated: 2026-12-02
> Scope: content architecture and writing plan. No product code changes.

---

## 0. Quick summary for the next agent

The goal is to turn the notes site into the **human-readable memory** of two resume projects, while keeping the main personal site as a **stable 2–3 minute case study**.

The intended split:

- **Main personal site** (`portfolio-website-astro`) — short, outcome-first case studies. Minimal in volume, complete as a story.
- **Notes site** (`cert_study_notes`, MkDocs) — deep dives: architecture, evaluation, decisions, experiments, journey, design FAQ, evidence.
- **Repo READMEs** — front door for developers: run it, verify it, see the shape. Duplicate summaries, link details.
- **Repo `docs/`** — canonical engineering record and long-term memory for coding agents.

Do not invent metrics. Use the fact sheet in section 9 and link to the evidence. Label status honestly: `shipped`, `partial`, `deferred`, `rejected`, `flag-off`.

### Key decisions already made in this planning conversation

| Decision | Rationale |
|---|---|
| Main site carries the 2–3 minute case study | First impression; many recruiters will not click through |
| Main site is minimal in volume, complete in signal | A pure teaser loses trust and SEO |
| Notes site carries the deep dive, journey, and FAQ | It is the living human memory |
| Repo `docs/` remains the canonical engineering record | It is also the coding agent's long-term memory |
| README duplicates summaries, links details | Different audience and intent from the notes site |
| Interview prep is framed as a Design FAQ / Reviewer's guide | Natural engineering artifact; not suspicious |
| Private interview rehearsal is not published | Keep it in `planning/` or a private repo |
| Datahub journey uses a simplified `D0`–`D5` and `X`, with no dates | The project had a long dormant gap; capability order is more useful than a long ladder |
| Repo GitHub milestones are not the journey structure | They describe release scope, not actual progression |
| HK is functionally complete; OWL is pre-publication | Do not imply OWL completion or call either project launched |
| Main site uses rounded metrics; exact values stay in evidence | Rounded values read better and avoid false precision |
| Journey pages are public | They are strong evidence of judgment and iteration |
| Notes nav keeps “Projects” | Avoid churn; it matches the main-site URL structure |
| Placeholder project pages are deleted | Git history preserves them; the two real hubs replace them |
| Resume bullet bank is published on the notes site | It is portfolio material, not private rehearsal |

### How to use this document

Start with section 13 (implementation checklist), then read the section for the surface you are editing. Section 9 is the fact sheet; use it instead of guessing numbers. Section 14 records the owner’s resolved decisions; do not reopen them without asking.

### Publication status — read before writing any claim

**HK Housing Datahub is functionally complete and deployed.** **O.W.L. Online is pre-publication** and still in final polish. Public URLs exist for both, but do not describe either as launched or production-grade beyond the evidence.

| Project | What exists | Project-level status to use |
|---|---|---|
| O.W.L. Online | API, frontend, eval harness, five subject packs, five exam banks | `pre-publication`, `in final polish` |
| HK Housing Datahub | Live dashboard, schema-9 snapshot, eight marts, quality gates | `functionally complete`, `deployed`; user testing remains |

Use `shipped` for individual capabilities that are actually complete. Use `partial`, `flag-off`, `deferred`, or `rejected` where true. For HK, "functionally complete" means the core build is done and deployed; it does not mean feature-level user testing is finished.

### Partner-name policy (NDA)

The startup's technology partnerships are under NDA. Never publish the partner names, logos, or
identifiable architecture on any surface: main site, notes site, READMEs, or planning docs.

- Use “two major technology partners” or “a global hardware vendor and a cloud provider.”
- Describe the work at the level of architecture, constraints, and outcomes.
- Omit any detail that could identify a partner, including product-specific integrations.
- Do not add the names to code comments, commit messages, or placeholder text.
- If a detail needs partner context to make sense, leave it out rather than risk disclosure.

This rule applies to the professional-work section that will be written later. It does not apply
to personal certifications or to public study notes about third-party products.

---

## 1. Context

The notes site was originally a certification study-notes site. It is being revamped into an **AI engineer interview and engineering notes site**.

Two resume projects are the centrepiece:

1. **O.W.L. Online** — grounded, agentic RAG application with chat, subject packs, an exam bank, hybrid grading, and evaluation gates.
2. **HK Housing Datahub** — batch data platform ingesting Hong Kong housing data, with quality gates, analytics marts, a versioned serving snapshot, and a static dashboard.

The two projects are deliberately complementary:

- OWL is the **AI product / agentic RAG** proof.
- HK Housing is the **data platform / data engineering** proof.

Narrative: *“I can build the data platform and the AI product on top of it.”*

### Current state

HK Housing is **functionally complete and deployed**; O.W.L. Online is **pre-publication** and in final polish. Do not claim launch or production-grade status beyond the evidence.

- Main site already has project pages:
  - `src/content/project/owl-online.md`
  - `src/content/project/hk-housing.md`
  - `src/pages/projects/[slug].astro`
  - `src/pages/projects/index.astro`
  - `src/content.config.ts`
- Notes site has placeholders:
  - `docs/projects/index.md`
  - `docs/projects/project-1.md`
  - `docs/projects/project-2.md`
  - `docs/projects/project-3.md`
- Repos contain rich material:
  - OWL: `README.md`, `AGENTS.md`, `docs/architecture.md`, `docs/workplan.md`, `docs/runs/`, `eval/README.md`, `docs/routing-contracts.md`.
  - HK: `README.md`, `PROJECT_REVIEW.md` (one level above the Datahub repo), `docs/architecture.md`, `docs/decisions.md`, `docs/quality.md`, `docs/serving.md`, `docs/deployment.md`, `docs/roadmap.md`, `docs/nl-search-development.md`.

The eventual published snapshot only shows the best version. The journey — what was tried, rejected, and learned — is currently only recoverable from issues, PRs, commits, and run records. The notes site must preserve that human memory.

---

## 2. Goals and non-goals

### Goals

- Give a hiring manager a complete 2–3 minute story per project on the main site.
- Give an interviewer a deep, honest, evidence-linked record on the notes site.
- Preserve the project journey and decision rationale for future interview answers.
- Make the two projects read as complementary, not duplicative.
- Keep maintenance bounded: duplicate summaries, link details.

### Non-goals

- Do not build a second full portfolio site.
- Do not publish private interview rehearsal material.
- Do not turn the notes site into a mirror of the repo docs.
- Do not copy full evaluation tables into the main site or README.
- Do not add unverified claims or speculative numbers.
- Do not change project code.

---

## 3. Surfaces and audiences

| Surface | Audience | Job | Update cadence |
|---|---|---|---|
| Main personal site | Recruiter / hiring manager | 2–3 minute story and first impression | At milestones |
| Notes site | Interviewer / engineer / future self | Deep dive, journey, decisions, experiments, FAQ | Per experiment or milestone |
| Repo README | Developer or recruiter on GitHub | Run it, verify it, understand the shape | Per release |
| Repo `docs/` | Contributor / coding agent / future self | Canonical engineering record | With the code |

---

## 4. Memory model and source of truth

There are four kinds of memory. Keep them distinct.

| Memory type | Lives in | Optimised for | Canonical for |
|---|---|---|---|
| Agent memory | `AGENTS.md`, `docs/architecture.md`, `docs/workplan.md`, `docs/quality.md` | An agent resuming work across sessions | Invariants, commands, file maps, status |
| Decision memory | Repo ADRs, issue/PR threads | “Why did we choose this?” | Decision rationale |
| Experiment memory | `docs/runs/`, eval logs | “What did we try, and what happened?” | Run metrics and gates |
| Human memory | Notes site: journey, decisions, experiments, FAQ | You, six months later; the occasional deep interviewer | Curated narrative |

### Source-of-truth rules

- Code behaviour: the repo.
- Exact metrics: repo run records / eval results.
- Decision rationale: repo ADRs or issue threads.
- Curated narrative: notes site.
- Recruiter summary: main site.
- Quickstart: README.

If a fact appears in more than two places, make one place canonical and link the others.

---

## 5. Main personal site plan

Repository: `~/Documents/Github/portfolio-website-astro`

### 5.1 Role

The main site is **minimal in volume, not in signal**. A visitor must understand the project without clicking through. The notes site is for depth, not for basic context.

Target per project:

- 400–600 words
- 3 headline metrics, rounded (e.g. `~0.76`, `1.1M`)
- 1 architecture image
- 3 key decisions, one line each
- 1 honest limitation
- 3 links: deep dive, project site (status labelled honestly), repo

### 5.2 Case study template

1. **Hook** — what it is, who it is for, one sentence.
2. **Three result bullets** — each with a rounded number.
3. **One architecture image** — thumbnail, links to the deep dive.
4. **Three key decisions** — one line each.
5. **One honest limitation** — builds credibility.
6. **CTA row** — Deep dive, project site (status labelled honestly), repo.

Add a “For reviewers” box near the top:

> If you have five minutes: read the three results below, then the architecture note. If you have twenty: start with the evaluation page.

### 5.3 Astro changes

Add to `src/content.config.ts`:

```ts
deepDiveUrl: z.string().url().optional(),
deepDiveLabel: z.string().default("Read the deep dive"),
lastVerified: z.string().optional(),
```

Render a prominent deep-dive callout in `src/pages/projects/[slug].astro`, after the summary:

> **Deep dive:** architecture, evaluation, decisions, and what failed → `notes.monitus.org/projects/<slug>/`

Do not overload `docsUrl`; it currently points to API docs for OWL.

Update `src/site.config.ts`:

- Rename the resource link “Study Notes” to **“Engineering Notes”**.
- Keep the external URL `https://notes.monitus.org`.

### 5.4 Content per project

#### O.W.L. Online

Headline metrics:

- Hit@5 0.76 on a 61-item gold set
- 10/10 abstention on unanswerable questions
- 5 exam banks with calibrated hybrid grading

Key decisions to mention:

- Hybrid dense + BM25 retrieval with RRF and reranking.
- Offline exam bank, not request-time generation.
- Typed citation authority, not prompt-only grounding.

Honest limitation:

- Lesson faithfulness is still low (11/30 after #310); the multi-book path is flag-off.

#### HK Housing Datahub

Headline metrics:

- 1.12M sale transactions, 53k rentals, 9,750 estates
- 98.5% sale-type coverage with unrecoverable rows documented
- Schema-9 snapshot with eight marts, including 84,798 recent-sale flats
- ~8.7 MB versioned serving snapshot behind a live static dashboard

Key decisions to mention:

- SQLite with idempotent upserts for a single-writer platform.
- Materialized marts, not live dashboard joins.
- Static versioned snapshot, not a live API.
- Flats, not listings: a separate unit grain with a comparable-based reference price.

Honest limitation:

- Scraped data, not official; no live API; manual refresh; ML model deferred; feature-level user testing still pending.
- MTR-line coverage keeps only the first line per estate; RVD benchmarks are regional aggregates,
  not estate-level valuations.

### 5.5 What not to put on the main site

- Full architecture docs
- Full evaluation tables
- Decision logs
- Experiment history
- Design FAQ
- Issue lists
- Private interview prep

---

## 6. Notes site plan

Repository: `~/Documents/Github/cert_study_notes` (MkDocs Material)

### 6.1 Role

The notes site is the **living human memory** of the projects. It should be readable as a narrative, not a mirror of the repo.

### 6.2 Proposed tree

```text
docs/projects/
  index.md                      # portfolio landing + skills matrix
  owl-online/
    index.md                    # hub: recap, status, reading path
    architecture.md
    evaluation.md
    decisions.md
    experiments.md
    journey.md
    agent-workflow.md
    design-faq.md
    evidence.md
  hk-housing/
    index.md
    architecture.md
    data-quality.md
    decisions.md
    experiments.md
    journey.md
    design-faq.md
    evidence.md
  skills-matrix.md
```

Keep `docs/notes/` for reusable concept notes (RAG evaluation, idempotent loads, judge calibration). Each concept note should end with “Where I used this” linking to a project page.

Private interview prep should live outside `docs/`, for example `planning/interview-prep/`, and must not be published.

### 6.3 Project hub template

Each project hub must work as a standalone landing page:

- 5-line recap
- Status box: project-level `functionally complete` / `pre-publication`, plus capability-level `shipped`, `flag-off`, `deferred`, `last verified`
- “What this project demonstrates” — 3 bullets
- Read-next table: page and focus, without time estimates
- Link back to the main-site case study
- Link to the project site with its current status (HK functionally complete; OWL pre-publication) and repo

Example read-next table:

| Page | Focus |
|---|---|
| Journey | Phases, rejected paths, and what changed |
| Architecture | Request path, boundaries, and contracts |
| Evaluation | Gold sets, baselines, and failure modes |
| Decisions | What was chosen, rejected, and why |
| Design FAQ | The questions a reviewer will ask |

### 6.4 Deep-dive pages

#### Architecture

- Request path and data path
- Boundaries and contracts
- One full diagram
- “Why this boundary exists” for each major boundary

#### Evaluation

- Gold sets and fixtures
- Separate scoring for retrieval, generation, grounding, abstention
- Pinned baseline and gate
- What each metric can and cannot tell you
- Statistical caution: small n, Wilson bounds, median-of-three

#### Decisions

Use a consistent decision card:

```text
Decision:
Context:
Options considered:
Choice:
Evidence:
Consequence:
What would have broken with the alternative:
Revisit if:
```

#### Experiments

Use a consistent experiment card:

```text
Hypothesis:
Pre-registered bar:
Setup / fixture:
Result:
Decision:
Why it failed or passed:
What I would try next:
Evidence:
```

### 6.5 Journey pages

The journey is a capability history, **not a calendar**. Use stage IDs, not dates.

#### OWL Online

Use capability phases already present in the workplan:

- V1 — Shippable
- V2 — Deepening
- V2.5 — Subject packs
- V3 — Exam bank and continuity
- V3.1 — RAG hardening

For each phase: goal, what shipped, key decision, metric before → after, what failed, what I would tell my past self, links.

Do not use GitHub milestone names as the narrative structure; they describe release scope, not actual progression.

#### HK Housing Datahub

Use custom stage IDs `D0`–`D5`, plus `X` for deliberately not built. **No absolute dates.** The project had a long dormant gap; the order is dependency order, not calendar order.

| Stage | Name | Question it answers | What shipped | Evidence |
|---|---|---|---|---|
| **D0** | Source proof | Can we get the data at all? | HKP crawlers, raw payload capture, JSON-to-table mapping, wiki fetch, first embedding prototype | issues #3–#10, `HK_Housing_Crawler`, `docs/api_responses/` |
| **D1** | One schema | Can the data live in one model? | Consolidated Datahub repo, SQLAlchemy star schema, partitioning, retries, SQLite, Docker, Chroma | `docs/db.dbml`, README |
| **D2** | Trustworthy reruns | Can we rerun without corrupting data, and trust the tables? | Idempotent upserts, additive migrations, `pipeline_runs` metadata, lazy credentials, read-only quality gates, coverage audits, orphan repair, baseline stats | ADR-002, #15, #16, #21, `docs/quality.md` |
| **D3** | Public analytics | Can someone answer market questions without a backend? | Seven marts, indexes, documented grains, versioned snapshot, manifest contract, gzip, R2, static React dashboard | #18, #20, #33, #40, ADR-003/004/005, `docs/data-dictionary.md` |
| **D4** | Breadth and search | Is the data complete enough, and can someone ask in natural language? | Rentals, RVD benchmarks, sale-type backfill, wiki links; deterministic browser-side NL search and the unit-grain Units view | #62, #71, #98, #103, #119, #145–#184, `docs/roadmap.md` |
| **D5** | Operational maturity | Can it run itself? | Live static deployment; incremental crawls, scheduler, monitoring, stale-data alerts, and Parquet exports remain roadmap | `docs/deployment.md`, `docs/roadmap.md` |
| **X** | Deliberately not built | What did you refuse? | Hedonic ML model, text-to-SQL, live API, Kafka/Spark/Airflow | `docs/decisions.md`, `docs/roadmap.md` |

Add a short section between D1 and D2:

> **The dormant gap.** After the prototype, the project was left as-is. The rebuild started from the existing crawler and schema rather than from scratch. The gap explains why the early code and the later code follow different conventions: D0–D1 were exploratory; D2 onward were rebuilt under a phase plan with tests, quality gates, and a serving contract.

Add a “one-line spine” at the top:

> D0 proved the source; D1 made one schema; D2 made reruns safe and the data trustworthy; D3 made it analyzable and public; D4 broadened the data and shipped the search and unit-grain layer; D5 is the remaining operational work. X is what I deliberately did not build.

Add a snapshot-evolution table without dates:

| Snapshot | What it added | Why it mattered |
|---|---|---|
| schema 5 | `catalog.json` and `wiki_title` | Made dataset metadata and wiki links part of the snapshot |
| schema 6 | Monthly district price bands and segment summaries | Added distribution and segment comparisons |
| schema 7 | RVD benchmark export | Added official aggregate context |
| schema 8 | Sale-type labels in the recent-transactions export | Enabled first-hand/second-hand filtering |
| schema 9 | Unit-grain `unit_recent` export with reference prices | Added the 84,798-flat Units view |

Mapping confirmed against `docs/serving.md` on 2026-12-02.

### 6.6 Decision register

Create a table per project, with the full record in the repo or a linked page:

| ID | Decision | Alternatives | Evidence | Status |
|---|---|---|---|---|

Each entry answers:

- What triggered the decision?
- What options were considered?
- What evidence chose between them?
- What would have broken with the alternative?
- When would you revisit it?

### 6.7 Experiment register

For agentic AI work, this is the most valuable page. Normalise the run records:

| ID | Hypothesis | Config / fixture | Gate | Result | Decision |
|---|---|---|---|---|---|

Link to the exact run record. Do not copy every table.

### 6.8 Design FAQ / reviewer guide

Do not call it “Interview Questions”. Use **Design FAQ** or **Reviewer’s Guide**.

Suggested intro:

> If you are reviewing this project, these are the questions I would ask first, with links to the evidence.

Group questions:

- Architecture and scope
- Retrieval and generation
- Evaluation and quality
- Data and operations
- Tradeoffs and failures
- What I would do next

Answer format:

```text
### Why hybrid retrieval instead of dense-only?
Short answer:
Evidence:
Tradeoff:
Follow-up:
```

Target 12–18 questions, 80–150 words each.

### 6.9 Skills matrix

Put this on `docs/projects/index.md` or `docs/projects/skills-matrix.md`.

| Competency | OWL Online | HK Housing | Evidence |
|---|---|---|---|
| Data ingestion at scale | corpus ingest, chunking, index builds | 1.12M transactions, 53k rentals, 9.7k estates | READMEs, pipeline docs |
| Schema and data modeling | subject packs, exam bank schema, evidence snapshots | 30+ table star schema, 8 marts | `docs/db.dbml`, pack schema |
| Pipeline reliability | eval gate, run records, pinned config | idempotent upserts, migrations, run metadata | ADR-002, CI |
| Retrieval engineering | hybrid dense + BM25 + RRF + rerank | Chroma embeddings for wiki text | eval results |
| Agentic orchestration | LangGraph router, policy/closed-fact/teaching gates | deterministic browser-side NL search, no model call | `routing-contracts.md` |
| Evaluation | gold set, judge calibration, abstention, negative results | quality gates, coverage audits, test suite | run records, `quality.md` |
| Guardrails and security | typed citations, injection hardening, least-privilege contracts | read-only quality checks, upload gating | issues #216–#220, #307 |
| Cost and latency | token budgets, exact cache, graceful degradation | static snapshot, gzip, lazy loading | workplan, ADR-005 |
| Product delivery | FastAPI/SSE + React/Vite on Cloudflare | live static React dashboard on Cloudflare | project sites |
| AI-assisted engineering | AGENTS.md, reviewer subagent, MCP, per-ticket disclosure | agent workplans, review workflow | `AGENTS.md`, PR history |

### 6.10 Evidence index

One page per project mapping claims to evidence:

| Claim | Evidence |
|---|---|
| Hit@5 0.76 | `docs/runs/2026-11-07-113-ingest-rebaseline.md` |
| 5 exam banks | issues #190, #213, #228, #230, #231 |
| 1.12M transactions | `docs/baseline-stats.md`, README |
| 8 marts | `docs/data-dictionary.md` |
| 84,798 recent-sale flats | `docs/serving.md` (schema 9) |

### 6.11 What not to put on the notes site

- Raw issue dumps
- Full repo docs copied verbatim
- Private interview rehearsal
- Unverified numbers
- Blame or self-flagellation
- Dates in the Datahub journey headings

---

## 7. Repo README plan

### 7.1 Role

The README is the front door to the repo, not the full design document. It should let a developer run the project and let a recruiter verify the claims.

### 7.2 Required sections

- One-paragraph description
- Project site link and screenshot (status labelled honestly)
- 3 headline results, not the full table
- Quickstart
- Simplified architecture diagram
- Status and known limitations
- Documentation map near the top

Example documentation map:

```text
- 2-minute case study: https://monitus.org/projects/owl-online/
- Deep dive: https://notes.monitus.org/projects/owl-online/
- Architecture: docs/architecture.md
- Evaluation records: docs/runs/
- API docs: https://api.monitus.org/docs
```

### 7.3 Duplication rules

Duplicate stable summaries. Link volatile details.

| Content | Copies | Where |
|---|---|---|
| One-liner | 3 | README, main site, notes hub |
| 3 headline metrics | 3 | README, main site, notes hub |
| Architecture diagram | 2 | Simplified in README/main; full in notes |
| Full evaluation tables | 1 | Notes site or repo `docs/` |
| Decision records | 1 | Repo `docs/` or notes |
| Experiment log | 1 | Repo `docs/runs/` or notes |
| Quickstart | 1 | README |
| FAQ | 1 | Notes site |
| Limitations | 2 | README and main site; full caveats in notes |

### 7.4 README length

Aim for 150–300 lines. Keep the top screen tight: name, one-liner, project link (status labelled honestly), badges, screenshot. Move deep detail to `docs/` and link it.

The current READMEs are detailed and valuable. Do not gut them; restructure so the first screen is a front door and the detail is linked.

---

## 8. Content rules

1. **Claim + number + link.** Every strong claim gets a metric and an evidence link. Round on the main site; use exact values in the notes and evidence.
2. **Label status.** `shipped`, `partial`, `flag-off`, `deferred`, `rejected`.
3. **One metric per bullet.** Do not stack five numbers into one sentence.
4. **Include one failure per project.** It signals judgment.
5. **Date-stamp headline metrics.** Use `lastVerified`.
6. **Do not duplicate full tables.** Summaries travel; details stay put.
7. **Reciprocal links.** Main case study → notes hub; notes hub → main case study; both → project site/repo.
8. **Consistent slugs.** `owl-online` and `hk-housing` on both domains.
9. **No dates in the Datahub journey.** Use `D0`–`D5` and `X`.
10. **Separate public journey from private postmortem.** Public: what was tried, learned, changed. Private: what went wrong, what you would do differently.
11. **Do not publish private interview prep.** Keep it in `planning/interview-prep/` or a private repo.
12. **Do not overclaim.** Say “personal project”, not “production-scale”.

---

## 9. Fact sheet

> Last verified: 2026-12-02. HK is functionally complete and deployed; OWL is pre-publication. Re-verify every number before reuse. Metrics drift.

### 9.1 O.W.L. Online

Repository: `~/Documents/Github/owl-online`
Project site (pre-publication): https://owl.monitus.org
API (pre-publication): https://api.monitus.org

Project shape:

- Grounded, agentic RAG study assistant.
- Chat, practice, feedback, lesson mode, exam bank.
- FastAPI + SSE, LangGraph router, hybrid retrieval (dense + BM25 + RRF) + rerank.
- Provider adapters for OpenRouter and Bedrock.
- React + Vite frontend on Cloudflare Pages.

Constraints:

- The source corpus is copyrighted and is not committed to the repo.
- The deployment region bans OpenAI, Anthropic, and Google models; only open-weight and Amazon models are callable.
- Chat is the variable-cost surface; exam content is mostly fixed and offline.
- Exam answers must be auditable: evidence snapshots, pinned judge, deterministic totals.

Latest measured metrics (pre-publication; re-verify at launch):

| Metric | Value |
|---|---:|
| Hit@5 overall | 0.76 |
| Hit@5 multi-part | 0.67 |
| Hit@5 named reference | 1.00 |
| Judge correct | 13/15 |
| Faithful | 13/15 |
| Abstention on unanswerable | 10/10 |
| Lesson citation recall | 0.9615 |
| Lesson citation validity | 1.0000 |
| Lesson faithfulness | 11/30 after #310; 4/30 after #251; 2/30 baseline |

Exam bank:

- Five banks, 25 MCQ + 25 short answer each.
- DADA 1.1.0; other four 1.0.0.
- Hybrid grading: deterministic MCQ, pinned LLM judge for short answers, deterministic totals and bands.
- Judge calibration: adjacent agreement 0.9167–1.0000; MAE 0.042–0.375; median-of-three for DADA.

Negative results to preserve:

- Multi-book path: coverage 0.88, citation validity 0.93, faithfulness 0.79 vs 0.88 bar, 4.7k vs 3k tokens; flag stays off.
- Contextual retrieval: Hit@5 0.72 vs 0.76; rejected.
- Model routing for practice/feedback: cheaper but lost citations and error specificity; flag off.
- Hard paragraph gate: faithfulness 5/30 but scope and false refusal worse; rejected.
- Persona raster art blocked by provider terms; switched to inline SVG.

Agentic AI evidence:

- Policy / closed-fact / teaching gates before retrieval.
- Typed citations: `policy:script:`, `persona:`, `lore:`, `lesson:`.
- Cross-type authority checker.
- Prompt injection hardening (#307), instruction hierarchy (#310).
- Short-term memory opt-in via `thread_id`, process-local.
- Cost controls: per-session/IP caps, exact cache, token budget, graceful degradation.

AI-assisted development evidence:

- `AGENTS.md` as operating contract.
- Read-only reviewer subagent.
- GitHub MCP for issues and review comments.
- Per-ticket AI/human contribution disclosure.
- Human owns contracts, eval discipline, scope, defaults, flags, final review.

Repo scale:

- ~579 commits.
- ~131 issues visible in the API (31 open, 100 closed; closed list capped at 100).
- ~66 run records plus an index.
- GitHub milestones: V1, V2, V3, V3.1, Future/Backlog. V2.5 is in the workplan, not a GitHub milestone.

### 9.2 HK Housing Datahub

Repository: `~/Documents/Github/HK_Housing/HK_Housing_Datahub`
Project site (functionally complete, deployed): https://hk-housing.monitus.org
Snapshot host: https://hk-housing-datahub.monitus.org

Project shape:

- Batch data platform for Hong Kong housing data.
- Sources: HKP, Chinese Wikipedia, RVD.
- SQLite star schema, quality gates, eight marts, generated data catalogue, schema-9 versioned
  snapshot on R2, live static React dashboard.
- Optional Chroma embeddings for wiki text.
- Frontend: overview KPIs, sale/rent pulse, district league, yield scatter, price bands, segment
  comparisons, RVD benchmarks, map clustering, estate deep links, recent transactions,
  catalogue, and Wikipedia links.

Scale:

| Fact | Value |
|---|---:|
| Sale transactions | 1,122,622 |
| Rental transactions | 53,038 |
| Estates | 9,750 |
| Buildings | 30,501 |
| Units | 1,236,321 |
| Estate monthly market rows | 546,168 |
| Unit feature rows | 586,041 |
| Wikipedia estates | 824 |
| Chroma chunks | 3,780 |
| Sale date range | 1996–2026 |
| Reference DB size | ~518 MB |
| Serving snapshot | ~8.7 MB across 13 uploads (12 build files + pointer) |
| Snapshot schema | 9 |
| Recent-transaction export | 87,393 rows (97.6% typed) |
| Unit-grain export | 84,798 rows; 83,304 with a reference price |
| Data catalogue | 28 tables, 4,010,048 rows |
| Analytics marts | 8 |
| Backend tests | 141 collected on `dev` (118 on `main`) |
| GitHub issues | 83 total (21 open, 62 closed) |
| Commits | ~390 on `dev`; ~300 on `main` |

Data-quality facts:

- `mkt_type` coverage 98.5%; the recent-transaction export is 97.6% typed by sale type.
- 16,410 older rows remain `NULL`; a measured retry of 4,818 affected buildings recovered one row, so the remainder is documented as unrecoverable.
- `net_area` null or non-positive for ~24.0% of units.
- `bedroom` missing for ~47%.
- Coordinates missing for 633 estates.
- `first_op_date` missing for 887 estates.
- 160 `buildings.phase_id` orphan rows found and repaired; the refreshed DB reports 0 critical findings.
- Quality gate after the 2026-11 refresh: `warn`, 0 critical, 3 warnings (non-positive areas, estate coverage, transaction estates without market data).
- `estate_mtr_lines` keeps only the first MTR line per estate, so support is incomplete.
- RVD is a separate region × saleable-area-class aggregate layer, never mixed into estate-level figures.

Decisions:

- ADR-001: SQLite for the local/portfolio platform.
- ADR-002: idempotent upserts instead of staging tables.
- ADR-003: materialized marts instead of live dashboard queries.
- ADR-004: static versioned snapshot on R2 instead of a live API.
- ADR-005: gzip JSON rather than Parquet for the serving layer.
- ADR-006: gate the legacy raw uploader.
- RVD benchmarks as a separate region × saleable-area-class layer, never mixed into estate-level
  figures.
- Generated data catalogue from curated metadata plus read-only introspection.
- Do not build text-to-SQL.
- Do not over-engineer with Kafka/Spark/Airflow.

NL search:

> Status: shipped in the static bundle behind a default-on flag. The lexicon is the production
> path; the distilled teacher/student model remains deferred.

- Deterministic lexicon runs in the browser; `VITE_FEATURE_NL_SEARCH` is on in production and
  the flag-off build tree-shakes the parser out.
- Lexicon parses first; model, when it exists, is a second opinion.
- Covers English, Chinese, and mixed rows.
- Five outcomes: APPLY, APPLY+IGNORED, APPLY+DEFAULTED, ABSTAIN, REFUSE.
- 9,750 estates and 84,798 recent-sale flats; estate index build ~59 ms; gazetteer ~1.4 kB
  gzipped.
- Size bands at 400 ft² and 700 ft², roughly the 25th and 75th percentiles.
- Result split: small 28.1%, middle 44.1%, large 27.8%.
- No backend, no per-request inference, no text-to-SQL.
- Latest pass: 18-utterance practicality probe; rent-budget false filter fixed; `港島` and
  `日出康城` resolved. Per-ft² price, `呎`/`平方米` area units, unspaced Chinese, and
  building-age filters are shipped in the lexicon.

Negative results / trial and error:

- `bulk_save_objects()` + in-memory PK sets caused unsafe reruns; replaced with `ON CONFLICT DO UPDATE`.
- Cloud upload failed on missing account ID, invalid endpoint, and credentials; credentials are now lazy and validated at upload time.
- Sale-type backfill recovered one row out of 4,818 buildings; stopped and documented.
- RVD granularity mismatch: region × area class, not estate-level.
- Joined district labels: components are planted, joined label is not typed.
- Estate names must resolve before district names (`Mei Foo Sun Chuen` starts with `Mei Foo`).
- Non-positive area is a source limitation, not a pipeline bug; warning, not critical.
- A rent budget (`租金2萬以下`) was parsed as a sale ceiling and returned an empty result that
  looked like a real answer; the practicality probe found it and the parser now discloses that
  rent is not filterable.
- Generated-text baselines can look clean while missing typed-speech failures; the 18-utterance
  probe found the one real bug.

---

## 10. Interview question bank design

Reuse the schema already in `planning/ai-engineer-domains.md`:

```text
id, domain, subtopic, difficulty, format, interview_round,
from_project, stem, answer, why_wrong, follow_up, project_story
```

Aim for 20–30 per project, with at least 30% tagged `from_project: true`.

### Sample OWL questions

- Why hybrid retrieval plus rerank instead of dense-only?
- Your Hit@5 is 0.76. Is that good? What does it hide?
- How do you separate retrieval failure from generation failure?
- Why is the judge a different model family from the generator?
- How did you calibrate the judge, and what did you do when it was unstable?
- Why is the exam bank generated offline instead of at request time?
- How do you prevent a retrieved document from injecting instructions?
- Why did the multi-book path fail, and why did you stop?
- What is the cost per chat request, and what degrades first under budget pressure?
- Why no auth yet, and what changes when you add it?

### Sample HK questions

- How do you make a 1M-row ingestion idempotent?
- Why SQLite, and when would you move to Postgres?
- How do you handle 24% missing `net_area` without biasing the dashboard?
- How do you version a public dataset and keep old snapshots valid?
- Why a static snapshot instead of a live API?
- How do you design a natural-language search without an LLM?
- How do you evaluate the NL parser?
- What was your worst data-quality bug, and how did you detect it?
- How would you scale this to daily incremental crawls?
- What would you do differently with 10x the data?

### Cross-project questions

- How would you put OWL’s retrieval layer on top of HK Housing’s data?
- Which project better demonstrates agentic AI, and which better demonstrates data engineering?
- Where did you choose not to use an LLM, and why?
- What would you build next, and what would you explicitly not build?

---

## 11. Resume bullet bank

Formula: **action + system + scale + metric + evidence link**.

### OWL

- Built a grounded RAG service (FastAPI/SSE, LangGraph router, hybrid dense+BM25 retrieval with reranking); achieved Hit@5 0.76 on a 61-item gold set, 13/15 judge-correct, and 10/10 abstention on unanswerable questions.
- Designed an evaluation harness that separates retrieval, generation, grounding, and abstention failures; gated CI on regression and committed ~66 run records.
- Killed a multi-book answer path after a pre-registered holdout missed faithfulness (0.79 vs 0.88) and token budget (4.7k vs 3k), keeping the feature flag off.
- Calibrated an LLM judge across five exam banks; median-of-three gating reached adjacent agreement 0.9167–1.0000 and MAE 0.042–0.375.

### HK Housing

- Built a batch data platform ingesting 1.12M sale transactions, 53k rentals, 9,750 estates, and 30,501 buildings into a 30+ table SQLite star schema with idempotent upserts, quality gates, and eight analytics marts.
- Published a schema-9 serving snapshot (~8.7 MB across 13 uploads: 12 build files plus the short-cache pointer) to R2 with a manifest contract and a generated data catalogue, served by a deployed static React dashboard with gzip and lazy loading.
- Added a unit-grain mart and Units view over 84,798 recent-sale flats, with a comparable-based reference price, sample count, and basis kept separate from the last sale.
- Integrated official RVD benchmarks as a separate region × saleable-area-class aggregate layer, keeping them distinct from estate-level HKP transactions and stating the granularity mismatch in the UI.
- Replaced non-idempotent bulk inserts with `ON CONFLICT` upserts; reruns became safe and memory bounded.
- Documented 16,410 unrecoverable sale-type rows after a measured retry rather than guessing, preserving 98.5% coverage with an explicit caveat.
- Shipped a deterministic browser-side natural-language search over 9,750 estates and 84,798 flats; probed it on 18 realistic utterances, found and fixed a rent-budget false filter, and disclosed every ignored term instead of silently approximating.

Publish the full bullet bank on the notes site with evidence links. Keep private interview rehearsal separate and unpublished.

---

## 12. Maintenance cadence

| Surface | When to update |
|---|---|
| Repo `docs/` | With every code change |
| Run records | After every measured eval run |
| Notes journey | At each phase boundary |
| Notes decisions | When a decision is made or reversed |
| Notes experiments | After each experiment |
| Notes FAQ | When a recurring question appears |
| Main site | At milestones or when headline numbers change |
| README | Per release, or when setup/results change |

### Highest-leverage habit

At the end of each phase, write a 6-line retrospective while context is fresh:

```text
Goal:
What shipped:
Key decision:
Metric before → after:
What failed:
What I would tell my past self:
```

This is what makes the journey page possible later. Without it, history is reconstructed from tickets, which is slower and lossier.

---

## 13. Implementation checklist

### Phase 1 — Main site

- [x] Add `deepDiveUrl`, `deepDiveLabel`, `lastVerified` to `src/content.config.ts`.
- [x] Render the deep-dive callout in `src/pages/projects/[slug].astro`.
- [x] Update both project markdown files with 3 headline metrics, 3 decisions, 1 limitation, and `deepDiveUrl`.
- [x] Rename “Study Notes” to “Engineering Notes” in `src/site.config.ts`.
- [x] Verify `npm run build` (or `pnpm build`).

### Phase 2 — Notes hubs

- [x] Replace `docs/projects/index.md` with the portfolio landing and skills matrix.
- [x] Create `docs/projects/owl-online/index.md` and `docs/projects/hk-housing/index.md` hubs.
- [x] Add `.pages` files for nav.
- [x] Delete the placeholder `project-1.md`, `project-2.md`, `project-3.md`.
- [x] Verify `mkdocs build`.

### Phase 3 — Deep dives

- [ ] OWL: architecture, evaluation, decisions, experiments, agent-workflow.
- [ ] HK: architecture, data-quality, decisions, experiments.
- [ ] Add reciprocal links to the main site and repo docs.

### Phase 4 — Journey, FAQ, evidence

- [x] OWL `journey.md` with capability phases.
- [x] HK `journey.md` with `D0`–`D5` and `X`, no dates, dormant gap.
- [ ] Decision register per project.
- [ ] Experiment register per project.
- [ ] Design FAQ / reviewer guide per project.
- [ ] Evidence index per project.
- [ ] Skills matrix.
- [x] Resume bullet bank published on the notes site with evidence links.

### Phase 5 — READMEs

- [ ] Add a documentation map near the top of each README.
- [ ] Keep 3 headline results, quickstart, simplified architecture, limitations.
- [ ] Link to the main-site case study and notes deep dive.
- [ ] Do not copy full evaluation tables.

### Phase 6 — Release verification

HK Housing is functionally complete and deployed; O.W.L. remains pre-publication.

- [x] HK: re-check metrics against the schema-9 snapshot and repo docs.
- [x] HK: confirm the public URL and snapshot host resolve and serve the current build.
- [x] HK: replace project-level `pre-publication` with `functionally complete` where true.
- [ ] HK: complete feature-level user testing and record the findings.
- [ ] OWL: re-check every metric against the current repo and eval output.
- [ ] OWL: replace `pre-publication` / `in final polish` with `shipped` only where true.
- [ ] Re-run `mkdocs build` and `npm run build`.
- [ ] Check every reciprocal link resolves.
- [ ] Confirm no private interview prep or unverified claim is published.
- [ ] Update every `lastVerified` date after each verification pass.

### Definition of done

- Main site: 2 case studies, each readable in 2–3 minutes, with metrics and deep-dive links.
- Notes site: project hubs + deep dives + journey + decisions + experiments + FAQ + evidence.
- READMEs: front door with docs map, quickstart, 3 results, limitations.
- All links reciprocal and working.
- No unverified numbers.
- Project-level status is honest: HK `functionally complete`; OWL `pre-publication`.
- `mkdocs build` passes.
- `npm run build` passes.
- No private interview prep published.

---

## 14. Resolved questions (2026-11-29)

All seven were confirmed by the owner. Future agents should treat these as decisions, not open questions.

1. **HK journey ladder** — simplify to `D0`–`D5` plus `X`, with the dormant gap between `D1` and `D2`.
2. **OWL journey labels** — use `V1`, `V2`, `V2.5`, `V3`, `V3.1`.
3. **Journey visibility** — public on the notes site.
4. **Main-site metrics** — rounded values; exact values live in the notes and evidence.
5. **Notes nav** — keep “Projects”; do not rename to “Case Studies”.
6. **Placeholder pages** — delete `project-1.md`–`project-3.md` once the real hubs exist.
7. **Resume bullet bank** — publish fully on the notes site with evidence links. Private interview rehearsal remains unpublished.

---

## 15. References

### Main site

- `~/Documents/Github/portfolio-website-astro/src/content/project/owl-online.md`
- `~/Documents/Github/portfolio-website-astro/src/content/project/hk-housing.md`
- `~/Documents/Github/portfolio-website-astro/src/content.config.ts`
- `~/Documents/Github/portfolio-website-astro/src/pages/projects/[slug].astro`
- `~/Documents/Github/portfolio-website-astro/src/site.config.ts`

### Notes site

- `~/Documents/Github/cert_study_notes/mkdocs.yml`
- `~/Documents/Github/cert_study_notes/docs/projects/`
- `~/Documents/Github/cert_study_notes/docs/notes/`
- `~/Documents/Github/cert_study_notes/planning/ai-engineer-domains.md`

### OWL Online

- `~/Documents/Github/owl-online/README.md`
- `~/Documents/Github/owl-online/AGENTS.md`
- `~/Documents/Github/owl-online/docs/architecture.md`
- `~/Documents/Github/owl-online/docs/workplan.md`
- `~/Documents/Github/owl-online/docs/runs/`
- `~/Documents/Github/owl-online/docs/routing-contracts.md`
- `~/Documents/Github/owl-online/eval/README.md`

### HK Housing Datahub

- `~/Documents/Github/HK_Housing/PROJECT_REVIEW.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/README.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/architecture.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/decisions.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/quality.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/serving.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/roadmap.md`
- `~/Documents/Github/HK_Housing/HK_Housing_Datahub/docs/nl-search-development.md`
