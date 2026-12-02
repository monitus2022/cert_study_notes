# Interview preparation

!!! note "Scope"
    This page is the framework, not the rehearsal. It generalises the decisions in the two
    project journeys to unfamiliar problems. Project-specific answers, weak spots, and private
    postmortems stay out of this page.

Most interview questions are not asking me to recite a project. They are asking whether I can
transfer judgment to a problem I have not seen before. The project history is evidence; the
framework is the transferable part.

Applied to the two projects: [O.W.L. Online](../projects/owl-online/index.md) and
[HK Housing Datahub](../projects/hk-housing/index.md).

## The five-step challenge framework

For any agentic AI or RAG question, walk through the same five steps.

| Step | Questions to ask | Output |
|---|---|---|
| **1. Clarify** | Who is the user? What is the task? What is the cost of a wrong answer? What are the latency, cost, privacy, and freshness constraints? | A scoped problem statement |
| **2. Failure modes** | Retrieval miss, hallucination, stale data, prompt injection, tool misuse, permission leak, runaway cost, silent failure. Which ones matter here? | A risk list, ordered by impact |
| **3. Baseline** | What is the simplest architecture that could work? Deterministic retrieval, a narrow tool set, a single loop, human approval for side effects. | A baseline design |
| **4. Evaluation and guardrails** | How will I know it works? Gold set, retrieval recall, faithfulness, task success, abstention, latency, cost. What blocks a release? | Metrics, gates, fallbacks |
| **5. Tradeoffs** | What did I reject? What would change my mind? What would I revisit at 10× scale? | A defensible decision |

The answer should sound like:

> “It depends on these constraints. Here is the default I would start with, and here is what
> would change it.”

That is stronger than a recipe, and stronger than an unstructured “it depends.”

## Applying it: an agentic AI application

Start with the task and the risk, not the framework. A tool-using agent is not automatically
better than a deterministic workflow.

| Dimension | Questions |
|---|---|
| **Autonomy** | Single-turn assistant, tool-using agent, or multi-step planner? Where can it act without approval? |
| **Tools** | What can it call? What are the side effects? What permissions does each tool need? |
| **State** | Stateless, session memory, or durable workflow state? What must survive a restart? |
| **Human-in-the-loop** | Which actions require approval? What does the approval UI show? |
| **Failure recovery** | Retries, idempotency, rollback, fallback, abstention. What happens when a tool fails halfway? |
| **Observability** | Traces, tool calls, token and cost per step, latency, error taxonomy. Can I reconstruct a bad run? |
| **Evaluation** | Task success, tool correctness, safety, cost, latency. What is the gold set? |
| **Guardrails** | Prompt injection, data exfiltration, permission boundaries, output validation. |

A useful default: start with a narrow, auditable loop, add tools only when a failure mode
demands them, and keep high-impact actions behind human approval. Add autonomy when the
evidence supports it, not because the demo looks better.

## Applying it: document formats for RAG

Do not start with “chunk by 500 tokens.” Start with the document structure and the questions
users actually ask.

| Format | Main risk | What I would do first |
|---|---|---|
| **Born-digital PDF** | Layout, tables, headers and footers | Layout-aware parsing; preserve sections and table structure; strip boilerplate |
| **Scanned PDF** | OCR errors | OCR with confidence scores; keep page images; route low-confidence pages to review |
| **HTML** | Navigation and boilerplate | DOM-aware main-content extraction; preserve headings and links |
| **Tables** | Losing row and column context | Serialise with headers and row labels; consider table-specific retrieval |
| **Code** | Losing repository context | AST-aware chunks; include imports, docstrings, and file path |
| **Transcripts** | Speaker and time context | Speaker turns, timestamps, topic segmentation |
| **Contracts** | Clause hierarchy and cross-references | Preserve clause IDs and references; version the document |

The retrieval unit should match the question:

- clause-level questions → chunk by clause;
- summary questions → retrieve larger sections;
- table questions → keep the table intact or use a table-aware path;
- code questions → include the surrounding file and imports.

Then build a small query set from real questions and measure retrieval before tuning chunk
size. Chunking is an evaluation problem, not a formatting preference.

## Pattern library

Prepare reusable patterns, not one answer per question. For each pattern, know when to use it,
its failure modes, its metrics, and its tradeoffs.

| Pattern | Use when | Main failure mode |
|---|---|---|
| Hybrid retrieval + rerank | Dense retrieval misses exact terms or names | Latency and reranker drift |
| Query rewriting | User wording is far from document wording | Rewriting changes intent |
| Layout-aware ingestion | PDFs, slides, tables, forms | Lost structure and reading order |
| Agent routing | Different intents need different policies or tools | Misrouting and silent fallback |
| Tool contracts | The agent has side effects | Over-broad permissions |
| Memory and state | Multi-turn or long-running work | Stale or private context leakage |
| Human-in-the-loop | High-impact or irreversible actions | Approval fatigue |
| Guardrails and injection defence | Untrusted retrieved content | Over-blocking or bypass |
| Evaluation and regression gates | Any prompt, model, or retrieval change | Metrics that do not match the product |
| Observability and tracing | Debugging agent or RAG failures | Missing context for a bad run |
| Cost and latency control | Variable-cost chat or agent loops | Silent quality degradation |
| Fallback and abstention | Low confidence or unsupported questions | Confident wrong answers |
| Data freshness and versioning | Snapshots, live data, or changing corpora | Stale answers with no warning |
| Multi-tenant access control | Different users or documents | Cross-tenant retrieval |

## From project history to transferable answers

The journeys are raw material. Use them to extract principles, not a script.

### Three lengths

- **30 seconds:** what it is, scale, one result, one limitation.
- **2 minutes:** problem, architecture, three decisions, one failure.
- **10 minutes:** the full journey, with alternatives and evidence.

### Decision card

For each high-leverage decision:

```text
Decision:
Context:
Options:
Evidence:
Tradeoff:
What would change my mind:
What I would do now:
```

### Failure and reversal stories

The strongest interview material is not the success story. It is the moment the evidence
changed the plan:

- a bug I debugged in agent-generated code;
- an agent suggestion I rejected;
- a feature I killed after an eval missed its bar;
- a retry that recovered almost nothing, so I stopped and documented the boundary;
- a scope cut I made because the data-quality caveats would dominate the result.

These show judgment better than a list of completed work.

### Defensibility test

Before an interview, ask:

- Why this architecture?
- What did I reject, and why?
- Where does it fail?
- How do I know it works?
- What would I do at 10× the data or users?
- What did the agent get wrong?
- Show me a bug I fixed.
- What would I change now?
- What is still not built?
- What can I not defend?

If I cannot answer one, I either study it or remove the claim.

## How I describe agent-assisted work

The label is not the point. The loop is the point.

```text
spec → agent implementation → diff review → tests/evals → debugging → decision
```

The artifacts that prove the loop:

- an operating contract such as `AGENTS.md`;
- small, reviewable diffs;
- tests, CI, and eval gates;
- rejected agent output;
- a bug debugged in agent-generated code;
- a feature kept behind a flag because the evidence was not there;
- a scope cut made against the original requirement.

A precise description is:

> “Agent-assisted implementation with human-owned architecture, evaluation, and review.”

That is more credible than “I wrote every line,” and more honest than “the agent did
everything.” It also avoids arguing about whether the work is “vibe coding” or “agent coding.”
The reviewer can see the loop in the artifacts.

The condition is ownership: I should be able to explain the architecture, read the critical
paths, debug the failures, and reject a bad diff. If I cannot do that, the agent is a
dependency, not leverage.

## Cautions

- **Do not force the projects into every answer.** Use them when they genuinely illustrate a
  tradeoff.
- **Do not pretend experience.** “I have not built that exact system, but the closest thing I
  have done is X, and here is how I would approach it” is strong.
- **Do not recite chronology.** The interviewer is testing reasoning, not memory.
- **Do not overclaim.** A contradiction between the site and the repo is worse than a missing
  detail.
- **Do not argue labels.** Show the loop and the evidence.
- **Do not prepare every decision equally.** Pick five to eight per project and go deep.
- **Practise out loud.** Notes are not enough; the framework has to survive follow-up
  questions.

## A prep kit

For each project, keep one page:

| Item | Purpose |
|---|---|
| 30-second pitch | First impression |
| 2-minute architecture walkthrough | System thinking |
| 5 decision cards | Depth |
| 3 failure or reversal stories | Judgment |
| 1 debugging story | Code ownership |
| 10 skeptical questions and answers | Defensibility |
| “What I would do next” | Growth |
| Claims I cannot defend | Fix or drop |

The goal is not to have an answer for every question. It is to have a repeatable way to reason
when I do not.
