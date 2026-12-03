# O.W.L. Online — Journey

This is a capability history, not a release calendar. Each phase marks a change in what the
system could do or prove. The labels match the repository workplan so the narrative and the
tickets stay connected.

!!! info "Live"
    These phases describe work completed to date. O.W.L. Online is live and was verified in
    production on **2026-12-03**.

## The short version

| Phase | Capability | What changed | What stayed open |
|---|---|---|---|
| **V1** | Shippable grounded chat | Answers retrieved from the corpus and cited sources | No pinned evaluation baseline |
| **V2** | Agentic chat foundation | Router, verification, guardrails, cost controls, eval gate | Deploy hardening; intent routing rejected |
| **V2.5** | Subject packs | Five versioned packs and lesson mode behind a flag | Lesson faithfulness still low |
| **V3** | Exam bank and continuity | Five banks, hybrid grading, judge calibration, short-term memory | Auth and continuous lesson mode |
| **V3.1** | RAG hardening | Better multi-turn retrieval and lesson faithfulness | Faithfulness still below bar |
| **Production** | Live service | Five packs and banks verified, session secret, bounded streams, residual classifier, copy pass | Auth, monitoring, RAG residual |

---

## V1 — Shippable

**Goal:** prove that retrieval plus citation is a usable study interface, not a demo.

**What shipped:** a grounded chat path over the source corpus, with answers that cite the
passages they came from, and a public web surface.

**Key decision:** ground the answer in retrieved text instead of letting the model answer from
memory.

**What failed:** the quality claim was ahead of the evidence. There was no pinned baseline, so
"it feels better" was doing too much work.

**What I would tell my past self:** build the evaluation harness before the second feature, not
after the fifth.

---

## V2 — Deepening

**Goal:** turn a single answer path into an agentic chat system with explicit failure handling.

**What shipped:** a LangGraph chat graph with answer, practice, and feedback intents; SSE
streaming; deterministic verification with one bounded retry; guardrails for abstention and
fabrication; per-session and per-IP cost controls; request tracing; and a deterministic CI eval
gate against a pinned baseline.

**Key decision:** separate the router from the answer path, and make a router miss abstain
rather than fall through into lesson mode.

**Metric before → after:** the retrieval baseline settled at Hit@5 ~0.76, with 13/15
judge-correct and 10/10 abstention on unanswerable questions.

**What failed:** LLM-based intent routing was measured and rejected; it was cheaper on paper but
lost reliability, so the flag stayed off. Deploy hardening (#74, #75) remained open.

**What I would tell my past self:** a router that is allowed to guess will eventually guess in
the wrong place. Make the miss explicit.

---

## V2.5 — Subject packs

**Goal:** give the assistant a versioned, validated subject layer instead of treating the whole
corpus as one flat index.

**What shipped:** five O.W.L. subject packs at 1.0.0, each with materials, concepts, topics, and
source references. The DADA pack is the reference implementation; the other four followed the
same schema and validator. Lesson mode landed behind `OWL_LESSON_MODE`, citing `[mat:<id>]` and
resolving each material to its book source.

**Key decision:** make the pack the grounded source of truth for lessons and exam generation,
while the global hybrid index remains the retrieval layer for chat.

**Metric before → after:** lesson citation validity reached 1.0000 and citation recall 0.9231 at
the first measured baseline. Lesson faithfulness was 2/30.

**What failed:** the persona raster art was blocked by provider terms, so the visual layer moved
to inline SVG. Invented non-canon flavour (tier 3) was explicitly ruled out of scope.

**What I would tell my past self:** a versioned pack is not just content. It is the contract that
lets lessons, exams, and citations agree with each other.

---

## V3 — Exam bank and continuity

**Goal:** make the system authoritative where it claims to be authoritative, and continuous where
continuity helps.

**What shipped:** five exam banks at 25 multiple-choice plus 25 short-answer items each, with
DADA at 1.1.0 and the other four at 1.0.0. Objective answers are scored deterministically;
short answers use a pinned judge against a stored rubric and evidence; totals and bands are
deterministic. Short-term memory landed via `thread_id`, with a deterministic follow-up resolver
and bounded context.

**Key decision:** separate formative chat from authoritative exam serving. Chat is ephemeral and
variable-cost; exam content is generated offline, validated, versioned, and served from a
database.

**Metric before → after:** judge calibration reached adjacent agreement 0.9167–1.0000 and MAE
0.0417–0.375 across the banks. DADA uses median-of-three gating.

**What failed:** cross-device exam history needs authentication (#35), and continuous lesson mode
(#43) is still not delivered. Anonymous threads are enough for continuity, but not for a
persistent record.

**What I would tell my past self:** do not let a chat feature borrow the authority of the exam
bank. Label the difference in the interface, not just in the docs.

---

## V3.1 — RAG hardening

**Goal:** close the gap between the quality claim and the measured evidence, especially for
lessons and multi-turn retrieval.

**What shipped:** a lesson and multi-turn evaluation foundation (#248), an owner-adopted
faithfulness calibration (#258), context-aware retrieval (#249), the first lesson-faithfulness
slice (#251), and a prompt-ordering fix (#310).

**Key decision:** pre-register the bar and stop when the bar is missed. Do not add a second
tuning cycle on the held-out set.

**Metric before → after:**

- Multi-turn query accuracy: 0.9444 → 1.0000.
- False refusal: 0.1515 → 0.0909.
- Lesson faithfulness: 2/30 → 4/30 after #251 → 11/30 after #310.
- Lesson citation recall: 0.9231 → 0.9615.

**What failed:**

- **Multi-book answer path.** Coverage 0.88 and citation validity 0.93, but faithfulness 0.79
  against a 0.88 bar and 4.7k tokens against a 3k budget. `OWL_MULTI_BOOK` stays off.
- **Contextual retrieval.** Hit@5 0.72 versus 0.76 for the existing path. Rejected.
- **Hard paragraph gate.** Faithfulness improved to 5/30, but scope and false-refusal behaviour
  got worse. Rejected.

**What I would tell my past self:** the residual lesson failure is not a retrieval miss. The
evidence is often present and the model still elaborates. Fix the generation contract, not the
index.

---

## Production hardening

**Goal:** make the live service trustworthy enough to leave running, not just functional.

**What shipped:** all five subject packs and all five exam banks were uploaded and verified in
production; the repeatable upload and post-deploy verification automation remains #321. The
anonymous session secret was set so cookies and counters survive a restart (#322); the client and
API bound stalled streams (#323); the residual intent classifier runs in shadow mode with a
retryable cache (#327); and the student-facing copy was centralised (#331). The deploy workflow
builds, pushes, rolls out, and runs a rollout guard, and the eval, web, e2e and Docker checks run
on every pull request.

**Key decision:** treat deployment and operations as part of the product. A missing pack or an
unset session secret was invisible to the health check, so the documented manual check verifies
the served surface, not just the process; automation is tracked in #321.

**What stayed open:** auth and per-user history (#35), continuous lesson mode (#43), the RAG
residual (#250, #251, #252, #253, #259), per-API latency monitoring (#323, #325), and the
repeatable pack upload and post-deploy verification automation (#321).

**What I would tell my past self:** a health check that only returns `{"status":"ok"}` does not
tell you the product is serving. Assert the packs, the banks, and the session boundary.

---

## Where the evidence lives

- [Workplan](https://github.com/monitus2022/owl-online/blob/main/docs/workplan.md) — phase status
  and ticket map.
- [Run records](https://github.com/monitus2022/owl-online/tree/main/docs/runs) — one record per
  measured run.
- [Evaluation README](https://github.com/monitus2022/owl-online/blob/main/eval/README.md) — how
  the harness is structured.
- [Routing contracts](https://github.com/monitus2022/owl-online/blob/main/docs/routing-contracts.md)
  — the gate and citation contracts.
- [API documentation](https://api.monitus.org/docs) — the served contract.
