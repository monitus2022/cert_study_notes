# Inference & Systems

Making models fast and affordable to serve: attention bottlenecks, KV caching, batching,
quantization, caching, latency and cost budgets, observability, and production AI architecture.

## What to be able to explain

- What happens during prefill and decode, and why their bottlenecks differ.
- What the KV cache stores, how its memory scales, and why it matters for batch size and context.
- How continuous batching and PagedAttention improve GPU utilization.
- What quantization trades away and how to check whether quality survived.
- How to estimate latency and cost from token counts, context length, and hardware.

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [AI Engineering: Inference Optimization](../../notes/ai-engineering/10_9-inference-optimization.md) | Site notes | ~40 min | The main inference bottlenecks and optimization options |
| 2 | [DeepLearning.AI — Fast & Efficient LLM Inference with vLLM](vllm-inference-course.md) | Short course | ~2 h | KV cache memory, quantization, continuous batching, PagedAttention, and benchmarking |
| 3 | [PagedAttention: Efficient Memory Management for LLM Serving](paged-attention-paper.md) | Paper | ~45 min | KV cache memory management and the design behind vLLM |
| 4 | [LLM Inference Arithmetic](llm-inference-arithmetic.md) | Article | ~45 min | Back-of-envelope latency, memory, and compute reasoning |

## Core questions

- What is the difference between prefill and decode, and which is compute-bound or memory-bound?
- What does the KV cache store, and how does its size scale?
- Why is long context expensive at inference time?
- How does continuous batching improve throughput, and what does it do to latency?
- What is PagedAttention solving?
- What are the risks of lower-precision quantization, and how do you validate them?
- How do you estimate tokens per second and cost per request before deploying?
- What should be traced and monitored in production?

## Related preparation

- [AI Engineering: Inference Optimization](../../notes/ai-engineering/10_9-inference-optimization.md)
- [AI Engineering: Architecture and User Feedback](../../notes/ai-engineering/11_10-ai-engineering-architecture-and-user-feedback.md)
- [Practice: RAG cost estimate](../../practice/rag-cost-estimate.md)
- [Tools: Token counter](../../tools/token_count.md)
- [Interview preparation](../../notes/interview-preparation.md)
