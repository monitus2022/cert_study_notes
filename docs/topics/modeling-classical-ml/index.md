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

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [StatQuest](statquest.md) | Video channel | Refresh | Statistics, classical ML, and neural network refreshers |
| 2 | [Google Machine Learning Crash Course](google-ml-crash-course.md) | Course | Several hours | Supervised learning, metrics, overfitting, and leakage |
| 3 | [scikit-learn User Guide](scikit-learn-user-guide.md) | Documentation | Reference | Practical pipelines, metrics, preprocessing, and model selection |
| 4 | [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md) | Site notes | ~30 min | Dataset quality, coverage, and evaluation data |

## Core questions

- When would you choose a classifier or gradient-boosted tree over an LLM?
- Precision vs recall vs ROC-AUC: which metric fits which failure?
- How do you handle class imbalance, and when is resampling a bad idea?
- What is data leakage, and how can it hide inside feature engineering?
- How do you validate a model on time-ordered or grouped data?
- How do you calibrate scores that feed a ranking or threshold decision?
- How do you monitor a deployed classical model for drift and quality regression?

## Related preparation

- [AI Engineering: Dataset Engineering](../../notes/ai-engineering/09_8-dataset-engineering.md)
- [AI Engineering: Evaluation Methodology](../../notes/ai-engineering/04_3-evaluation-methodology.md)
- [Coding & SQL](../../coding/index.md)
- [Practice](../../practice/index.md)
- [Interview preparation](../../notes/interview-preparation.md)
