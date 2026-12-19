# Part 6 — Abstract Spaces and Geometry Extras

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 10–12, 16 |
| **Length** | ~51 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

This part collects the chapters that are useful but less central to applied LLM engineering: cross
products, Cramer's rule, and the abstract definition of a vector space. Chapters 10–12 are geometry
extras. Chapter 16 is the conceptual payoff: vectors do not have to be arrows or lists of numbers.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 10 | [Cross products](https://www.youtube.com/watch?v=eu6i7WJeinw) | 8:54 | A perpendicular vector whose length is a parallelogram area |
| 11 | [Cross products in the light of linear transformations](https://www.youtube.com/watch?v=BaM7OCEm3G0) | 13:10 | The cross product and determinant as the same volume idea |
| 12 | [Cramer's rule, explained geometrically](https://www.youtube.com/watch?v=jBsC34PxzoM) | 12:12 | Solving linear systems geometrically with determinants |
| 16 | [Abstract vector spaces](https://www.youtube.com/watch?v=TgKwz5Ikpc8) | 16:46 | Vectors as functions, matrices, or anything obeying the rules |

## Cross products

The cross product takes two vectors in three dimensions and returns a third vector perpendicular to
both:

$$
\mathbf{u}\times\mathbf{v} =
\begin{bmatrix}
u_2v_3 - u_3v_2 \\
u_3v_1 - u_1v_3 \\
u_1v_2 - u_2v_1
\end{bmatrix}.
$$

Its magnitude equals the area of the parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$:

$$
\|\mathbf{u}\times\mathbf{v}\|
= \|\mathbf{u}\|\,\|\mathbf{v}\|\sin\theta,
$$

where $\theta$ is the angle between them. The direction follows the right-hand rule. Notice the
similarity to the dot product's $\cos\theta$ form: dot product measures alignment, cross product
measures perpendicular area.

The cross product has several useful properties:

- **Orthogonality:** $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{u} = 0$ and
  $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{v} = 0$.
- **Anti-commutativity:** $\mathbf{v}\times\mathbf{u} = -(\mathbf{u}\times\mathbf{v})$.
- **Self-product:** $\mathbf{u}\times\mathbf{u} = \mathbf{0}$.
- **Zero area:** $\mathbf{u}\times\mathbf{v} = \mathbf{0}$ when the vectors are parallel.

### Worked cross products

For the standard basis vectors:

$$
\mathbf{e}_1\times\mathbf{e}_2 = \mathbf{e}_3,
\qquad
\mathbf{e}_2\times\mathbf{e}_3 = \mathbf{e}_1,
\qquad
\mathbf{e}_3\times\mathbf{e}_1 = \mathbf{e}_2.
$$

Using the formula directly confirms the first one:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}
\times
\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}
=
\begin{bmatrix}
0\cdot 0 - 0\cdot 1 \\
0\cdot 0 - 1\cdot 0 \\
1\cdot 1 - 0\cdot 0
\end{bmatrix}
=
\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}.
$$

For $\mathbf{u} = (2, 0, 0)$ and $\mathbf{v} = (0, 3, 0)$:

$$
\mathbf{u}\times\mathbf{v}
= \begin{bmatrix} 0 \\ 0 \\ 2\cdot 3 \end{bmatrix}
= \begin{bmatrix} 0 \\ 0 \\ 6 \end{bmatrix}.
$$

The parallelogram has side lengths 2 and 3 with a right angle, so its area is 6; the cross product
is a vector of length 6 pointing along the z-axis.

## Determinants and signed volume

Chapter 11 connects the cross product to the determinant. The **scalar triple product** of three
vectors is

$$
(\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}
= \det\begin{bmatrix}
u_1 & v_1 & w_1 \\
u_2 & v_2 & w_2 \\
u_3 & v_3 & w_3
\end{bmatrix}.
$$

Its absolute value is the volume of the parallelepiped formed by the three vectors, and its sign
records orientation. For the standard basis,
$(\mathbf{e}_1\times\mathbf{e}_2)\cdot\mathbf{e}_3 = 1$, matching $\det(I) = 1$.

The determinant is therefore not only "area/volume scaling" but also a compact way to encode
orientation and collapse:

- $\det = 0$: the vectors are linearly dependent and the volume collapses to zero.
- $|\det| = 1$: volume is preserved (rotations, reflections, shears with unit determinant).
- $|\det| > 1$: volume expands; $|\det| < 1$: volume contracts.
- A negative determinant reverses orientation while keeping the volume scale equal to $|\det|$.

This is the same determinant from Part 3, now viewed through the cross product.

## Cramer's rule

For a linear system $A\mathbf{x} = \mathbf{b}$ with $\det(A) \ne 0$, Cramer's rule writes each
coordinate as a ratio of determinants:

$$
x_i = \frac{\det(A_i)}{\det(A)},
$$

where $A_i$ is $A$ with column $i$ replaced by $\mathbf{b}$. Chapter 12 derives this geometrically
from areas and determinants.

### Worked Cramer's rule

Solve the system from Part 3:

$$
2x + y = 5, \qquad x + 2y = 4.
$$

The coefficient matrix has determinant

$$
\det(A) = \det\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix} = 3.
$$

Replace the first column with $\mathbf{b} = (5, 4)$:

$$
A_1 = \begin{bmatrix} 5 & 1 \\ 4 & 2 \end{bmatrix},
\qquad \det(A_1) = 10 - 4 = 6,
\qquad x = \frac{6}{3} = 2.
$$

Replace the second column with $\mathbf{b}$:

$$
A_2 = \begin{bmatrix} 2 & 5 \\ 1 & 4 \end{bmatrix},
\qquad \det(A_2) = 8 - 5 = 3,
\qquad y = \frac{3}{3} = 1.
$$

The solution is $(2, 1)$, matching the inverse calculation. Cramer's rule is valuable for seeing
the geometry and for small symbolic systems, but practical numerical solvers usually use
elimination or factorisation because computing many determinants is expensive and can be
numerically less stable.

## Abstract vector spaces

Chapter 16 asks what a vector really is. The answer is a set of objects that can be added and
scaled while obeying the usual rules.

A real **vector space** is a set $V$ with two operations, vector addition and scalar multiplication
by real numbers, satisfying:

| Rule | Statement |
| --- | --- |
| Closure under addition | $\mathbf{u} + \mathbf{v} \in V$ for all $\mathbf{u}, \mathbf{v} \in V$ |
| Closure under scaling | $c\mathbf{u} \in V$ for all $c \in \mathbb{R}$ and $\mathbf{u} \in V$ |
| Commutativity | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| Associativity | $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ |
| Zero vector | There is $\mathbf{0} \in V$ with $\mathbf{u} + \mathbf{0} = \mathbf{u}$ |
| Additive inverses | For each $\mathbf{u}$, there is $-\mathbf{u}$ with $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$ |
| Scalar compatibility | $(cd)\mathbf{u} = c(d\mathbf{u})$ and $1\mathbf{u} = \mathbf{u}$ |
| Distributivity | $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$ and $(c+d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$ |

The scalars are usually real numbers in ML, though complex and other scalar fields are also used.
What matters is that every object in the set can be combined according to the same rules.

### Examples and non-examples

Examples of real vector spaces:

- Arrows in the plane or in three-dimensional space, with coordinate-wise addition and scaling.
- Coordinate lists $\mathbb{R}^n$: feature vectors, embeddings, hidden states.
- Matrices of a fixed shape, with entry-wise addition and scaling.
- Polynomials of degree at most $n$, with coefficient-wise addition and scaling.
- Real-valued functions with pointwise addition and scaling.

Non-examples help clarify the closure rules:

- Vectors of **length 1** are not closed under addition or scaling: adding two unit vectors can
  give a vector of length greater than 1, and scaling by 2 leaves the set.
- The set of **degree exactly 2** polynomials is not closed under addition when leading terms
  cancel, and does not contain the zero polynomial.
- Nonnegative coordinate vectors are not closed under additive inverses.

### Linear maps in the abstract

Once the rules are in place, the geometric ideas generalize without changing their structure:

- A **linear map** $T: V \to W$ satisfies
  $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and
  $T(c\mathbf{u}) = cT(\mathbf{u})$.
- Linearity means $T(\sum_i c_i\mathbf{v}_i) = \sum_i c_iT(\mathbf{v}_i)$: the map is determined by
  what it does to a basis.
- The **kernel** (or null space) is the set of vectors mapped to zero; the **image** (or range) is
  the set of outputs. Rank-nullity carries over to finite-dimensional abstract spaces.
- A **basis** still gives unique coordinates, and choosing bases lets you represent $T$ by a
  matrix. Changing bases applies the same $P^{-1}AP$ idea from Part 5.

```mermaid
flowchart LR
    A["Arrows in the plane"] --> R["Vector-space rules"]
    B["Lists of numbers"] --> R
    C["Functions"] --> R
    D["Matrices"] --> R
    E["Polynomials"] --> R
    R --> L["Linear maps, bases,<br/>and coordinates"]
```

<p class="viz-caption">Different mathematical objects can all be vector spaces when they satisfy the
same addition and scaling rules. Linear maps and bases then apply in the same way.</p>

## Why it matters in ML

Function spaces and kernel methods rely on this abstraction: a function can be treated as a vector,
and an operator that maps functions to functions can be treated as a linear transformation. In
ordinary ML work, recognising that matrices, feature vectors, and functions all follow the same
rules makes it easier to read advanced papers and notation.

The geometry extras are optional. Use cross products and Cramer's rule when you need 3D geometry or
want the determinant-based view of linear systems; skip them if your goal is applied LLM
engineering and you already understand the core chapters.

## Common pitfalls

- **"A cross product is just another dot product."** The dot product returns a scalar measuring
  alignment; the cross product in 3D returns a vector perpendicular to both inputs, with length
  equal to a parallelogram area.
- **"The cross product works in every dimension."** The familiar cross product is specific to
  three dimensions (with a related exceptional case in seven dimensions). It is not the general
  way to combine vectors in $\mathbb{R}^n$.
- **"A zero determinant means no solution."** A singular system can have no solution or infinitely
  many; the determinant tells you that the coefficient matrix is not invertible.
- **"Cramer's rule is how numerical solvers work."** It is a conceptual formula; large systems are
  solved with factorisation and elimination for speed and stability.
- **"A vector space has to be a space of arrows."** The axioms define the structure; arrows,
  lists, matrices, functions, and polynomials can all be examples.
- **"Any subset of a vector space is a vector space."** Closure, zero, and additive inverses are
  easy to violate; subspaces have to satisfy the rules themselves.

## Check yourself

1. What does the cross product compute, and how is its magnitude related to area?
2. How do orthogonality and anti-commutativity follow from the cross-product formula?
3. How does the scalar triple product connect the cross product to the determinant and volume?
4. What does Cramer's rule express, and why does it require a nonzero determinant?
5. Apply Cramer's rule to a 2×2 system and verify the result by substitution.
6. What rules must a set satisfy to be a vector space?
7. Give two examples of vector spaces whose elements are not arrows or coordinate lists, and one
   non-example that fails closure.
8. How do kernel, image, basis, and matrix representation generalize from $\mathbb{R}^2$ to an
   abstract vector space?
9. Why is the abstract definition useful even if you mostly work with feature vectors and
   embeddings?

## Back to the series

Return to the [series overview](3blue1brown-linear-algebra.md) or the
[Math Foundations hub](index.md). The next core resource is
[3Blue1Brown — Essence of Calculus](3blue1brown-calculus.md).
