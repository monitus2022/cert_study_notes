# Retrieval & Agents

Finding the right context and acting on it: embeddings, vector and hybrid search, chunking,
reranking, long-context behaviour, evidence-grounded answering, tool use, planning, memory, and
multi-agent workflows.

## What to be able to explain

- How embeddings and cosine similarity drive semantic search.
- How lexical, vector, and hybrid retrieval differ, and where reranking fits.
- How chunking and retrieval units follow document structure and the questions users ask.
- How to debug retrieval before blaming the generation model.
- Why long context is not a free replacement for retrieval.
- How agent loops work, how tool contracts are designed, and when a deterministic workflow is
  better than an agent.
- How failures compound across steps and how to evaluate a whole trajectory.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [AI Engineering: RAG and Agents](../../notes/ai-engineering/07_6-rag-and-agents.md) | Site notes | ~30 min | The applied RAG and agent architecture baseline |
| 2 | [Lost in the Middle](../../notes/lost-in-the-middle.md) | Site note | ~15 min | Why context position matters even with a large window |
| 3 | [DataTalksClub — LLM Zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) ([course page](https://datatalks.club/courses/llm-zoomcamp.html)) | Course | Several hours | Hands-on RAG, vector search, evaluation, agents, and production concerns |
| 4 | [DeepLearning.AI — Building and Evaluating Advanced RAG](https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/) | Short course | ~2 h | Advanced retrieval, sentence-window and auto-merging retrieval, RAG evaluation |
| 5 | [DeepLearning.AI — Evaluating AI Agents](https://www.deeplearning.ai/short-courses/evaluating-ai-agents/) | Short course | ~2.5 h | Tracing, component evaluation, and experiment-driven agent debugging |
| 6 | [Hugging Face — Agents Course](https://huggingface.co/learn/agents-course) | Course | Several hours | Agent fundamentals, frameworks, tool use, and agentic RAG |

Supplementary resources:

- [Hugging Face — LLM Course](https://huggingface.co/learn/llm-course) — tokenizers, transformers, datasets, and practical fine-tuning.
- [AI Engineer conference channel](https://www.youtube.com/@aiDotEngineer) — practitioner talks on RAG and agent systems in production.

## Deep dives

No standalone deep dives in this topic yet. New notes will be listed here.

## Core questions

- What is the difference between lexical, dense, and hybrid retrieval?
- When does reranking help, and what does it cost in latency?
- How do you choose a chunking strategy?
- How do you measure retrieval quality before tuning generation?
- Why does putting more context in the prompt sometimes reduce answer quality?
- When is a deterministic workflow better than an autonomous agent?
- What should a tool contract specify: inputs, side effects, idempotency, permissions, stop conditions?
- How do you evaluate a multi-step agent trajectory rather than a single final answer?
- How can retrieved content or tool output carry prompt injection?

## Related preparation

- [Practice: RAG cost estimate](../../practice/rag-cost-estimate.md)
- [Projects: O.W.L. Online](../../projects/owl-online/index.md)
- [Projects: HK Housing Datahub](../../projects/hk-housing/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
- [Evaluation & Safety](../evaluation-safety/index.md)
