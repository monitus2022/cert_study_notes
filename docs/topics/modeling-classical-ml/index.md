# Modeling & Classical ML

Model and method choices that still appear in applied and hybrid ML roles: classical supervised
and unsupervised learning, metrics, leakage, ranking and recommendation, and when a simpler model
beats an LLM.

## What to be able to explain

- How to choose a model from data size, label cost, interpretability, and latency constraints.
- How precision, recall, ROC-AUC, and class imbalance behave in practice.
- How overfitting, regularization, cross-validation, and leakage show up in real projects.
- How to establish a baseline and decide whether a simpler model is enough.
- How to rank, calibrate, and monitor a deployed classical model.

## Learning path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [StatQuest](https://www.youtube.com/@statquest) | Video channel | Self-paced | Visual refreshers on statistics, classical ML, and neural networks |
| 2 | [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) | Course | Several hours | Supervised learning, metrics, overfitting, and leakage |
| 3 | [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html) | Documentation | Reference | Practical model selection, pipelines, metrics, and preprocessing |
| 4 | [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md) | Site notes | ~30 min | Dataset quality, coverage, and evaluation data |

Supplementary resources:

- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md) — metric choices that transfer to classical models.

## Deep dives

No standalone deep dives in this topic yet. New notes will be listed here.

## Core questions

- When would you choose a classifier or gradient-boosted tree over an LLM?
- Precision vs recall vs ROC-AUC: which metric fits which failure?
- How do you handle class imbalance, and when is resampling a bad idea?
- What is data leakage, and how can it hide inside feature engineering?
- How do you validate a model on time-ordered or grouped data?
- How do you calibrate scores that feed a ranking or threshold decision?
- How do you explain a model's predictions to a non-technical stakeholder?
- How do you monitor a deployed classical model for drift and quality regression?

## Related preparation

- [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md)
- [Coding & SQL](../../coding/index.md)
- [Practice](../../practice/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
