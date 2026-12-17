# LLM Fundamentals

How language models work under the hood: architectures, attention, tokenization, context handling,
and sampling. These are the mechanisms behind every later trade-off in cost, latency, retrieval,
and reliability.

## Interview focus

- Explain attention, tokenization, prefill vs decode, and sampling without hiding behind a framework.
- Connect a mechanism to a production consequence: context length to cost, KV cache to latency,
  sampling to determinism.
- Be able to sketch the Transformer block and justify its components.

## Paper notes

- [Attention Is All You Need](attention-is-all-you-need.md) — self-attention, multi-head attention,
  positional encodings, and why recurrence was replaced.

## Related preparation

- [Interview preparation](../../notes/interview-preparation.md)
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [AI Engineering: Prompt Engineering](../../notes/ai-engineering/06_5-prompt-engineering.md)
- [Lost in the Middle](../../notes/lost-in-the-middle.md)
