# Resume bullet bank

!!! info "Project status"
    **HK Housing Datahub is functionally complete and deployed; O.W.L. Online is still in final
    polish.** Re-check every number before using a bullet in an application. Last verified:
    **2026-12-02**.

Formula: **action + system + scale + metric + evidence link**.

## O.W.L. Online

- Built a grounded RAG service (FastAPI/SSE, LangGraph router, hybrid dense + BM25 retrieval
  with reranking); measured Hit@5 ~0.76 on a 61-item gold set, 13/15 judge-correct, and 10/10
  abstention on unanswerable questions.
  [Evaluation](https://github.com/monitus2022/owl-online/blob/main/eval/README.md)
- Designed an evaluation harness that separates retrieval, generation, grounding, and abstention
  failures; gated CI on regression and committed roughly 66 run records.
  [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs)
- Killed a multi-book answer path after a pre-registered holdout missed faithfulness (0.79 vs
  0.88) and the token budget (4.7k vs 3k), keeping the feature flag off.
  [Workplan](https://github.com/monitus2022/owl-online/blob/main/docs/workplan.md)
- Calibrated an LLM judge across five exam banks; median-of-three gating reached adjacent
  agreement 0.9167–1.0000 and MAE 0.042–0.375.
  [Workplan](https://github.com/monitus2022/owl-online/blob/main/docs/workplan.md)

## HK Housing Datahub

- Built a batch data platform ingesting ~1.1M sale transactions, ~53k rentals, 9,750 estates,
  and 30,501 buildings into a 30+ table SQLite star schema with idempotent upserts, quality
  gates, and eight analytics marts.
  [Architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md)
- Published a schema-9 serving snapshot (~8.7 MB across 13 uploads: 12 build files plus the
  short-cache pointer) on R2 with a manifest contract and a generated data catalogue, served by
  a deployed static React dashboard with gzip and lazy loading.
  [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md)
- Added a unit-grain mart and Units view over 84,798 recent-sale flats, with a comparable-based
  reference price, sample count, and basis kept separate from the last sale.
  [Data dictionary](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-dictionary.md)
- Integrated official RVD benchmarks as a separate region × saleable-area-class aggregate layer,
  keeping them distinct from estate-level HKP transactions and stating the granularity mismatch
  in the UI.
  [Data dictionary](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-dictionary.md)
- Replaced non-idempotent bulk inserts with `ON CONFLICT` upserts; reruns became safe and memory
  bounded.
  [ADR-002](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md)
- Documented 16,410 unrecoverable sale-type rows after a measured retry rather than guessing,
  preserving 98.5% coverage with an explicit caveat.
  [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md)
- Shipped a deterministic browser-side natural-language search over 9,750 estates and 84,798
  flats; probed it on 18 realistic utterances, found and fixed a rent-budget false filter, and
  disclosed every ignored term instead of silently approximating.
  [NL search record](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/nl-search-development.md)

## How to use

- Pick two bullets per project for a resume; keep the rest for interviews.
- Do not use a bullet whose evidence link you have not opened.
- If a metric changes, update this page and the main-site case study together.
- Keep private interview rehearsal separate; this page is portfolio material, not rehearsal.
