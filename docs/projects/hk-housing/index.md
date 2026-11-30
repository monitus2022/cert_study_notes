# HK Housing Datahub

!!! warning "Pre-publication"
    HK Housing Datahub is in final polish. The dashboard and snapshot exist, but the launch
    claims and data-quality numbers are still being verified. Last verified: **2026-11-29**.

**One-line:** a batch data platform that turns public Hong Kong housing data into a documented
star schema, seven analytics marts, and a versioned snapshot for a static dashboard.

## Five-line recap

- **Problem:** housing data is scattered across public sources with different grains and
  inconsistent coverage.
- **Build:** ingestion, normalisation, quality gates, analytics marts, a versioned serving
  snapshot, and a static React dashboard.
- **Stack:** Python, SQLite, SQLAlchemy, optional Chroma embeddings, React + Vite on Cloudflare,
  R2 for the snapshot.
- **Evidence:** 1.1M sale transactions, 53k rentals, 9,750 estates, 98.5% sale-type coverage,
  ~5.2 MB serving snapshot.
- **Status:** in final polish; refresh is manual, there is no live API, and the ML model is
  deferred.

## What this project demonstrates

- **Data modelling from messy sources.** Public records become a 30+ table star schema with
  documented grains and a separate RVD aggregate layer.
- **Reproducibility.** Idempotent upserts, additive migrations, run metadata, and read-only
  quality gates make a rerun safe and auditable.
- **Product delivery without a backend.** A manifest plus a gzipped snapshot on R2 serves a
  static dashboard, and every view can name the snapshot it came from.

## Reading path

| Time | Start here | What you get |
|---|---|---|
| 5 min | This page | The shape, the evidence, and the limits |
| 10 min | [Journey](journey.md) | D0 → D5, the dormant gap, and what was refused |
| 15 min | [Repo architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md) | Pipeline, schema, marts, and serving contract |
| 15 min | [Decisions](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md) | ADR-001 to ADR-006 |
| 10 min | [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md) | Coverage, nulls, and orphan repair |
| 10 min | [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md) | Snapshot contract and dashboard |

The Design FAQ, experiment register, and evidence index are being written next. Until they
land, the repository documents above are the canonical record.

## Architecture at a glance

```mermaid
flowchart TD
  subgraph Build["Batch build"]
    S[HKP / Wikipedia / RVD] --> I[Ingest + normalise]
    I --> D[(SQLite star schema)]
    D --> Q[Quality gates]
    Q --> M[Seven analytics marts]
  end
  subgraph Serve["Serving"]
    M --> P[Versioned snapshot<br/>+ manifest]
    P --> R2[(R2)]
    R2 --> W[Static React dashboard]
  end
```

The reference database is roughly 518 MB. The serving snapshot is roughly 5.2 MB because it
contains only the marts and fields the dashboard needs. RVD data is a separate region ×
saleable-area-class aggregate; it is never mixed into estate-level figures.

## Decisions worth discussing

1. **SQLite for a single-writer platform.** The constraint is honest: one writer, batch loads,
   no concurrent write traffic.
2. **Idempotent upserts instead of staging tables.** A rerun is safe by construction, and the
   pipeline does not need a separate cleanup step.
3. **A static snapshot instead of a live API.** No backend to keep awake, a cheap cacheable
   artefact, and a manifest that names the exact data version.

## Limits

- Data is scraped from public sources and is not official or authoritative.
- Refresh is manual; there is no live API.
- `net_area` is missing or non-positive for roughly 24% of units; `bedroom` is missing for
  roughly 47%.
- Coordinates are missing for 633 estates; `first_op_date` is missing for 887 estates.
- 16,410 older sale-type rows remain `NULL`; a measured retry recovered one row, so the rest is
  documented as unrecoverable.
- The hedonic pricing model, text-to-SQL, and a live API are deliberately not built.

## Links

- [Main-site case study](https://monitus.org/projects/hk-housing/)
- [Repository](https://github.com/monitus2022/HK_Housing_Datahub)
- [Architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md)
- [Baseline stats](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/baseline-stats.md)
- [Decisions](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md)
- [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md)
- [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md)
- [Roadmap](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/roadmap.md)
