# O.W.L. Online

!!! info "Live"
    O.W.L. Online is live at [owl.monitus.org](https://owl.monitus.org/). The API, all five
    subject packs, and all five exam banks were verified in production on **2026-12-03**.
    Open work is listed at the end: auth, RAG hardening, and monitoring.

**One-line:** a grounded, agentic RAG study assistant that answers from source books, cites its
evidence, and abstains when the corpus does not support an answer.

## Five-line recap

- **Problem:** study assistants answer from general model memory, so claims are hard to verify.
- **Build:** chat, practice, feedback, lesson mode, and a served exam bank over one retrieval
  core, with typed citations and explicit gates.
- **Stack:** FastAPI + SSE, LangGraph router, hybrid dense + BM25 + RRF retrieval with rerank,
  provider adapters, React + Vite on Cloudflare Pages.
- **Evidence:** Hit@5 0.76 on the 51 answerable items of the 61-item gold set, 13/15
  judge-correct, 10/10 abstention, lesson citation recall 0.9615.
- **Status:** live; five packs and five exam banks served. Auth, the residual lesson-faithfulness
  work, and per-API monitoring are still open.

## What shipped

| Surface | State |
|---|---|
| Chat answer, practice, feedback | live |
| Lesson mode and professor persona | live for all five subjects |
| Subject packs | five packs at 1.0.0 |
| Exam bank | DADA 1.1.0; Charms, Potions, Transfiguration and Herbology 1.0.0 |
| Hybrid grading | deterministic MCQ plus a pinned LLM rubric judge |
| Frontend and API | Cloudflare Pages and an EC2 deployment with Bedrock embeddings and reranking |
| Continuity | opt-in short-term memory behind `thread_id`; session-scoped attempt history |

Each bank holds 25 multiple-choice and 25 short-answer items. A served paper samples 6 MCQ and 4
short answers for 50 marks: the server keeps the key, MCQ answers are scored by code, short
answers are judged against the stored rubric and evidence, and the final total and band are
deterministic.

## What this project demonstrates

- **Agentic RAG with boundaries.** Policy, closed-fact, and teaching gates run before retrieval;
  answers carry typed `lesson:`, `lore:`, `policy:`, and `persona:` citations, and a router miss
  abstains instead of guessing.
- **Evaluation discipline.** Retrieval, generation, grounding, abstention, lesson faithfulness,
  and exam judging are scored separately against pinned baselines and pre-registered bars. The
  repository holds 66 committed run records.
- **Honest negative results.** A multi-book answer path reached 0.88 coverage but missed the
  faithfulness and token bars, so it stayed behind a flag.
- **Authoritative exam serving.** Chat is formative and variable-cost; exam content is generated
  offline, validated, versioned, and served from a database. The two surfaces share retrieval
  and packs but not authority.

## What I measured

| Signal | Result |
|---|---:|
| Retrieval Hit@5 | 0.76 |
| Judge-correct answers | 13/15 |
| Abstention on unanswerable questions | 10/10 |
| Lesson faithfulness | 11/30 |
| Lesson citation recall | 0.9615 |
| Exam judge adjacent agreement | 0.9167–1.0000 |
| Exam judge mean absolute error | 0.0417–0.375 |

The lesson number is the honest one: faithfulness moved from 2/30 to 4/30 after #251 and to
11/30 after #310, but it is still below the bar. The next work is claim-level citation binding
(#251) and referral (#253), not another retrieval tweak.

## Read next

| Page | Focus |
|---|---|
| [Journey](journey.md) | V1 to production hardening, including the rejected paths |
| [Repo architecture](https://github.com/monitus2022/owl-online/blob/main/docs/architecture.md) | Request path, retrieval, gates, contracts |
| [Repo workplan](https://github.com/monitus2022/owl-online/blob/main/docs/workplan.md) | Phase status and ticket map |
| [Routing contracts](https://github.com/monitus2022/owl-online/blob/main/docs/routing-contracts.md) | Gate, citation and authority contracts |
| [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs) | The evidence behind each number |

The repository documents are the canonical record. To generalise these decisions beyond this
project, see [Interview preparation](../../notes/interview-preparation.md).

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
versioned, and served from a database. The chat and exam surfaces share the retrieval core and
the subject knowledge layer, but they have different authority: chat is formative, exam answers
are authoritative.

## Decisions worth discussing

1. **Gate before retrieval.** A router miss abstains; it does not fall through into lesson mode.
2. **Type the citations.** `lesson:`, `lore:`, `policy:`, and `persona:` citations are checked
   against the claim type, not just resolved to a chunk.
3. **Separate formative chat from authoritative exams.** A chat answer is ephemeral and
   variable-cost; an exam paper is generated offline, validated, versioned, and served from a
   database. The final total and band stay deterministic even when a judge scores short answers.
4. **Keep the failed path off.** The multi-book answer path stays behind `OWL_MULTI_BOOK` after
   missing its pre-registered faithfulness and token bars.

## Limits

- The source corpus is copyrighted and is not committed, so the full evaluation is not
  reproducible from the public repo alone.
- The deployment region restricts which model providers are callable.
- Lesson faithfulness is 11/30, below the bar; multi-turn citation and comparison are weaker
  than the single-turn slices.
- Auth is not built, so exam history is session-scoped and per-user limits are not available
  (#35).
- The multi-book path remains flag-off (#105); some persona follow-ups are still open (#97).

## Open work

- Auth and per-user history (#35).
- Claim-level citation binding and the lesson residual (#251), plus multi-part retrieval and
  cross-subject referral (#252, #253, #259).
- The stream-stall bounding shipped; the edge/origin investigation and per-API monitoring remain
  (#323, #325).
- A curated Study surface from the published packs (#335).

## Links

- [Live demo](https://owl.monitus.org/)
- [Main-site case study](https://monitus.org/projects/owl-online/)
- [Repository](https://github.com/monitus2022/owl-online)
- [API docs](https://api.monitus.org/docs)
- [Architecture](https://github.com/monitus2022/owl-online/blob/main/docs/architecture.md)
- [Evaluation README](https://github.com/monitus2022/owl-online/blob/main/eval/README.md)
- [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs)
