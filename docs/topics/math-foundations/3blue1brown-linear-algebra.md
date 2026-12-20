# 3Blue1Brown — Essence of Linear Algebra

| Field | Value |
| --- | --- |
| **Source** | [Essence of Linear Algebra playlist](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) · 16 chapters |
| **Type** | Video series |
| **Provider** | 3Blue1Brown (Grant Sanderson) |
| **Length** | ~3 h total · ~2 h 10 min for Parts 1–5 |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## Why this series is useful

This series builds the geometric picture behind the linear algebra used throughout machine
learning. A vector is not just a list of numbers; it is an arrow with a direction and magnitude. A
matrix is not just a grid of numbers; it is a **linear transformation** that moves space. Those two
ideas make the equations in later topics easier to read:

- Token embeddings and feature vectors are vectors in a high-dimensional space.
- Linear layers and projection matrices stretch, rotate, and mix those vectors.
- Attention scores and cosine similarity come from dot products.
- Determinants, inverses, rank, and null spaces explain when a linear system loses information.
- Change of basis and eigenvectors explain PCA, stability, and repeated transformations.

The videos are visual and intuition-first. They are the right starting point for the geometry, not a
replacement for a proof-based or numerical linear algebra course.

## Series map

| Part | Chapters | Length | Focus |
| --- | --- | --- | --- |
| [Part 1 — Vectors and Basis](3blue1brown-linear-algebra-1-vectors-and-basis.md) | 1–2 | ~20 min | Vectors, linear combinations, span, independence, basis |
| [Part 2 — Transformations and Composition](3blue1brown-linear-algebra-2-transformations.md) | 3–5, 8 | ~30 min | Matrices as maps, composition, 3D, rectangular maps |
| [Part 3 — Determinants, Inverses, and Rank](3blue1brown-linear-algebra-3-determinants-and-rank.md) | 6–7 | ~22 min | Area scaling, invertibility, column space, null space |
| [Part 4 — Dot Products and Duality](3blue1brown-linear-algebra-4-dot-products.md) | 9 | ~14 min | Alignment, projection, linear maps to numbers |
| [Part 5 — Change of Basis and Eigenvectors](3blue1brown-linear-algebra-5-eigenvectors.md) | 13–15 | ~43 min | Coordinate changes, eigenvectors, eigenvalues, diagonalisation |
| [Part 6 — Abstract Spaces and Geometry Extras](3blue1brown-linear-algebra-6-abstract-spaces.md) | 10–12, 16 | ~51 min | Cross products, Cramer's rule, general vector spaces |

Each part page includes a **Video checkpoints** table that links its main claims to timestamps in
the official captions, so you can check the notes against the source.

## The big picture

```mermaid
flowchart LR
    P1["Part 1<br/>Vectors and basis"] --> P2["Part 2<br/>Transformations and composition"]
    P2 --> P3["Part 3<br/>Determinants and rank"]
    P2 --> P4["Part 4<br/>Dot products"]
    P2 --> P5["Part 5<br/>Change of basis and eigenvectors"]
    P3 --> P6["Part 6<br/>Abstract spaces and geometry extras"]
    P4 --> P6
    P5 --> P6
    P4 --> ML1["Embeddings, similarity,<br/>attention scores"]
    P2 --> ML2["Linear layers and<br/>projections"]
    P5 --> ML3["PCA, stability,<br/>low-rank structure"]
```

<p class="viz-caption">The first three parts build the core geometry. Parts 4 and 5 add the dot
product and eigenvector tools that show up most often in applied ML. Part 6 collects the optional
geometry chapters and the abstract definition of a vector space.</p>

## How to use the series

- **Start with Parts 1–3.** They explain vectors, matrices as transformations, and when a
  transformation loses information.
- **Then read Parts 4 and 5.** Dot products connect to similarity and attention; eigenvectors
  connect to PCA and stability.
- **Treat Part 6 as optional.** Chapters 10–12 are geometry extras. Chapter 16 is useful if you
  want the general definition of a vector space and the notation used in more advanced material.
- **If you are short on time,** read Parts 1–3 and Part 5, then use Part 4 as a reference when you
  meet attention or cosine similarity.

## What this series simplifies

The visual explanations are deliberately selective. Keep these gaps in mind:

- **Dimensions are small.** The animation grid is 2D or 3D. Real models use hundreds or thousands
  of dimensions; the geometry still applies, but you cannot picture it directly.
- **No numerical linear algebra.** It does not cover floating-point error, condition numbers, LU
  or QR factorisation, SVD, iterative solvers, or sparse and GPU implementations.
- **Proof-light.** Definitions and theorems are motivated geometrically rather than proved
  formally. Use a standard linear algebra text if you need proofs and exercises.
- **Limited computation.** It does not cover matrix calculus, automatic differentiation,
  probability and statistics, or optimisation; those are separate items in this topic.
- **ML applications are not the focus.** The series teaches the mathematics; the connections in the
  part pages are bridges to apply yourself.
- **Eigenvectors are not the whole story.** PCA and SVD are not derived here. You will still need
  covariance matrices, singular values, and numerical methods when you use them.

## Check yourself across the series

1. Why is a matrix completely described by where it sends the basis vectors?
2. What do the determinant, rank, and null space each say about whether a transformation loses
   information?
3. When you compute $BA$, which transformation acts first, and why does order matter?
4. How does the dot product connect vector alignment to cosine similarity and attention scores?
5. Why can the same transformation have different matrices in different bases?
6. What does $A\mathbf{v} = \lambda\mathbf{v}$ mean geometrically, and why are eigenvectors useful?

## Related notes and sources

- [Math Foundations](index.md) — the topic hub and the rest of the core path.
- [Part 1 — Vectors and Basis](3blue1brown-linear-algebra-1-vectors-and-basis.md)
- [Part 2 — Transformations and Composition](3blue1brown-linear-algebra-2-transformations.md)
- [Part 3 — Determinants, Inverses, and Rank](3blue1brown-linear-algebra-3-determinants-and-rank.md)
- [Part 4 — Dot Products and Duality](3blue1brown-linear-algebra-4-dot-products.md)
- [Part 5 — Change of Basis and Eigenvectors](3blue1brown-linear-algebra-5-eigenvectors.md)
- [Part 6 — Abstract Spaces and Geometry Extras](3blue1brown-linear-algebra-6-abstract-spaces.md)
- [3Blue1Brown — Neural Networks, Ch. 1–4](3blue1brown-neural-networks.md) — uses matrices,
  dot products, and the chain rule inside gradient descent and backpropagation.
- [3Blue1Brown — Transformers and Attention](../llm-fundamentals/3blue1brown-transformers-and-attention.md)
  — embeddings, attention, and residual streams in the Transformer setting.
- [Attention Is All You Need](../llm-fundamentals/attention-is-all-you-need.md) — worked shapes and
  scaled dot-product attention.
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [Interview preparation](../../notes/interview-preparation.md)
