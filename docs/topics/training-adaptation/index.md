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

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [AI Engineering: Finetuning](../../notes/ai-engineering/08_7-finetuning.md) | Site notes | ~30 min | Fine-tuning trade-offs, data preparation, and evaluation |
| 2 | [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md) | Site notes | ~30 min | Data curation, coverage, and quality for training and fine-tuning |
| 3 | [Karpathy — Deep Dive into LLMs like ChatGPT](karpathy-deep-dive-into-llms.md) | Video | ~3.5 h | Pretraining, SFT, RLHF, and how post-training shapes model behaviour; use selected sections |
| 4 | [Hugging Face — LLM Course](hugging-face-llm-course.md) | Course | Several hours | Tokenizers, datasets, fine-tuning, and sharing models |
| 5 | [LoRA: Low-Rank Adaptation of Large Language Models](lora-paper.md) | Paper | ~30 min | Parameter-efficient fine-tuning |

## Core questions

- Prompting, RAG, fine-tuning, or continued pretraining: how do you choose?
- What does LoRA train, and why does it save memory?
- What is catastrophic forgetting, and how would you detect it?
- What is the difference between SFT and RLHF?
- How do you build and audit a fine-tuning dataset?
- How do you evaluate a fine-tuned model against prompt-only or RAG baselines?
- Why might fine-tuning be the wrong fix for missing or frequently changing facts?

## Related preparation

- [AI Engineering: Finetuning](../../notes/ai-engineering/08_7-finetuning.md)
- [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md)
- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md)
- [Practice](../../practice/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
