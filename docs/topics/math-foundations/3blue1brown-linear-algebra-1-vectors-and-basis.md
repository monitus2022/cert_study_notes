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
combinations, spans, independence, bases, and coordinates. The video opens with three perspectives
on a vector: arrows from physics, ordered lists from computer science, and the mathematician's
abstract "anything you can add and scale" view, which is deferred to Part 6. The goal here is to make
"coordinates" mean something precise, because every later matrix calculation depends on a choice of
basis.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 1 | [Vectors](https://www.youtube.com/watch?v=fNk_zzaMoSs) | 9:52 | Vectors as arrows and as lists; addition and scaling |
| 2 | [Linear combinations, span, and basis vectors](https://www.youtube.com/watch?v=k7RM-ot2NWY) | 9:59 | Combinations, spans, independence, and coordinates |

## Vectors are arrows and lists

The video introduces three perspectives on a vector:

- **Geometrically**, it is an arrow with a length and a direction.
- **Algebraically**, it is an ordered list of numbers. In a chosen coordinate system, those numbers
  are the vector's coordinates in a basis.
- **Abstractly**, it is any object with a sensible notion of addition and scalar multiplication
  (the mathematician's view, developed in Part 6).

The video treats arrows and lists as equally valid and focuses on translating between them. In two
dimensions with the standard coordinates:

$$
\mathbf{v} = \begin{bmatrix} x \\ y \end{bmatrix}.
$$

The entries are not intrinsic to the arrow: Chapter 2 stresses that any numerical description of a
vector depends on an implicit choice of basis. The usual choice is the standard basis:

$$
\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad
\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.
$$

The videos call these basis vectors $\hat{\imath}$ and $\hat{\jmath}$; this page writes
$\mathbf{e}_1$ and $\mathbf{e}_2$ to emphasise that the basis is a choice. Linear algebra also
keeps vectors rooted at the origin, except when placing arrows tip to tail for addition.

The video describes a vector by its length and direction. In coordinates, the length (or norm) is
the Pythagorean distance from the origin:

$$
\|\mathbf{v}\| = \sqrt{x^2 + y^2}.
$$

For example, $\|(2, 1)\| = \sqrt{2^2 + 1^2} = \sqrt{5}$.

### Addition and scaling

Vector addition places arrows tip to tail; the video notes that this is "pretty much the only time"
vectors are allowed to stray from the origin. Scalar multiplication stretches, shrinks, or reverses
an arrow:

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

### Try vector addition

Move the sliders to change $\mathbf{u}$ and $\mathbf{w}$. The solid arrows are the two vectors; the
dark arrow is $\mathbf{u} + \mathbf{w}$. Dashed guides show the tip-to-tail construction.

<div class="la-explorer la-vector-explorer" data-vector-explorer>
  <div class="la-presets" role="group" aria-label="Example vector pairs">
    <button type="button" data-vec-preset="default" aria-pressed="true">Default</button>
    <button type="button" data-vec-preset="parallel" aria-pressed="false">Parallel</button>
    <button type="button" data-vec-preset="opposite" aria-pressed="false">Opposite</button>
  </div>
  <p class="la-hint">Drag the sliders. The readout updates the components, sum, dot product, and
  length.</p>
  <div class="la-layout">
    <div>
      <svg class="la-canvas" data-vec-svg viewBox="0 0 400 400" role="img" aria-label="Vector addition diagram for u and w."></svg>
      <div class="la-legend" aria-hidden="true">
        <span><span class="la-swatch e1"></span>u</span>
        <span><span class="la-swatch e2"></span>w</span>
        <span><span class="la-swatch v"></span>u + w</span>
        <span><span class="la-swatch orig"></span>tip-to-tail guides</span>
      </div>
    </div>
    <div class="la-controls">
      <label class="la-slider" for="vec-u1">
        <code>u₁</code>
        <input id="vec-u1" data-vec-input="u1" type="range" min="-2" max="2" step="0.5" value="2">
        <output data-vec-output="u1">2.0</output>
      </label>
      <label class="la-slider" for="vec-u2">
        <code>u₂</code>
        <input id="vec-u2" data-vec-input="u2" type="range" min="-2" max="2" step="0.5" value="1">
        <output data-vec-output="u2">1.0</output>
      </label>
      <label class="la-slider" for="vec-w1">
        <code>w₁</code>
        <input id="vec-w1" data-vec-input="w1" type="range" min="-2" max="2" step="0.5" value="-1">
        <output data-vec-output="w1">-1.0</output>
      </label>
      <label class="la-slider" for="vec-w2">
        <code>w₂</code>
        <input id="vec-w2" data-vec-input="w2" type="range" min="-2" max="2" step="0.5" value="2">
        <output data-vec-output="w2">2.0</output>
      </label>
      <p class="la-readout" data-vec-readout aria-live="polite"></p>
      <p class="la-note" data-vec-note></p>
    </div>
  </div>
  <p class="viz-caption">Illustrative vector addition. The components are hand-chosen; the dashed
  guides show <em>u</em> and <em>w</em> placed tip to tail.</p>
  <details class="la-fallback">
    <summary>Read the presets as a table</summary>
    <table>
      <thead>
        <tr><th>Preset</th><th>u</th><th>w</th><th>u + w</th><th>u · w</th></tr>
      </thead>
      <tbody>
        <tr><td>Default</td><td>(2, 1)</td><td>(-1, 2)</td><td>(1, 3)</td><td>0</td></tr>
        <tr><td>Parallel</td><td>(2, 1)</td><td>(1, 0.5)</td><td>(3, 1.5)</td><td>2.5</td></tr>
        <tr><td>Opposite</td><td>(2, 1)</td><td>(-2, -1)</td><td>(0, 0)</td><td>-5</td></tr>
      </tbody>
    </table>
  </details>
</div>

### Coordinates are not the vector

The arrow exists independently of the grid. The same arrow can have different coordinate lists in
different bases. Changing the basis does not move the vector; it changes the numbers used to
describe it.

This distinction matters in ML because a hidden-state vector can be written in many coordinate
systems. A projection, rotation, or change of representation gives new coordinates for the same
underlying point.

### Visual: the same arrow in two coordinate systems

<div class="la-figure is-coordinates">
  <svg viewBox="0 0 760 330" role="img" aria-label="The same vector v equals (4, 3.5) shown on a standard grid and on a skewed basis grid where its coordinates are (1.5, 1).">
    <g>
      <text x="70" y="24" class="la-figure-title">Standard basis: v = 4e₁ + 3.5e₂</text>
      <g class="la-figure-grid">
        <line x1="70" y1="110" x2="270" y2="110"/>
        <line x1="70" y1="150" x2="270" y2="150"/>
        <line x1="70" y1="190" x2="270" y2="190"/>
        <line x1="70" y1="230" x2="270" y2="230"/>
        <line x1="70" y1="270" x2="270" y2="270"/>
        <line x1="70" y1="110" x2="70" y2="270"/>
        <line x1="110" y1="110" x2="110" y2="270"/>
        <line x1="150" y1="110" x2="150" y2="270"/>
        <line x1="190" y1="110" x2="190" y2="270"/>
        <line x1="230" y1="110" x2="230" y2="270"/>
        <line x1="270" y1="110" x2="270" y2="270"/>
      </g>
      <line x1="70" y1="270" x2="290" y2="270" class="la-figure-axis"/>
      <line x1="70" y1="270" x2="70" y2="90" class="la-figure-axis"/>
      <line x1="230" y1="270" x2="230" y2="130" class="la-figure-dashed"/>
      <line x1="70" y1="130" x2="230" y2="130" class="la-figure-dashed"/>
      <line x1="70" y1="270" x2="230" y2="130" class="la-figure-vector is-value"/>
      <text x="236" y="126" class="la-figure-label">v = (4, 3.5)</text>
      <text x="150" y="286" class="la-figure-label">4e₁</text>
      <text x="78" y="148" class="la-figure-label">3.5e₂</text>
    </g>
    <g>
      <text x="450" y="24" class="la-figure-title">Basis B: same v, coordinates (1.5, 1)</text>
      <g class="la-figure-grid">
        <line x1="450" y1="270" x2="550" y2="70"/>
        <line x1="530" y1="230" x2="630" y2="30"/>
        <line x1="610" y1="190" x2="710" y2="-10"/>
        <line x1="450" y1="270" x2="690" y2="150"/>
        <line x1="490" y1="190" x2="730" y2="70"/>
        <line x1="530" y1="110" x2="770" y2="-10"/>
      </g>
      <line x1="450" y1="270" x2="706" y2="142" class="la-figure-axis"/>
      <line x1="450" y1="270" x2="550" y2="70" class="la-figure-axis"/>
      <line x1="450" y1="270" x2="530" y2="230" class="la-figure-vector"/>
      <line x1="450" y1="270" x2="490" y2="190" class="la-figure-vector alt"/>
      <line x1="450" y1="270" x2="570" y2="210" class="la-figure-dashed"/>
      <line x1="570" y1="210" x2="610" y2="130" class="la-figure-dashed"/>
      <line x1="490" y1="190" x2="610" y2="130" class="la-figure-dashed"/>
      <line x1="450" y1="270" x2="610" y2="130" class="la-figure-vector is-value"/>
      <text x="536" y="236" class="la-figure-label">b₁ = (2, 1)</text>
      <text x="496" y="184" class="la-figure-label">b₂ = (1, 2)</text>
      <text x="576" y="226" class="la-figure-label">1.5b₁</text>
      <text x="616" y="126" class="la-figure-label">v = (4, 3.5)</text>
    </g>
  </svg>
</div>

<p class="viz-caption">The same arrow <em>v</em> has coordinates (4, 3.5) in the standard basis and
(1.5, 1) in the basis B = {b₁, b₂}. The arrow does not move; only the grid used to label it
changes.</p>

## Linear combinations, span, and basis

A **linear combination** of vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ is any weighted sum

$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k.
$$

The weights $c_i$ are scalars. Fixing one scalar and varying the other makes the tip of the
combination trace a straight line, which is one way the video motivates the word *linear*. For
example:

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

One nonzero vector spans a line; two independent vectors in $\mathbb{R}^3$ span a flat plane through
the origin; adding a third vector off that plane reaches every point in $\mathbb{R}^3$. If all the
vectors are zero, the span is just the origin. When thinking about a whole collection of vectors,
the video often represents each vector by the point at its tip, so a span becomes a line, a plane,
or the whole space.

A set of vectors is **linearly dependent** when at least one vector is redundant: removing it does
not change the span, or equivalently some nonzero weights produce the zero vector. A set is
**linearly independent** if the only way to combine it to get the zero vector is to use all zero
weights:

$$
c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}
\quad \Longrightarrow \quad
c_1 = \cdots = c_k = 0.
$$

A **basis** is a linearly independent set whose span is the whole space.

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


## Video checkpoints

Official captions were checked against this page on 2026-12-20. These links point to where each idea
is developed in the videos.

| Topic | Video anchor |
| --- | --- |
| Three perspectives on a vector | [Ch. 1, 00:20](https://www.youtube.com/watch?v=fNk_zzaMoSs&t=20s) |
| Tip-to-tail addition and coordinate-wise addition | [Ch. 1, 04:48](https://www.youtube.com/watch?v=fNk_zzaMoSs&t=288s) |
| Scaling by a scalar | [Ch. 1, 06:54](https://www.youtube.com/watch?v=fNk_zzaMoSs&t=414s) |
| Coordinates depend on the chosen basis | [Ch. 2, 02:56](https://www.youtube.com/watch?v=k7RM-ot2NWY&t=176s) |
| Linear combinations and span | [Ch. 2, 03:02](https://www.youtube.com/watch?v=k7RM-ot2NWY&t=182s) |
| Spans in three dimensions | [Ch. 2, 06:36](https://www.youtube.com/watch?v=k7RM-ot2NWY&t=396s) |
| Dependence, independence, and basis | [Ch. 2, 08:30](https://www.youtube.com/watch?v=k7RM-ot2NWY&t=510s) |

## Check yourself

??? question "1. What is the difference between a vector and its coordinate list?"
    A vector is the geometric or abstract object — an arrow, a point, or an element of a vector
    space. Its coordinate list is the set of weights describing that vector in a chosen basis. The
    same vector can have different coordinate lists in different bases.

??? question "2. What is a linear combination, and what is the span of a set of vectors?"
    A linear combination is a weighted sum $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$. The span
    is the set of every vector obtainable this way: a line for one nonzero vector, a plane for two
    independent vectors, and so on.

??? question "3. What does linear independence mean, and why must a basis be both independent and spanning?"
    Linear independence means the only combination that produces the zero vector is the all-zero
    combination. A basis must span the space so every vector has a representation, and be
    independent so that representation is unique and contains no redundant direction.

??? question "4. Why is a basis not unique, and what stays the same when you change basis?"
    Many different sets of independent vectors can span the same space, so a basis is a choice.
    Changing basis rewrites coordinates and matrix entries, but the underlying vectors, linear
    relations, dimension, and geometric transformation do not change.

??? question "5. In the worked example, why are the coordinates $(1.5, 1)$ in the new basis but $(4, 3.5)$ in the standard basis?"
    Coordinates are the weights on the chosen basis vectors. In the standard basis
    $\mathbf{v} = 4\mathbf{e}_1 + 3.5\mathbf{e}_2$. In the new basis
    $\mathbf{v} = 1.5\mathbf{b}_1 + 1\mathbf{b}_2 = (3, 1.5) + (1, 2) = (4, 3.5)$. Both lists
    describe the same arrow.

??? question "6. Why can the zero vector never belong to a basis?"
    The combination $1\cdot\mathbf{0} = \mathbf{0}$ is a nontrivial combination giving zero, which
    violates linear independence. The zero vector also adds no new direction to the span.

??? question "7. What does dimension count, and why do two independent vectors span $\mathbb{R}^2$ but three vectors in $\mathbb{R}^2$ cannot form a basis?"
    Dimension is the number of vectors in any basis of the space, so $\mathbb{R}^2$ has dimension
    2. Two independent vectors in $\mathbb{R}^2$ span a 2D space and form a basis. A third vector
    in $\mathbb{R}^2$ must be a combination of them, so it is redundant rather than a new basis
    direction.

??? question "8. Give a concrete example of dependent features in a tabular dataset."
    A table with columns `price_usd` and `price_cents` has dependent features because
    `price_cents = 100 * price_usd`. Duplicate rows or a feature that is an exact sum of two other
    columns are also linearly dependent.


## Next

[Part 2 — Transformations and Composition](3blue1brown-linear-algebra-2-transformations.md) turns
vectors into transformations and shows why a matrix is defined by where it sends the basis vectors.
