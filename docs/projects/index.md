# Projects

Two flagship builds, documented at three depths: a two-minute case study on the main site, a
project hub here, and the canonical engineering record in each repository.

!!! warning "Pre-publication"
    Both projects are in final polish. The sites and APIs exist, but launch claims and metrics
    are still being verified. Last verified: **2026-11-29**.

<div class="grid cards" markdown>

-   :material-robot-outline:{ .lg .middle } __O.W.L. Online__

    ---

    A grounded, agentic RAG study assistant. Chat, practice, feedback, lesson mode, and a
    served exam bank over one retrieval core.

    **Status:** in final polish · **Evidence:** Hit@5 ~0.76, 13/15 judge-correct, 10/10 abstention

    [:octicons-arrow-right-24: Project hub](owl-online/index.md)

-   :material-database-outline:{ .lg .middle } __HK Housing Datahub__

    ---

    A batch data platform for Hong Kong housing data. 1.1M sale transactions, 9,750 estates,
    seven marts, and a versioned serving snapshot.

    **Status:** in final polish · **Evidence:** 98.5% sale-type coverage, ~5.2 MB snapshot

    [:octicons-arrow-right-24: Project hub](hk-housing/index.md)

</div>

## What the pair demonstrates

| Competency | O.W.L. Online | HK Housing Datahub |
|---|---|---|
| Data ingestion at scale | corpus ingest, chunking, index builds | 1.12M transactions, 53k rentals, 9.7k estates |
| Schema and data modelling | subject packs, exam bank schema, evidence snapshots | 30+ table star schema, 7 marts |
| Pipeline reliability | eval gate, run records, pinned config | idempotent upserts, migrations, run metadata |
| Retrieval engineering | hybrid dense + BM25 + RRF + rerank | Chroma embeddings for wiki text |
| Agentic orchestration | LangGraph router, policy/closed-fact/teaching gates | deterministic lexicon-first NL search (branch pending merge) |
| Evaluation | gold set, judge calibration, abstention, negative results | quality gates, coverage audits, test suite |
| Guardrails and security | typed citations, injection hardening, least-privilege contracts | read-only quality checks, upload gating |
| Cost and latency | token budgets, exact cache, graceful degradation | static snapshot, gzip, lazy loading |
| Product delivery | FastAPI/SSE + React/Vite on Cloudflare | static React dashboard on Cloudflare |
| AI-assisted engineering | `AGENTS.md`, reviewer subagent, MCP, per-ticket disclosure | agent workplans, review workflow |

## Three depths

| Depth | Where | What it answers |
|---|---|---|
| 2–3 minutes | Main site case study | What is it, what did it achieve, why should I care? |
| 10–20 minutes | Project hub and journey | How did it evolve, what was rejected, what is still open? |
| 30+ minutes | Repo `docs/` and run records | Exactly how does it work, and what is the evidence? |

Each project hub links to its main-site case study, its repository, and the canonical
engineering documents. The notes site is the curated narrative; the repository remains the
source of truth for exact metrics and current behaviour.
