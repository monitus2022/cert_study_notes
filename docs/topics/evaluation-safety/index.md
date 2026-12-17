# Evaluation & Safety

Knowing whether an AI system works and keeping it within bounds: offline and online evaluation,
LLM-as-judge, task metrics, error analysis, regression gates, prompt injection, data poisoning,
privacy and PII handling, guardrails, and red teaming.

## What to be able to explain

- How to choose a metric that matches the product failure, not the easiest number to compute.
- How to build a gold set, run error analysis, and decide what blocks a release.
- How to distinguish retrieval, generation, grounding, and abstention failures.
- Where LLM-as-judge is useful, and where it is biased or unreliable.
- Why retrieved content and tool outputs should be treated as untrusted input.
- How to place guardrails where they reduce blast radius, and measure over-refusal and
  under-blocking together.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [Hamel Husain — A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/evals/) | Guide | ~1–2 h read | Error analysis, gold sets, evaluators, and an evaluation-driven workflow |
| 2 | [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md) | Site notes | ~30 min | Core evaluation concepts and metric choices |
| 3 | [AI Engineering: Evaluate AI Systems](../../notes/ai-engineering/05_4-evaluate-ai-systems.md) | Site notes | ~30 min | Turning evaluation into an operating workflow |
| 4 | [DataTalksClub — LLM Zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) | Course | Selected modules | Hands-on retrieval and generation evaluation |
| 5 | [DeepLearning.AI — Building and Evaluating Advanced RAG](https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/) | Short course | ~2 h | Context relevance, groundedness, and answer relevance |
| 6 | [DeepLearning.AI — Evaluating AI Agents](https://www.deeplearning.ai/short-courses/evaluating-ai-agents/) | Short course | ~2.5 h | Tracing, component evaluation, and agent experiment design |
| 7 | [AI Engineering: Architecture and User Feedback](../../notes/ai-engineering/11_10-ai-engineering-architecture-and-user-feedback.md) | Site notes | ~30 min | Feedback loops, guardrails, and production architecture |

Supplementary resources:

- [O.W.L. Online evaluation](https://github.com/monitus2022/owl-online/blob/main/eval/README.md) — a worked example of separating retrieval, generation, grounding, and abstention failures.
- [AI Engineer conference channel](https://www.youtube.com/@aiDotEngineer) — talks on evaluation, observability, and safety in production.

## Deep dives

No standalone deep dives in this topic yet. New notes will be listed here.

## Core questions

- What makes a good evaluation metric for an LLM application?
- How do you build a small gold set when you have no labelled data yet?
- How do you tell a retrieval failure from a generation or grounding failure?
- When can you trust LLM-as-judge, and how do you validate the judge?
- What should be a release-blocking regression gate?
- Why is retrieved text an untrusted input for prompt injection?
- How do you design guardrails that reduce blast radius without over-refusing?
- How do you measure safety without hiding the false-positive rate?
- What would you monitor online after launch?

## Related preparation

- [Interview preparation](../../notes/interview-preparation.md)
- [Projects: O.W.L. Online](../../projects/owl-online/index.md)
- [Practice](../../practice/index.md)
- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md)
