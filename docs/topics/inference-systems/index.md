# Inference & Systems

Making models fast and affordable to serve: attention bottlenecks, KV caching, batching,
quantization, caching, latency and cost budgets, observability, and production AI architecture.

## What to be able to explain

- What happens during prefill and decode, and why their bottlenecks differ.
- What the KV cache stores, how its memory scales, and why it matters for batch size and context.
- How continuous batching and PagedAttention improve GPU utilization.
- What quantization trades away and how to check whether quality survived.
- How to estimate latency and cost from token counts, context length, and hardware.
- How to cut cost or latency without silently degrading quality.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [AI Engineering: Inference Optimization](../../notes/ai-engineering/10_9-inference-optimization.md) | Site notes | ~40 min | The main inference bottlenecks and optimization options |
| 2 | [AI Engineering: Architecture and User Feedback](../../notes/ai-engineering/11_10-ai-engineering-architecture-and-user-feedback.md) | Site notes | ~30 min | Where serving, caching, and feedback fit in a production system |
| 3 | [DeepLearning.AI — Fast & Efficient LLM Inference with vLLM](https://www.deeplearning.ai/short-courses/) | Short course | ~2 h | KV cache memory, quantization, continuous batching, PagedAttention, and benchmarking |
| 4 | [vLLM documentation](https://docs.vllm.ai/) | Documentation | Reference | Serving configuration, batching, prefix caching, and deployment details |
| 5 | [AI Engineer conference channel](https://www.youtube.com/@aiDotEngineer) | Talks | Varies | Real production trade-offs in serving and cost |

Supplementary resources:

- [LLM Zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) — production considerations in the context of applied RAG systems.

## Deep dives

No standalone deep dives in this topic yet. New notes will be listed here.

## Core questions

- What is the difference between prefill and decode, and which is compute-bound or memory-bound?
- What does the KV cache store, and how does its size scale?
- Why is long context expensive at inference time?
- How does continuous batching improve throughput, and what does it do to latency?
- What is PagedAttention solving?
- What are the risks of INT8 or INT4 quantization, and how do you validate them?
- How do you estimate tokens per second and cost per request before deploying?
- How would you reduce latency without degrading answer quality?
- What should be traced and monitored in production?

## Related preparation

- [Practice: RAG cost estimate](../../practice/rag-cost-estimate.md)
- [Tools: Token counter](../../tools/token_count.md)
- [AI Engineering: Inference Optimization](../../notes/ai-engineering/10_9-inference-optimization.md)
- [Interview preparation](../../notes/interview-preparation.md)
