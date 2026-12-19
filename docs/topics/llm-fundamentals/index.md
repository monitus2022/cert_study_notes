# LLM Fundamentals

How language models work under the hood: architectures, attention, tokenization, context handling,
and sampling. These are the mechanisms behind later trade-offs in cost, latency, retrieval, and
reliability.

## What to be able to explain

- How tokens become embeddings and how positional information enters a Transformer.
- How queries, keys, values, scaled dot-product attention, and multi-head attention work.
- Why the Transformer block pairs attention with an FFN, residual connections, and LayerNorm.
- How encoder-only, decoder-only, and encoder-decoder models differ.
- How prefill and decode differ, what the KV cache stores, and why context length affects cost.

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [3Blue1Brown — Transformers and Attention](3blue1brown-transformers-and-attention.md) | Video series | ~50 min | Embeddings, residual stream, Q/K/V, attention weights, and multiple heads |
| 2 | [MIT 6.S191 — Lecture 2: RNNs, Transformers, and Attention](mit-6s191-lecture-2.md) | Course lecture | ~1.5 h | A structured pass from recurrence to attention and Transformers |
| 3 | [Attention Is All You Need](attention-is-all-you-need.md) | Paper deep dive | ~45 min | The original equations, worked numeric example, architecture, and results |
| 4 | [Karpathy — Let's Build GPT from Scratch](karpathy-lets-build-gpt.md) | Video | ~2 h | Seeing tokenization, attention, and generation implemented end to end |

## Core questions

- What problem did self-attention solve compared with recurrent networks?
- Why use separate query, key, and value projections instead of one vector per token?
- Why divide the dot-product scores by $\sqrt{d_k}$?
- Why use multiple attention heads instead of one larger head?
- Why do Transformers need positional encodings?
- What do residual connections and LayerNorm contribute?
- How do encoder-only, decoder-only, and encoder-decoder models differ?
- What happens during prefill versus decode?
- What does the KV cache store, and what is its memory cost?

## Related preparation

- [Lost in the Middle](../../notes/lost-in-the-middle.md) — evidence position and long-context behaviour.
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [AI Engineering: Prompt Engineering](../../notes/ai-engineering/06_5-prompt-engineering.md)
- [Interview preparation](../../notes/interview-preparation.md)
