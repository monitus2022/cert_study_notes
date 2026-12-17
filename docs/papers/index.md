# Papers

Deep dives on papers that shape how modern AI systems are built, evaluated, and deployed.

Each note is written for an undergraduate Data Science reader with high-school statistics and
basic calculus: symbols are defined before they are used, the key math is worked through with
small numbers, and every visual is paired with the idea it is meant to explain. The goal is not
to replace the paper. The paper is linked at the top of every page; the note is a study aid for
understanding it and talking about it in interviews.

## Browse by category

Categories follow the interview domains for applied AI, ML, and LLM engineering roles, so a
paper sits next to the questions it helps answer.

| Category | What belongs here | Interview angle |
| --- | --- | --- |
| [LLM Fundamentals](llm-fundamentals/index.md) | Architectures, attention, tokenization, context, sampling | Explain the mechanism and its production consequence |
| [RAG & Retrieval](rag-retrieval/index.md) | Embeddings, search, chunking, reranking, long context | Debug retrieval before generation; justify context packing |
| [Evaluation & Reliability](evaluation-reliability/index.md) | Metrics, LLM-as-judge, gold sets, regression gates | Choose what to measure and what blocks a release |
| [Agents & Tools](agents-tools/index.md) | Tool use, planning, memory, multi-agent workflows | Control blast radius, stop conditions, trajectory evals |
| [Training & Adaptation](training-adaptation/index.md) | Pretraining, fine-tuning, LoRA, distillation, alignment | Choose prompt vs RAG vs fine-tune from data and cost |
| [Systems & Inference](systems-inference/index.md) | Serving, KV cache, quantization, batching, cost, latency | Estimate cost/latency and cut them without losing quality |
| [Modeling & Classical ML](modeling-classical-ml/index.md) | Classical models, metrics, leakage, ranking | Know when a simpler model beats an LLM |
| [Safety & Security](safety-security/index.md) | Prompt injection, privacy, poisoning, guardrails | Treat retrieved data and tools as untrusted |

## All paper notes

| Paper | Category | Themes | What you should be able to explain afterwards |
| --- | --- | --- | --- |
| [Attention Is All You Need](llm-fundamentals/attention-is-all-you-need.md) | LLM Fundamentals | Transformers, attention, sequence models | Why self-attention replaced recurrence, how scaled dot-product attention works, and what multi-head attention and positional encodings add |

## How each paper note is built

- **Source-linked:** claims and numbers point back to the paper section, equation, table, or figure.
- **Mechanism first:** intuition, then the equation symbol by symbol, then a worked numeric example.
- **Visual and testable:** at least one diagram or interactive visual, with illustrative inputs clearly labelled when they are hand-crafted rather than extracted from a trained model.
- **Interview-ready:** decisions, trade-offs, failure modes, and likely follow-up questions.
- **Honest about scope:** limitations, what the paper did not test, and what changed later.

## Related notes

- [Lost in the Middle](../notes/lost-in-the-middle.md) — a shorter paper note on how evidence position affects long-context performance.
- [Interview preparation](../notes/interview-preparation.md) — the broader framework these paper notes feed into.
- [AI Engineering: RAG and Agents](../notes/ai-engineering/07_6-rag-and-agents.md) — where attention and retrieval show up in applied systems.
- [AI Engineering: Inference Optimization](../notes/ai-engineering/10_9-inference-optimization.md) — the cost side of attention at inference time.

## Adding a paper

1. Pick the category that matches the interview questions the paper helps answer.
2. Put the note in `docs/papers/<category>/<slug>.md` and list it in that category's `.pages`
   and `index.md`.
3. Add the paper to the **All paper notes** table above.
4. Follow the workflow and quality rules in `docs/papers/AGENTS.md` in the repository.
