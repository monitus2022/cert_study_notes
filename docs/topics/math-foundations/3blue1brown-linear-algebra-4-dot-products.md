# Part 4 — Dot Products and Duality

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 9 |
| **Length** | ~14 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

The dot product turns two vectors into a single number that measures alignment. The chapter also
explains **duality**: a linear map from vectors to numbers can always be written as a dot product
with some vector. That idea connects geometry to the row-by-vector products used in linear layers
and attention.

## Chapter

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 9 | [Dot products and duality](https://www.youtube.com/watch?v=LyGKycYT2v0) | 14:12 | Alignment, projection, and linear maps to numbers |

## The dot product measures alignment

For $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$:

$$
\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2
= \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta,
$$

where $\theta$ is the angle between the vectors. The sign tells you the relationship:

- **Positive:** the vectors point in broadly similar directions.
- **Zero:** the vectors are perpendicular.
- **Negative:** the vectors point in broadly opposite directions.

The algebraic form is easy to compute; the geometric form explains what the result means. Both are
the same quantity.

Some basic properties follow directly from the component formula:

- **Symmetry:** $\mathbf{u}\cdot\mathbf{v} = \mathbf{v}\cdot\mathbf{u}$.
- **Distributivity:** $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = \mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$.
- **Scaling:** $(c\mathbf{u})\cdot\mathbf{v} = c(\mathbf{u}\cdot\mathbf{v})$.
- **Length:** $\mathbf{u}\cdot\mathbf{u} = \|\mathbf{u}\|^2$.

The last property says that a vector's length squared is its dot product with itself, which is why
the norm is written $\|\mathbf{u}\| = \sqrt{\mathbf{u}\cdot\mathbf{u}}$.

Because $\cos\theta$ always lies between $-1$ and $1$, the geometry implies the **Cauchy–Schwarz
inequality**:

$$
|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|.
$$

Equality holds when the vectors point in the same or opposite directions. If either vector is the
zero vector, the dot product is zero and the angle is undefined; that boundary case does not change
the alignment interpretation for nonzero vectors.

## Worked example

For $\mathbf{u} = (2, 1)$ and $\mathbf{w} = (1, 2)$:

$$
\mathbf{u}\cdot\mathbf{w} = 2\cdot 1 + 1\cdot 2 = 4, \qquad
\|\mathbf{u}\| = \|\mathbf{w}\| = \sqrt{5}.
$$

Therefore

$$
\cos\theta = \frac{4}{\sqrt{5}\sqrt{5}} = \frac{4}{5} = 0.8,
\qquad \theta \approx 36.9^\circ.
$$

The positive value says the vectors point in similar directions, but they are not identical: the
angle is not zero.

## Projection

The dot product also gives the length of the projection of one vector onto another. If
$\mathbf{w}$ is a unit vector, then $\mathbf{u}\cdot\mathbf{w}$ is the signed length of the
projection of $\mathbf{u}$ onto the line through $\mathbf{w}$.

For a non-unit vector $\mathbf{w}$, divide by its length to get the scalar projection:

$$
\text{scalar projection of } \mathbf{u} \text{ onto } \mathbf{w}
= \frac{\mathbf{u}\cdot\mathbf{w}}{\|\mathbf{w}\|}.
$$

The projected vector itself points along $\mathbf{w}$ and has that signed length, so

$$
\operatorname{proj}_{\mathbf{w}}(\mathbf{u})
= \frac{\mathbf{u}\cdot\mathbf{w}}{\|\mathbf{w}\|^2}\,\mathbf{w}.
$$

### Worked projection

Project $\mathbf{u} = (2, 1)$ onto $\mathbf{w} = (1, 2)$:

$$
\mathbf{u}\cdot\mathbf{w} = 4, \qquad
\|\mathbf{w}\|^2 = 1^2 + 2^2 = 5,
$$

$$
\operatorname{proj}_{\mathbf{w}}(\mathbf{u})
= \frac{4}{5}\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= \begin{bmatrix} 0.8 \\ 1.6 \end{bmatrix}.
$$

The scalar projection length is $4/\sqrt{5} \approx 1.789$. The leftover vector is orthogonal to
$\mathbf{w}$:

$$
\mathbf{u} - \operatorname{proj}_{\mathbf{w}}(\mathbf{u})
= (1.2, -0.6), \qquad
(1.2, -0.6)\cdot(1, 2) = 1.2 - 1.2 = 0.
$$

So any vector splits into a component parallel to $\mathbf{w}$ and a component perpendicular to
$\mathbf{w}$. In ML, projecting embeddings onto a direction (for example, a concept direction) is
the same geometric operation.

## Visual: two vectors and their angle

<div class="la-figure is-dot">
  <svg viewBox="0 0 360 260" role="img" aria-label="Vectors u equals (2, 1) and w equals (1, 2) with an angle of about 36.9 degrees between them.">
    <g transform="translate(60,200)">
      <line x1="0" y1="0" x2="260" y2="0" class="la-figure-axis"/>
      <line x1="0" y1="0" x2="0" y2="-180" class="la-figure-axis"/>
      <line x1="0" y1="0" x2="120" y2="-60" class="la-figure-vector"/>
      <line x1="0" y1="0" x2="60" y2="-120" class="la-figure-vector alt"/>
      <path d="M 44.7 -22.4 A 50 50 0 0 0 22.4 -44.7" class="la-figure-arc"/>
      <text x="124" y="-64" class="la-figure-label">u = (2, 1)</text>
      <text x="64" y="-128" class="la-figure-label">w = (1, 2)</text>
      <text x="52" y="-48" class="la-figure-label">θ ≈ 36.9°</text>
    </g>
  </svg>
</div>

<p class="viz-caption">The two vectors have the same length but different directions. Their dot
product is positive because the angle is less than 90°. The arc marks the angle used in
cosine.</p>

## Duality: a linear map to numbers is a dot product

A linear map from vectors to numbers takes a vector and returns a scalar while preserving addition
and scaling. For a row vector $\mathbf{w} = (a, b)$ and column input $\mathbf{x} = (x, y)$:

$$
\mathbf{w}\cdot\mathbf{x} = ax + by.
$$

The chapter's **duality** insight is that every linear map from $\mathbb{R}^2$ to $\mathbb{R}$ has
this form. To see why, write any input in the standard basis:

$$
\mathbf{x} = x\mathbf{e}_1 + y\mathbf{e}_2.
$$

If $L$ is linear, then

$$
L(\mathbf{x}) = xL(\mathbf{e}_1) + yL(\mathbf{e}_2) = ax + by,
$$

where $a = L(\mathbf{e}_1)$ and $b = L(\mathbf{e}_2)$. So the linear map is completely determined by
the two numbers it assigns to the basis vectors, and those numbers become the components of a
vector $\mathbf{w} = (a, b)$. Applying the map is the same as taking the dot product with
$\mathbf{w}$.

Geometrically, the dot product with $\mathbf{w}$ measures how much of $\mathbf{x}$ lies along
$\mathbf{w}$:

$$
\mathbf{w}\cdot\mathbf{x} = \|\mathbf{w}\| \cdot
(\text{signed projection of } \mathbf{x} \text{ onto } \mathbf{w}).
$$

If $\mathbf{w}$ is a unit vector, the dot product is exactly the signed projection. If $\|\mathbf{w}\| = 2$,
the map doubles the projection. Changing the length of $\mathbf{w}$ scales the linear map; changing
its direction changes which direction the map measures.

### Rows of a matrix are dot products

Stacking several linear maps to numbers gives a matrix. A row of a matrix $\mathbf{w}^\top$ paired
with an input vector computes a dot product:

$$
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix}
2x + y \\
x + 2y
\end{bmatrix}
=
\begin{bmatrix}
(2, 1)\cdot(x, y) \\
(1, 2)\cdot(x, y)
\end{bmatrix}.
$$

In a linear layer, each output component is a weighted sum of the inputs; that is exactly a dot
product between a weight row and the input vector. Duality is the geometric reason rows and columns
describe the same matrix from two complementary viewpoints.

## Cosine similarity and attention

Cosine similarity is the dot product after normalising both vectors to unit length:

$$
\cos(\mathbf{u}, \mathbf{v})
= \frac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\,\|\mathbf{v}\|}.
$$

It ranges from $-1$ to $1$ and removes the effect of vector length. If you want similarity to depend
only on direction, use cosine similarity; if you use the raw dot product, longer vectors get larger
scores.

In a Transformer, each attention score compares a query vector with a key vector through a dot
product, $q_i \cdot k_j$. The standard implementation also divides by $\sqrt{d_k}$ before the
softmax; that scaling is a separate numerical detail covered in the
[Attention Is All You Need deep dive](../llm-fundamentals/attention-is-all-you-need.md).

A tiny illustrative score calculation: with $q = (2, 1)$, key $k_1 = (1, 2)$, and key
$k_2 = (-1, 1)$:

$$
q\cdot k_1 = 2(1) + 1(2) = 4, \qquad
q\cdot k_2 = 2(-1) + 1(1) = -1.
$$

So $k_1$ aligns more strongly with the query's direction than $k_2$. These scores are hand-chosen,
not extracted from a trained model.

## Why it matters in ML

- **Attention.** Query-key dot products decide how much context each token reads.
- **Embedding similarity.** Semantic search and recommendation rank items by dot product or cosine
  similarity.
- **Linear layers.** Each neuron computes a weighted sum, which is a dot product with its weight
  vector plus a bias.
- **Direction versus magnitude.** Normalising a vector changes its dot products, so whether you
  normalise embeddings before retrieval changes what "similar" means.
- **Projections.** Removing a direction from an activation or embedding is a projection calculation
  built from dot products.

## Common pitfalls

- **"Dot product is cosine similarity."** Only after normalising both vectors; raw dot products
  increase with vector length.
- **"Orthogonal means independent for every set of vectors."** Nonzero orthogonal vectors are
  always linearly independent, but independent vectors do not have to be orthogonal.
- **"A negative dot product means the vectors are wrong or unrelated."** It means the angle is
  greater than 90°; the directions point apart, which can be meaningful (for example, opposite
  sentiment directions).
- **"Duality is a different kind of multiplication."** It is the same dot product viewed as a
  linear map to numbers.
- **"Scaling by $\sqrt{d_k}$ is part of the dot product's definition."** It is an implementation
  choice for keeping attention scores from growing with dimension.

## Check yourself

1. What does $\mathbf{u}\cdot\mathbf{v}$ measure, and what do positive, zero, and negative values
   mean?
2. How does the angle formula produce cosine similarity?
3. What is the projection interpretation of the dot product when one vector is a unit vector?
4. How do you compute $\operatorname{proj}_{\mathbf{w}}(\mathbf{u})$ for non-unit $\mathbf{w}$?
5. What does duality say about a linear map from $\mathbb{R}^2$ to $\mathbb{R}$, and how does
   linearity determine its two coefficients?
6. Why is a dot product not the same as cosine similarity unless the vectors are normalised?
7. How can a matrix-vector product be read as a stack of dot products?
8. Where does a dot product appear in scaled dot-product attention, and why is the scale factor
   applied separately?

## Next

[Part 5 — Change of Basis and Eigenvectors](3blue1brown-linear-algebra-5-eigenvectors.md) uses the
same geometry to study coordinate changes and directions that only stretch.
