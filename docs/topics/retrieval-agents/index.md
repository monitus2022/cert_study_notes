# Retrieval & Agents

Finding the right context and acting on it: embeddings, vector and hybrid search, chunking,
reranking, long-context behaviour, evidence-grounded answering, tool use, planning, memory, and
multi-agent workflows.

## What to be able to explain

- How embeddings and cosine similarity drive semantic search.
- How lexical, vector, and hybrid retrieval differ, and where reranking fits.
- How to debug retrieval before blaming the generation model.
- How agent loops work, how tool contracts are designed, and when a deterministic workflow is
  better than an agent.
- How failures compound across steps and how to evaluate a whole trajectory.

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [DataTalksClub — LLM Zoomcamp](llm-zoomcamp.md) | Course | Several hours | Hands-on RAG, vector search, evaluation, agents, and production concerns |
| 2 | [DeepLearning.AI — Building and Evaluating Advanced RAG](building-evaluating-advanced-rag.md) | Short course | ~2 h | Advanced retrieval, sentence-window and auto-merging retrieval, RAG evaluation |
| 3 | [DeepLearning.AI — Evaluating AI Agents](evaluating-ai-agents.md) | Short course | ~2.5 h | Tracing, component evaluation, and experiment-driven agent debugging |
| 4 | [Hugging Face — Agents Course](hugging-face-agents-course.md) | Course | Several hours | Agent fundamentals, frameworks, tool use, and agentic RAG |
| 5 | [Anthropic — Building Effective Agents](anthropic-building-effective-agents.md) | Article | ~30 min | When to use workflows vs agents; practical design patterns |

## Core questions

- What is the difference between lexical, dense, and hybrid retrieval?
- When does reranking help, and what does it cost in latency?
- How do you choose a chunking strategy?
- How do you measure retrieval quality before tuning generation?
- Why does putting more context in the prompt sometimes reduce answer quality?
- When is a deterministic workflow better than an autonomous agent?
- What should a tool contract specify: inputs, side effects, idempotency, permissions, stop conditions?
- How do you evaluate a multi-step agent trajectory rather than a single final answer?

## Related preparation

- [AI Engineering: RAG and Agents](../../notes/ai-engineering/07_6-rag-and-agents.md)
- [Lost in the Middle](../../notes/lost-in-the-middle.md) — why context position matters.
- [Practice: RAG cost estimate](../../practice/rag-cost-estimate.md)
- [Projects: O.W.L. Online](../../projects/owl-online/index.md)
- [Projects: HK Housing Datahub](../../projects/hk-housing/index.md)
- [Evaluation & Safety](../evaluation-safety/index.md)
