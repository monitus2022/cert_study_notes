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
- How to place guardrails where they reduce blast radius.

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [Hamel Husain — A Field Guide to Rapidly Improving AI Products](hamel-evals-guide.md) | Guide | ~1–2 h read | Error analysis, gold sets, evaluators, and an evaluation-driven workflow |
| 2 | [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md) | Site notes | ~30 min | Core evaluation concepts and metric choices |
| 3 | [AI Engineering: Evaluate AI Systems](../../notes/ai-engineering/05_4-evaluate-ai-systems.md) | Site notes | ~30 min | Turning evaluation into an operating workflow |
| 4 | [DeepLearning.AI — Building and Evaluating Advanced RAG](../retrieval-agents/building-evaluating-advanced-rag.md) | Short course | ~2 h | Context relevance, groundedness, and answer relevance |
| 5 | [DeepLearning.AI — Evaluating AI Agents](../retrieval-agents/evaluating-ai-agents.md) | Short course | ~2.5 h | Tracing, component evaluation, and agent experiment design |
| 6 | [OWASP Top 10 for LLM Applications](owasp-llm-top-10.md) | Guide | ~30 min | Common LLM security risks |
| 7 | [Simon Willison — Prompt Injection Series](simon-willison-prompt-injection.md) | Article series | Reference | Prompt injection examples and threat framing |

The two DeepLearning.AI courses are listed under [Retrieval & Agents](../retrieval-agents/index.md)
and linked here because evaluation is a core part of both.

## Core questions

- What makes a good evaluation metric for an LLM application?
- How do you build a small gold set when you have no labelled data yet?
- How do you tell a retrieval failure from a generation or grounding failure?
- When can you trust LLM-as-judge, and how do you validate the judge?
- What should be a release-blocking regression gate?
- Why is retrieved text an untrusted input for prompt injection?
- How do you design guardrails that reduce blast radius without over-refusing?
- What would you monitor online after launch?

## Related preparation

- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md)
- [AI Engineering: Evaluate AI Systems](../../notes/ai-engineering/05_4-evaluate-ai-systems.md)
- [AI Engineering: Architecture and User Feedback](../../notes/ai-engineering/11_10-ai-engineering-architecture-and-user-feedback.md)
- [Projects: O.W.L. Online](../../projects/owl-online/index.md)
- [Practice](../../practice/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
