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
- How tokenization, sampling parameters, and context windows affect model behaviour.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [3Blue1Brown — Transformers, the tech behind LLMs (Ch. 5)](https://www.youtube.com/watch?v=wjZofJX0v4M) | Video | ~25 min | Embeddings, the residual stream, and the Transformer block layout |
| 2 | [3Blue1Brown — Attention in transformers, step-by-step (Ch. 6)](https://www.youtube.com/watch?v=eMlx5fFNoYc) | Video | ~25 min | Visual intuition for Q, K, V, attention weights, and multiple heads |
| 3 | [MIT 6.S191 — Lecture 2: RNNs, Transformers, and Attention](https://introtodeeplearning.com/) | Course lecture | ~1.5 h | A structured pass from recurrence to attention and Transformers |
| 4 | [Attention Is All You Need](attention-is-all-you-need.md) | Paper deep dive | ~45 min | The original equations, worked numeric example, architecture, and results |
| 5 | [Karpathy — Let's build GPT from scratch](https://www.youtube.com/watch?v=kCc8FmEb1nY) | Video | ~2 h | Seeing tokenization, attention, and generation implemented end to end |

Supplementary resources:

- [Karpathy — Neural Networks: Zero to Hero](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) — code-first build-up from neural networks to GPT.
- [Karpathy — Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI) — the broader training and behaviour stack; use selected sections.
- [Stanford CS25: Transformers United](https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM) — seminar breadth for later reading.
- [Stanford CS224N](https://web.stanford.edu/class/cs224n/) — academic NLP lectures and notes; use the Transformer lectures selectively.

## Deep dives

- [Attention Is All You Need](attention-is-all-you-need.md) — self-attention, multi-head attention,
  positional encodings, and why recurrence was replaced. Includes a worked numeric example, a
  Mermaid architecture diagram, and interactive attention and positional-encoding visuals.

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
- Why is long context expensive, and what do temperature and top-p change?

## Related preparation

- [Lost in the Middle](../../notes/lost-in-the-middle.md) — evidence position and long-context behaviour.
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [AI Engineering: Prompt Engineering](../../notes/ai-engineering/06_5-prompt-engineering.md)
- [Interview preparation](../../notes/interview-preparation.md)
