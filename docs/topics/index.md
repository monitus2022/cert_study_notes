# Topics

Reference pages for applied AI and machine learning engineering. Each topic hub collects a
curated path of videos, courses, papers, documentation, and site notes, followed by the questions
a reader should be able to answer.

Paper deep dives and interactive notes live inside the relevant topic. Resources are free to
access unless noted; paid certificates and optional credentials are never required.

## Browse by topic

| Topic | Covers | Core questions |
| --- | --- | --- |
| [LLM Fundamentals](llm-fundamentals/index.md) | Transformers, attention, tokenization, context, sampling | How does attention work, and what does it cost? |
| [Retrieval & Agents](retrieval-agents/index.md) | Embeddings, search, chunking, reranking, tool use, planning, memory | How do you retrieve the right context and keep an agent contained? |
| [Training & Adaptation](training-adaptation/index.md) | Pretraining, fine-tuning, LoRA, distillation, alignment | When do you prompt, use RAG, or fine-tune? |
| [Inference & Systems](inference-systems/index.md) | Serving, KV cache, quantization, batching, latency, cost | How do you estimate and reduce cost and latency safely? |
| [Evaluation & Safety](evaluation-safety/index.md) | Metrics, LLM-as-judge, gold sets, regression gates, guardrails | How do you know a system works and limit its blast radius? |
| [Modeling & Classical ML](modeling-classical-ml/index.md) | Classical models, metrics, leakage, ranking | When does a simpler model beat an LLM? |

## Deep dives and worked notes

| Note | Topic | Themes | What it explains |
| --- | --- | --- | --- |
| [Attention Is All You Need](llm-fundamentals/attention-is-all-you-need.md) | LLM Fundamentals | Transformers, attention, sequence models | Why self-attention replaced recurrence, how scaled dot-product attention works, and what multi-head attention and positional encodings add |

## How topic hubs are organized

- **Core path:** an ordered set of resources with the type, rough time, and the specific idea
  each resource is used for. Each core path starts with the minimum set to learn first.
- **Resource pages:** each external core resource has its own page with metadata and a source
  link. Pages start as stubs until detailed notes are written.
- **Core questions:** questions the topic should let you answer without notes.
- **Related preparation:** links to existing notes, practice, projects, and tools on this site.

Existing site notes are linked directly from topic hubs rather than duplicated.

## Related notes

- [Lost in the Middle](../notes/lost-in-the-middle.md) — how evidence position affects long-context performance.
- [Interview preparation](../notes/interview-preparation.md) — a general framework for applied AI system questions.
- [AI Engineering: RAG and Agents](../notes/ai-engineering/07_6-rag-and-agents.md) — where retrieval and agents show up in applied systems.
- [AI Engineering: Inference Optimization](../notes/ai-engineering/10_9-inference-optimization.md) — the cost side of attention and serving.

## Adding or updating a topic

1. Put hub content in `docs/topics/<topic>/index.md`.
2. Put each core resource on its own page in the same folder and list the pages in
   `docs/topics/<topic>/.pages`. Keep existing site notes linked directly instead of duplicating
   them.
3. Add resources only when they are verified, current, and paired with what to use them for.
4. Follow the curation and writing rules in `docs/topics/AGENTS.md` in the repository.
