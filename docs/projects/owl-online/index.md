# O.W.L. Online

!!! warning "Pre-publication"
    O.W.L. Online is in final polish. The site and API exist, but the launch claims and
    evaluation numbers are still being verified. Last verified: **2026-11-29**.

**One-line:** a grounded, agentic RAG study assistant that answers from source books, cites its
evidence, and abstains when the corpus does not support an answer.

## Five-line recap

- **Problem:** study assistants answer from general model memory, so claims are hard to verify.
- **Build:** chat, practice, feedback, lesson mode, and a served exam bank over one retrieval
  core, with typed citations and explicit gates.
- **Stack:** FastAPI + SSE, LangGraph router, hybrid dense + BM25 + RRF retrieval with rerank,
  provider adapters, React + Vite on Cloudflare Pages.
- **Evidence:** Hit@5 ~0.76, 13/15 judge-correct, 10/10 abstention, lesson citation recall
  ~0.96.
- **Status:** in final polish; multi-book path and some persona work remain flag-off.

## What this project demonstrates

- **Agentic RAG with boundaries.** Policy, closed-fact, and teaching gates run before retrieval;
  answers carry typed citations; a router miss abstains instead of guessing.
- **Evaluation discipline.** Retrieval, generation, grounding, and abstention are scored
  separately, against a pinned baseline and pre-registered bars.
- **Honest negative results.** A multi-book answer path reached 0.88 coverage but missed the
  faithfulness and token bars, so it stayed behind a flag.

## Reading path

| Time | Start here | What you get |
|---|---|---|
| 5 min | This page | The shape, the evidence, and the limits |
| 10 min | [Journey](journey.md) | V1 → V3.1, including the rejected paths |
| 15 min | [Repo architecture](https://github.com/monitus2022/owl-online/blob/main/docs/architecture.md) | Request path, retrieval, gates, contracts |
| 15 min | [Repo workplan](https://github.com/monitus2022/owl-online/blob/main/docs/workplan.md) | Phase status and ticket map |
| 10 min | [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs) | The evidence behind each number |

The Design FAQ, decision register, and evidence index are being written next. Until they land,
the repository documents above are the canonical record.

## Architecture at a glance

```mermaid
flowchart TD
  Q[Question] --> G[Policy / closed-fact /<br/>teaching gates]
  G --> R[Hybrid retrieval<br/>dense + BM25 + RRF]
  R --> X[Rerank]
  X --> A[Grounded answer]
  A --> C[Typed citations<br/>+ authority check]
  C --> O[SSE response]
```

Lesson mode and the exam bank sit on a separate knowledge layer:

```mermaid
flowchart TD
  P[Subject packs] --> L[Lesson mode]
  P --> E[Exam bank]
```

The chat surface is variable-cost and online. The exam bank is generated offline, validated,
versioned, and served from a database. They share the retrieval core and the subject knowledge
layer, but they have different authority: chat is formative, exam answers are authoritative.

## Decisions worth discussing

1. **Gate before retrieval.** A router miss abstains; it does not fall through into lesson mode.
2. **Type the citations.** `lesson:`, `lore:`, `policy:`, and `persona:` citations are checked
   against the claim type, not just resolved to a chunk.
3. **Keep the failed path off.** The multi-book answer path stays behind `OWL_MULTI_BOOK` after
   missing its pre-registered faithfulness and token bars.

## Limits

- The source corpus is copyrighted and is not committed, so the full evaluation is not
  reproducible from the public repo alone.
- The deployment region restricts which model providers are callable.
- Lesson faithfulness improved from 2/30 to 11/30 after #310, but it is still below the bar.
- Some persona and multi-book features remain flag-off.

## Links

- [Main-site case study](https://monitus.org/projects/owl-online/)
- [Repository](https://github.com/monitus2022/owl-online)
- [API docs](https://api.monitus.org/docs)
- [Architecture](https://github.com/monitus2022/owl-online/blob/main/docs/architecture.md)
- [Evaluation README](https://github.com/monitus2022/owl-online/blob/main/eval/README.md)
- [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs)
