# HK Housing Datahub — Journey

This is a capability history, not a calendar. The project had a long dormant gap, so the order
below is dependency order: each stage answers a question the previous stage could not.

!!! success "Functionally complete"
    The project is functionally complete and deployed. The remaining work is user testing of the
    feature set, not core build. Last verified: **2026-12-02**. No dates are used.

## One-line spine

> D0 proved the source; D1 made one schema; D2 made reruns safe and the data trustworthy; D3
> made it analyzable and public; D4 broadened the data and shipped the search and unit-grain
> layer; D5 is the remaining operational work. X is what I deliberately did not build.

## Stage ladder

| Stage | Name | Question it answers | What shipped | Evidence |
|---|---|---|---|---|
| **D0** | Source proof | Can we get the data at all? | HKP crawlers, raw payload capture, JSON-to-table mapping, wiki fetch, first embedding prototype | issues #3–#10, `HK_Housing_Crawler`, `docs/api_responses/` |
| **D1** | One schema | Can the data live in one model? | Consolidated Datahub repo, SQLAlchemy star schema, partitioning, retries, SQLite, Docker, Chroma | `docs/db.dbml`, README |
| **D2** | Trustworthy reruns | Can we rerun without corrupting data, and trust the tables? | Idempotent upserts, additive migrations, `pipeline_runs` metadata, lazy credentials, read-only quality gates, coverage audits, orphan repair, baseline stats, tests, CI | ADR-002, #15, #16, #21, `docs/quality.md` |
| **D3** | Public analytics | Can someone answer market questions without a backend? | Seven marts, indexes, documented grains, versioned snapshot, manifest contract, gzip, R2, static React dashboard | #18, #20, #33, #40, ADR-003/004/005, `docs/data-dictionary.md` |
| **D4** | Breadth and search | Is the data complete enough, and can someone ask in natural language? | Rentals, RVD benchmarks, sale-type backfill, wiki links, price bands, segment summaries; deterministic browser-side NL search and the unit-grain Units view | #62, #71, #98, #103, #119, #145–#184, `docs/roadmap.md` |
| **D5** | Operational maturity | Can it run itself? | Live static deployment; incremental crawls, scheduler, monitoring, stale-data alerts, and optional Parquet exports remain roadmap | `docs/deployment.md`, `docs/roadmap.md` |
| **X** | Deliberately not built | What did you refuse? | Hedonic ML model, text-to-SQL, live API, Kafka/Spark/Airflow | `docs/decisions.md`, `docs/roadmap.md` |

## The dormant gap

After the prototype, the project was left as-is. The rebuild started from the existing crawler
and schema rather than from scratch. The gap explains why the early code and the later code
follow different conventions: D0–D1 were exploratory; D2 onward were rebuilt under a phase plan
with tests, quality gates, and a serving contract.

The gap is part of the story, not an omission. It is why the journey is expressed as capability
stages instead of a timeline.

## D0 — Source proof

**Goal:** prove the public sources could be captured and joined at all.

**What shipped:** HKP crawlers, raw payload capture, JSON-to-table mapping, wiki fetch, and a
first embedding prototype.

**Key decision:** keep the raw payloads. When a field later looked wrong, the original response
was still available to inspect.

**What failed:** the prototype had no stable schema. Each source spoke its own grain, and joins
were ad hoc.

**What I would tell my past self:** capture the raw payload first. It is the only cheap way to
answer "was this always wrong?" later.

## D1 — One schema

**Goal:** make the sources live in one relational model.

**What shipped:** a consolidated Datahub repository, a SQLAlchemy star schema, partitioning,
retries, SQLite, Docker, and Chroma for wiki text.

**Key decision:** use a star schema with explicit grains instead of a wide table per source.

**What failed:** the first load path was not idempotent. A rerun could duplicate or corrupt rows,
which made every later measurement suspect.

**What I would tell my past self:** the schema is the easy part. The load contract is the hard
part.

## D2 — Trustworthy reruns

**Goal:** make a rerun safe, and make the tables trustworthy enough to publish.

**What shipped:** idempotent `ON CONFLICT` upserts, additive migrations, `pipeline_runs`
metadata, lazy credentials, read-only quality gates, coverage audits, orphan repair, baseline
statistics, fixture-based tests, and CI. The refreshed reference database now reports `warn`
with 0 critical findings and three known warnings: non-positive areas, estate coverage, and
transaction estates without market data.

**Key decision:** replace bulk inserts with upserts rather than adding a staging-and-swap layer.
The single-writer constraint made the simpler contract viable.

**What failed:** some older sale-type rows could not be recovered. A measured retry of 4,818
affected buildings recovered one row. The remaining 16,410 rows are documented as unrecoverable
instead of guessed.

**What I would tell my past self:** measure the retry before declaring the data lost. Then write
down the boundary.

## D3 — Public analytics

**Goal:** let someone answer market questions without a backend.

**What shipped:** seven analytics marts with documented grains, a generated data catalogue,
indexes, a versioned serving snapshot, a manifest contract, gzip, R2 hosting, and a static React
dashboard. (An eighth, unit-grain mart followed in D4.)

**Key decision:** materialise the marts and publish a snapshot instead of running live dashboard
queries against the reference database.

**What failed:** the first snapshot contract was too implicit. The dashboard could show a number
without being able to name the data version behind it. The manifest fixed that.

**What I would tell my past self:** make the snapshot version visible in the product, not just in
the pipeline logs.

## D4 — Breadth and search

**Goal:** broaden the dataset and let someone ask in natural language.

**What shipped:** rentals, official RVD benchmarks as a separate aggregate layer, sale-type
backfill, wiki links, district price bands, segment summaries, a deterministic browser-side
natural-language parser, and a unit-grain mart with a Units view over 84,798 recent-sale flats.

The search layer is shipped in the static bundle behind a default-on flag: a gazetteer and place
resolver, a normalizer and fuzzy matcher, and a deterministic English/Chinese/mixed lexicon. The
latest pass probed 18 realistic utterances, fixed a rent-budget false filter, and resolved 港島
and 日出康城. Per-ft² price and 呎/平方米 area units are supported in the shipped parser. The
distilled teacher/student model, candidate-span generation, and teacher labels remain deferred;
the lexicon is the production path.

**Key decision:** keep the first search layer deterministic and lexicon-first, with five
explicit outcomes: APPLY, APPLY+IGNORED, APPLY+DEFAULTED, ABSTAIN, and REFUSE. A wrong parse
must look different from a right one. That is easier to audit than a text-to-SQL model, and it
fails in ways a user can understand.

**What failed:** the generated-text baseline looked clean; the practicality probe found the
real bug. A rent budget (`租金2萬以下`) was read as a sale ceiling, producing an empty result
that looked like a real answer. The parser now consumes rent markers and discloses that rent is
not filterable. Remaining gaps include simplified Chinese place names, `一廳`/`左右` noise, and
per-ft² prices.

**What I would tell my past self:** test on typed speech, not generated templates. A false
filter is worse than a miss.

## D5 — Operational maturity

**Goal:** make the platform run itself.

**Status:** partly future. The frontend and schema-9 snapshot are live, but the current refresh
is manual. Incremental crawls, a scheduler, monitoring, stale-data alerts, and optional Parquet
exports are on the roadmap, not all delivered.

**Key decision:** do not pretend manual refresh is automation. The docs say manual until the
scheduler exists.

**What I would tell my past self:** operational maturity is a separate capability from product
delivery. A static snapshot can be useful long before the pipeline is self-running.

## Where it stands

The project is **functionally complete and deployed**, not merely a prototype:

- the dashboard is live at [hk-housing.monitus.org](https://hk-housing.monitus.org/);
- the current snapshot is schema 9, build `20261202unitref24`, with eight marts and 84,798
  recent-sale flats;
- the reference database reports `warn` with 0 critical findings and three known warnings;
- the remaining product work is user testing of the feature set, not core build.

The boundary is explicit: refresh is manual, there is no live API, the hedonic model and
text-to-SQL are deliberately not built, and the data-quality caveats above still apply.

## X — Deliberately not built

- **Hedonic ML model.** Deferred. The data-quality caveats would dominate any price prediction.
- **Text-to-SQL.** Deferred. The deterministic lexicon-first layer is more auditable.
- **Live API.** Rejected for the current product. A versioned static snapshot is cheaper and
  easier to reproduce.
- **Kafka / Spark / Airflow.** Rejected for this scale. They would add operational surface
  without changing the user-visible result.

## Where the evidence lives

- [Architecture](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/architecture.md)
- [Data dictionary](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-dictionary.md)
- [Data catalogue](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/data-catalog.md)
- [Baseline stats](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/baseline-stats.md)
- [Decisions](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/decisions.md)
- [Data quality](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/quality.md)
- [Serving](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/serving.md)
- [Deployment](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/deployment.md)
- [Roadmap](https://github.com/monitus2022/HK_Housing_Datahub/blob/main/docs/roadmap.md)
