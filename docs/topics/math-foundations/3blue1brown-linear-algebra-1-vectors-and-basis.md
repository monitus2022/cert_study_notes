# Part 1 — Vectors and Basis

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 1–2 |
| **Length** | ~20 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

The first two chapters establish the objects the rest of the series moves around: vectors, linear
combinations, spans, independence, bases, and coordinates. The goal is to make "coordinates" mean
something precise, because every later matrix calculation depends on a choice of basis.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 1 | [Vectors](https://www.youtube.com/watch?v=fNk_zzaMoSs) | 9:52 | Vectors as arrows and as lists; addition and scaling |
| 2 | [Linear combinations, span, and basis vectors](https://www.youtube.com/watch?v=k7RM-ot2NWY) | 9:59 | Combinations, spans, independence, and coordinates |

## Vectors are arrows and lists

A vector has two equivalent pictures:

- **Geometrically**, it is an arrow with a length and a direction.
- **Algebraically**, it is a list of coordinates in a chosen basis.

In two dimensions with the standard coordinates:

$$
\mathbf{v} = \begin{bmatrix} x \\ y \end{bmatrix}.
$$

The list is not the vector itself; it is the vector's coordinates **in a chosen basis**. The usual
choice is the standard basis:

$$
\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad
\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.
$$

The length (or norm) of a vector is the Pythagorean distance from the origin:

$$
\|\mathbf{v}\| = \sqrt{x^2 + y^2}.
$$

For example, $\|(2, 1)\| = \sqrt{2^2 + 1^2} = \sqrt{5}$.

### Addition and scaling

Vector addition places arrows tip to tail, and scalar multiplication stretches or flips an arrow:

$$
\begin{bmatrix} x_1 \\ y_1 \end{bmatrix} +
\begin{bmatrix} x_2 \\ y_2 \end{bmatrix}
= \begin{bmatrix} x_1 + x_2 \\ y_1 + y_2 \end{bmatrix}, \qquad
c\begin{bmatrix} x \\ y \end{bmatrix}
= \begin{bmatrix} cx \\ cy \end{bmatrix}.
$$

For $\mathbf{u} = (2, 1)$ and $\mathbf{w} = (-1, 2)$:

$$
\mathbf{u} + \mathbf{w} = (2 - 1,\; 1 + 2) = (1, 3),
$$

$$
2\mathbf{u} = (4, 2), \qquad
1.5\mathbf{u} - \mathbf{w}
= (3, 1.5) - (-1, 2)
= (4, -0.5).
$$

Subtraction is addition of a negated vector: $\mathbf{u} - \mathbf{w} = \mathbf{u} + (-1)\mathbf{w}$.
The zero vector $(0, 0)$ has length zero and plays the role of "no displacement."

### Coordinates are not the vector

The arrow exists independently of the grid. The same arrow can have different coordinate lists in
different bases. Changing the basis does not move the vector; it changes the numbers used to
describe it.

This distinction matters in ML because a hidden-state vector can be written in many coordinate
systems. A projection, rotation, or change of representation gives new coordinates for the same
underlying point.

## Linear combinations, span, and basis

A **linear combination** of vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ is any weighted sum

$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k.
$$

The weights $c_i$ are scalars. For example:

$$
2\begin{bmatrix} 1 \\ 0 \end{bmatrix} -
3\begin{bmatrix} 0 \\ 1 \end{bmatrix}
= \begin{bmatrix} 2 \\ -3 \end{bmatrix}.
$$

The **span** of a set of vectors is the set of every vector you can build as a linear combination
of them:

$$
\operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}
= \left\{ c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k : c_i \in \mathbb{R} \right\}.
$$

A set of vectors is **linearly independent** if the only way to combine them to get the zero vector
is to use all zero weights:

$$
c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}
\quad \Longrightarrow \quad
c_1 = \cdots = c_k = 0.
$$

If some nonzero weights also produce zero, the set is **linearly dependent**: at least one vector
can be written using the others. A **basis** is a linearly independent set whose span is the whole
space.

### Why a basis gives unique coordinates

Suppose a basis $\{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ spans the space, and a vector $\mathbf{v}$ has
two representations:

$$
\mathbf{v} = \sum_i c_i\mathbf{b}_i = \sum_i d_i\mathbf{b}_i.
$$

Subtracting gives $\sum_i (c_i - d_i)\mathbf{b}_i = \mathbf{0}$. Linear independence forces every
$c_i - d_i = 0$, so $c_i = d_i$ for all $i$. Span guarantees the representation exists; independence
guarantees it is unique. That is why we can speak of "the coordinates of $\mathbf{v}$ in this
basis."

### Independent versus dependent

Consider three sets in $\mathbb{R}^2$:

- $\{\mathbf{e}_1, \mathbf{e}_2\}$ is independent and spans $\mathbb{R}^2$, so it is a basis.
- $\{(1, 1), (2, 2)\}$ is dependent because $(2, 2) = 2(1, 1)$. It spans only the line along
  $(1, 1)$.
- $\{(1, 0), (0, 1), (1, 1)\}$ spans $\mathbb{R}^2$ but is dependent because
  $(1, 1) = (1, 0) + (0, 1)$. Three vectors cannot be a basis of a two-dimensional space.

The zero vector is never part of a basis: the combination $1\cdot\mathbf{0} = \mathbf{0}$ already
gives a nontrivial dependence.

### Visual: what a span looks like

```mermaid
flowchart LR
    A["One vector"] --> B["Span: a line"]
    C["Two independent vectors"] --> D["Span: the whole plane"]
    E["Two dependent vectors"] --> F["Span: the same line"]
    B --> G["Not a basis of R²"]
    F --> G
    D --> H["A basis of R²"]
```

<p class="viz-caption">One nonzero vector spans a line. Two independent vectors span the plane. Two
dependent vectors lie on the same line, so they add no new direction and cannot form a basis of the
plane.</p>

## Worked example: coordinates in a different basis

Take the basis vectors

$$
\mathbf{b}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad
\mathbf{b}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.
$$

They are independent because $\det\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix} = 4 - 1 = 3 \ne 0$.
We want the coordinates of $\mathbf{v} = (4, 3.5)$ in this basis, so solve

$$
c_1\begin{bmatrix} 2 \\ 1 \end{bmatrix} +
c_2\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= \begin{bmatrix} 4 \\ 3.5 \end{bmatrix}.
$$

That is the two-equation system

$$
2c_1 + c_2 = 4, \qquad c_1 + 2c_2 = 3.5.
$$

From the first equation, $c_2 = 4 - 2c_1$. Substitute into the second:

$$
c_1 + 2(4 - 2c_1) = 3.5
\quad\Longrightarrow\quad
c_1 + 8 - 4c_1 = 3.5
\quad\Longrightarrow\quad
-3c_1 = -4.5,
$$

so $c_1 = 1.5$ and $c_2 = 4 - 2(1.5) = 1$. Therefore

$$
\mathbf{v} = 1.5\mathbf{b}_1 + 1\mathbf{b}_2
= 1.5\begin{bmatrix} 2 \\ 1 \end{bmatrix} +
\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= \begin{bmatrix} 4 \\ 3.5 \end{bmatrix}.
$$

In the standard basis its coordinates are $(4, 3.5)$. In the basis
$\{\mathbf{b}_1, \mathbf{b}_2\}$ its coordinates are $(1.5, 1)$. Both describe the same arrow.

### The same calculation with a matrix

Put the basis vectors as columns of a matrix $P$:

$$
P = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
P^{-1} = \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}.
$$

A coordinate vector $\mathbf{c} = (c_1, c_2)$ becomes $P\mathbf{c}$ in the standard basis.
Going the other way gives

$$
\mathbf{c} = P^{-1}\mathbf{v}
= \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}
\begin{bmatrix} 4 \\ 3.5 \end{bmatrix}
= \begin{bmatrix} 1.5 \\ 1 \end{bmatrix}.
$$

This is an early preview of Parts 2 and 5: a basis is a matrix of columns, and converting between
coordinate systems uses a matrix and its inverse.

### Visual: a linear combination of two basis vectors

<div class="la-figure">
  <svg viewBox="0 0 420 280" role="img" aria-label="Basis vectors b1 equals (2, 1) and b2 equals (1, 2), with v equals (4, 3.5) shown as 1.5 times b1 plus b2.">
    <g transform="translate(60,220)">
      <line x1="0" y1="0" x2="320" y2="0" class="la-figure-axis"/>
      <line x1="0" y1="0" x2="0" y2="-190" class="la-figure-axis"/>
      <line x1="0" y1="0" x2="135" y2="-67.5" class="la-figure-dashed"/>
      <line x1="135" y1="-67.5" x2="180" y2="-157.5" class="la-figure-dashed"/>
      <line x1="45" y1="-90" x2="180" y2="-157.5" class="la-figure-dashed"/>
      <line x1="0" y1="0" x2="90" y2="-45" class="la-figure-vector"/>
      <line x1="0" y1="0" x2="45" y2="-90" class="la-figure-vector alt"/>
      <line x1="0" y1="0" x2="180" y2="-157.5" class="la-figure-vector is-value"/>
      <text x="96" y="-46" class="la-figure-label">b₁ = (2, 1)</text>
      <text x="48" y="-98" class="la-figure-label">b₂ = (1, 2)</text>
      <text x="142" y="-70" class="la-figure-label">1.5 b₁</text>
      <text x="188" y="-162" class="la-figure-label">v = (4, 3.5)</text>
    </g>
  </svg>
</div>

<p class="viz-caption">The dark arrow <em>v</em> is the diagonal of the parallelogram formed by
1.5 times <em>b₁</em> and one copy of <em>b₂</em>. The dashed guides show the two contributions
meeting at the tip of <em>v</em>.</p>

## Dependence, redundancy, and dimension

Linear dependence is another name for redundancy. If data columns are linearly dependent, at least
one column is a combination of the others and contributes no new direction. For example:

- Duplicate features are dependent.
- A feature that is always twice another feature is dependent on it.
- A constant feature plus several features that sum to a constant create dependence when an
  intercept column of ones is included in the feature matrix.

A basis is the smallest spanning set, and every basis of the same space has the same number of
vectors. That number is the **dimension** of the space. $\mathbb{R}^2$ has dimension 2;
$\mathbb{R}^n$ has dimension $n$.

The standard basis is convenient, not special. A non-orthogonal pair such as
$\mathbf{b}_1 = (2, 1)$ and $\mathbf{b}_2 = (1, 2)$ is a perfectly valid basis of $\mathbb{R}^2$
because the vectors are independent and span the plane:

$$
\mathbf{b}_1 \cdot \mathbf{b}_2 = 2\cdot 1 + 1\cdot 2 = 4 \ne 0.
$$

Orthogonality is a helpful property for some algorithms, but it is not part of the definition of a
basis.

## Why it matters in ML

- **Features and embeddings are vectors.** Their coordinate lists depend on the chosen
  representation, preprocessing, or embedding space.
- **Linear combinations are everywhere.** A linear layer output is a weighted sum of its input
  features or of the columns of its weight matrix.
- **Redundancy hurts.** Collinear or duplicate features create dependence, which later shows up as
  low rank and unstable coefficients in linear models.
- **Projection is a change of representation.** PCA and other projections rewrite data in a new
  basis chosen for a useful property, such as capturing variance.

## Common pitfalls

- **"The vector is the list of numbers."** The list depends on the basis; the arrow does not.
- **"Any two vectors in 2D form a basis."** Only if they are independent. Two vectors along the same
  line span only that line.
- **"A basis must be orthogonal."** Orthogonality is convenient, not required.
- **"More vectors is better."** Adding a dependent vector adds no new direction; a basis of
  $\mathbb{R}^2$ has exactly two vectors.
- **"Zero vector is part of every space, so it can be in a basis."** It belongs to every vector
  space, but it can never be a basis vector because it creates an immediate dependence.

## Check yourself

1. What is the difference between a vector and its coordinate list?
2. What is a linear combination, and what is the span of a set of vectors?
3. What does linear independence mean, and why must a basis be both independent and spanning?
4. Why is a basis not unique, and what stays the same when you change basis?
5. In the worked example, why are the coordinates $(1.5, 1)$ in the new basis but $(4, 3.5)$ in
   the standard basis?
6. Why can the zero vector never belong to a basis?
7. What does dimension count, and why do two independent vectors span $\mathbb{R}^2$ but three
   vectors in $\mathbb{R}^2$ cannot form a basis?
8. Give a concrete example of dependent features in a tabular dataset.

## Next

[Part 2 — Transformations and Composition](3blue1brown-linear-algebra-2-transformations.md) turns
vectors into transformations and shows why a matrix is defined by where it sends the basis vectors.
