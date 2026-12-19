# Math Foundations

The math needed to reason about applied machine learning and neural networks: linear algebra,
calculus, probability and statistics, and their use in optimization and model training. The core
path uses only 3Blue1Brown and StatQuest, with a condensed neural-network check in the middle.

## What to be able to explain

- How vectors, matrices, dot products, and linear transformations describe model operations.
- How derivatives, gradients, the chain rule, and integrals show up in learning and optimization.
- How weights, biases, loss, gradient descent, and backpropagation fit together.
- How probability distributions, expectation, variance, covariance, and Bayes' rule describe data
  and uncertainty.
- How maximum likelihood, gradient descent, entropy, and regularization connect to ML objectives.

## Core path

| Order | Resource | Type | Time | Use it for |
| --- | --- | --- | --- | --- |
| 1 | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) | Video series | ~3 h | Vectors, matrices, determinants, dot products, eigenvectors (6 parts) |
| 2 | [3Blue1Brown — Essence of Calculus](3blue1brown-calculus.md) | Video series | ~3 h | Derivatives, chain rule, integrals, and gradients |
| 3 | [3Blue1Brown — Neural Networks, Ch. 1–4](3blue1brown-neural-networks.md) | Video series, condensed | ~1 h | Weights, loss, gradient descent, backpropagation, and the calculus behind them |
| 4 | [StatQuest — Statistics Fundamentals](statquest-statistics-fundamentals.md) | Video series | Selected ~2–3 h | Distributions, expectation, variance, conditional probability, Bayes, maximum likelihood |
| 5 | [StatQuest — Machine Learning playlist picks](statquest-ml-math.md) | Video series | Selected ~1.5–2 h | Chain rule, gradient descent, SGD, cosine similarity, entropy, regularization |

## Core questions

- What does a dot product measure, and where does it appear in attention and linear layers?
- What is a linear transformation, and what do eigenvectors and eigenvalues represent?
- What is a derivative, and why does a gradient point in the direction of steepest increase?
- Where does the chain rule appear in backpropagation?
- What are weights and biases doing in a neuron, and what does the loss function measure?
- What does backpropagation propagate backward through the network?
- What is the difference between a probability distribution, an expectation, and a variance?
- How does Bayes' rule update a belief with new evidence?
- What does maximum likelihood estimate, and how does it relate to common loss functions?
- How does gradient descent update parameters, and how does stochastic gradient descent differ?
- What is entropy, and what does it measure in a model's predictions?
- How do L1 and L2 regularization differ, and why do they shrink weights?

## Related preparation

- [3Blue1Brown — Transformers and Attention](../llm-fundamentals/3blue1brown-transformers-and-attention.md)
  — applies these ideas to attention and Transformer blocks.
- [StatQuest](../modeling-classical-ml/statquest.md) — classical ML and statistics refreshers.
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [Interview preparation](../../notes/interview-preparation.md)
