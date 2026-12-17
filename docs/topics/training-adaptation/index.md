# Training & Adaptation

How models are trained and adapted: pretraining and scaling, fine-tuning, parameter-efficient
methods such as LoRA, distillation, dataset engineering, and post-training alignment.

## What to be able to explain

- What pretraining, supervised fine-tuning, and preference alignment each change.
- When to use prompting, RAG, fine-tuning, or continued pretraining.
- How LoRA and other parameter-efficient methods reduce adaptation cost.
- Why data quality and coverage usually matter more than raw dataset size.
- What catastrophic forgetting is and how to detect it.
- How to evaluate an adapted model against the baseline it replaces.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [AI Engineering: Finetuning](../../notes/ai-engineering/08_7-finetuning.md) | Site notes | ~30 min | Fine-tuning trade-offs, data preparation, and evaluation |
| 2 | [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md) | Site notes | ~30 min | Data curation, coverage, and quality for training and fine-tuning |
| 3 | [Karpathy — Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI) | Video | ~3.5 h | Pretraining, SFT, RLHF, and how post-training shapes model behaviour; watch selected sections |
| 4 | [Hugging Face — LLM Course](https://huggingface.co/learn/llm-course) | Course | Several hours | Tokenizers, datasets, fine-tuning, and sharing models |
| 5 | [fast.ai — Practical Deep Learning for Coders](https://course.fast.ai/) | Course | Several hours | Hands-on transfer learning and fine-tuning with PyTorch |
| 6 | [DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/) | Short courses | 1–3 h each | Targeted practice on fine-tuning, quantization, and evaluation |

Supplementary resources:

- [Karpathy — Neural Networks: Zero to Hero](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) — build neural networks and language models from scratch.
- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md) — how to judge whether adaptation actually helped.

## Deep dives

No standalone deep dives in this topic yet. New notes will be listed here.

## Core questions

- Prompting, RAG, fine-tuning, or continued pretraining: how do you choose?
- What does LoRA train, and why does it save memory?
- What is catastrophic forgetting, and how would you detect it?
- What is the difference between SFT and RLHF?
- How do you build and audit a fine-tuning dataset?
- When is synthetic data useful, and what risks does it add?
- How do you evaluate a fine-tuned model against prompt-only or RAG baselines?
- Why might fine-tuning be the wrong fix for missing or frequently changing facts?

## Related preparation

- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md)
- [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md)
- [Practice](../../practice/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
