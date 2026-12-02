# Projects

Two flagship builds, documented at three depths: a short case study on the main site, a project
hub here, and the canonical engineering record in each repository.

!!! info "Project status"
    **HK Housing Datahub is functionally complete and deployed.** The remaining work is user
    testing of the feature set. **O.W.L. Online is still in final polish.** Last verified:
    **2026-12-02** for HK Housing; **2026-11-29** for O.W.L. Online.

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
    eight marts, and a versioned schema-9 serving snapshot.

    **Status:** functionally complete · **Evidence:** 98.5% sale-type coverage, 84,798
    recent-sale flats, ~8.7 MB snapshot

    [:octicons-arrow-right-24: Project hub](hk-housing/index.md)

</div>

## What the pair demonstrates

| Competency | O.W.L. Online | HK Housing Datahub |
|---|---|---|
| Data ingestion at scale | corpus ingest, chunking, index builds | 1.12M transactions, 53k rentals, 9,750 estates |
| Schema and data modelling | subject packs, exam bank schema, evidence snapshots | 30+ table star schema, 8 marts, RVD aggregate layer |
| Pipeline reliability | eval gate, run records, pinned config | idempotent upserts, migrations, run metadata, tests, CI |
| Retrieval engineering | hybrid dense + BM25 + RRF + rerank | Chroma embeddings for wiki text |
| Agentic orchestration | LangGraph router, policy/closed-fact/teaching gates | deterministic browser-side NL search, no model call |
| Evaluation | gold set, judge calibration, abstention, negative results | quality gates, coverage audits, offline test suite |
| Guardrails and security | typed citations, injection hardening, least-privilege contracts | read-only quality checks, upload gating, manifest verification |
| Cost and latency | token budgets, exact cache, graceful degradation | static snapshot, gzip, lazy loading |
| Product delivery | FastAPI/SSE + React/Vite on Cloudflare | live static React dashboard on Cloudflare |
| AI-assisted engineering | `AGENTS.md`, reviewer subagent, MCP, per-ticket disclosure | agent workplans, review workflow |

## Three depths

| Surface | Where | Focus |
|---|---|---|
| Short case study | Main site | Positioning, three results, decisions, and the honest limitation |
| Project hub and journey | This site | How it evolved, what was rejected, and what is still open |
| Canonical record | Repo `docs/` and run records | Exact behaviour, metrics, and evidence |

Each project hub links to its main-site case study, its repository, and the canonical
engineering documents. The notes site is the curated narrative; the repository remains the
source of truth for exact metrics and current behaviour.

To see how I transfer these project decisions to unfamiliar problems, read
[Interview preparation](../notes/interview-preparation.md).
