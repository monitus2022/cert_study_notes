# HK Housing Datahub

!!! success "Functionally complete"
    HK Housing Datahub is functionally complete and deployed. The dashboard, schema-9 snapshot,
    eight analytics marts, and offline test suite are in place. The remaining work is user
    testing of the feature set, not core build. Last verified: **2026-12-02**.

**One-line:** a batch data platform that turns public Hong Kong housing data into a documented
star schema, eight analytics marts, a generated data catalogue, and a versioned snapshot for a
live static dashboard.

## Five-line recap

- **Problem:** housing data is scattered across public sources with different grains and
  inconsistent coverage.
- **Build:** ingestion, normalisation, quality gates, eight analytics marts, a generated
  catalogue, a versioned serving snapshot, and a static React dashboard.
- **Stack:** Python, SQLite, SQLAlchemy, optional Chroma embeddings, React + Vite on Cloudflare,
  R2 for the snapshot.
- **Evidence:** 1.12M sale transactions, 53k rentals, 9,750 estates, 30,501 buildings, 98.5%
  sale-type coverage, schema 9, 84,798 recent-sale flats, and an ~8.7 MB serving snapshot.
- **Status:** functionally complete and deployed; feature-level user testing remains. Refresh is
  manual, there is no live API, and the ML model is deferred.

## What this project demonstrates

- **Data modelling from messy sources.** Public records become a 30+ table star schema with
  documented grains, eight analytics marts, and a separate RVD aggregate layer.
- **Reproducibility and auditability.** Idempotent upserts, additive migrations, run metadata,
  read-only quality gates, fixture-based tests, and CI make a rerun safe and auditable.
- **Product delivery without a backend.** A manifest, a generated catalogue, and a gzipped
  snapshot on R2 serve a static dashboard, and every view can name the snapshot it came from.
- **Search and unit-grain delivery.** A deterministic browser-side parser turns one sentence
  into disclosed filters, and the Units view searches 84,798 flats with a comparable-based
  reference price rather than sale events.

## Read next

| Page | Focus |
|---|---|
| [Live demo](https://hk-housing.monitus.org/) | Deployed dashboard reading the schema-9 snapshot |
| [Journey](journey.md) | D0 → D5, the dormant gap, and what was refused |
| [Repo architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md) | Pipeline, schema, marts, and serving contract |
| [Data dictionary](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-dictionary.md) | Table grains, keys, and caveats |
| [Decisions](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md) | ADR-001 to ADR-006 |
| [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md) | Coverage, nulls, and orphan repair |
| [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md) | Snapshot contract and dashboard |
| [Deployment](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/deployment.md) | Frontend, snapshot host, CORS, and release status |
| [Data catalogue](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-catalog.md) | Dataset cards, lineage, freshness, and licences |

The Design FAQ, experiment register, and evidence index are being written next. Until they
land, the repository documents above are the canonical record. To generalise these decisions
beyond this project, see [Interview preparation](../../notes/interview-preparation.md).

## Architecture at a glance

```mermaid
flowchart TD
  subgraph Build["Batch build"]
    S[HKP / Wikipedia / RVD] --> I[Ingest + normalise]
    I --> D[(SQLite star schema)]
    D --> Q[Quality gates]
    Q --> M[Eight analytics marts]
  end
  subgraph Serve["Serving"]
    M --> P[Versioned snapshot<br/>+ manifest + catalogue]
    P --> R2[(R2)]
    R2 --> W[Static React dashboard]
  end
```

The reference database is roughly 518 MB. The serving snapshot is roughly 8.7 MB across 13
uploads — 12 build files plus the short-cache pointer — because it contains only the marts and
fields the dashboard needs. RVD data is a separate
region × saleable-area-class aggregate; it is never mixed into estate-level figures. The current
snapshot is schema 9 and carries sale-type labels, price bands, segment summaries, RVD
benchmarks, the catalogue, and the unit-grain reference-price export.

## Decisions worth discussing

1. **SQLite for a single-writer platform.** The constraint is honest: one writer, batch loads,
   no concurrent write traffic. Postgres is the documented alternative if concurrent writers or
   a live API appear.
2. **Idempotent upserts instead of staging tables.** A rerun is safe by construction, and the
   pipeline does not need a separate cleanup step.
3. **A static snapshot instead of a live API.** No backend to keep awake, a cheap cacheable
   artefact, a manifest that names the exact data version, and a catalogue that traces each
   dataset to its grain and caveats.
4. **Flats, not listings.** The Units view is a separate grain: 84,798 flats with a sale in the
   last 24 months, not sale events. Where the flat has a usable area and a similar-sale sample,
   the row carries a comparable-based reference price, the sample count, and the basis, with the
   last sale shown separately. No unit identity or availability is published.

## Limits

- Data is scraped from public sources and is not official or authoritative.
- Feature-level user testing is still pending. The build, data checks, and deployment are
  complete; the interaction design has not yet been exercised by representative users.
- Refresh is manual; there is no live API.
- The unit reference price is a comparable-based estimate, not a valuation. It is shown only
  where the flat has a usable area and a similar-sale sample, with the sample count and basis.
- `net_area` is missing or non-positive for roughly 24% of units; `bedroom` is missing for
  roughly 47%.
- Coordinates are missing for 633 estates; `first_op_date` is missing for 887 estates.
- `estate_mtr_lines` keeps only the first MTR line returned per estate, so later lines may be
  missing.
- 16,410 older sale-type rows remain `NULL`; a measured retry recovered one row, so the rest is
  documented as unrecoverable.
- The refreshed reference database passes the critical quality gate with 0 critical findings;
  three warnings remain: non-positive areas, estate coverage, and transaction estates without
  market data.
- RVD benchmarks are official region × saleable-area-class aggregates, not estate-level
  valuations.
- The hedonic pricing model, text-to-SQL, and a live API are deliberately not built.

## Links

- [Live demo](https://hk-housing.monitus.org/)
- [Main-site case study](https://monitus.org/projects/hk-housing/)
- [Repository](https://github.com/monitus2022/HK_Housing_Datahub)
- [Deployment](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/deployment.md)
- [Architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md)
- [Data dictionary](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-dictionary.md)
- [Data catalogue](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-catalog.md)
- [Baseline stats](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/baseline-stats.md)
- [Decisions](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md)
- [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md)
- [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md)
- [Roadmap](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/roadmap.md)
