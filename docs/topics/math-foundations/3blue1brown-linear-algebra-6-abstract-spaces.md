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
| 11 | [Cross products in the light of linear transformations](https://www.youtube.com/watch?v=BaM7OCEm3G0) | 13:10 | Why the cross-product formula works, via duality |
| 12 | [Cramer's rule, explained geometrically](https://www.youtube.com/watch?v=jBsC34PxzoM) | 12:12 | Solving linear systems geometrically with determinants |
| 16 | [Abstract vector spaces](https://www.youtube.com/watch?v=TgKwz5Ikpc8) | 16:46 | Vectors as functions, matrices, or anything obeying the rules |

## Cross products

Chapter 10 begins in two dimensions. For two vectors $\mathbf{v}$ and $\mathbf{w}$, the 2D version
of the cross product is the signed area of the parallelogram they span: positive when
$\mathbf{v}$ is to the right of $\mathbf{w}$, negative when it is to the left. Equivalently, it is
the determinant of the matrix whose columns are $\mathbf{v}$ and $\mathbf{w}$. This signed-area
operation is the stepping stone to the three-dimensional vector cross product.

In 3D, the cross product takes two vectors and returns a third vector perpendicular to both. Its
length equals the area of the parallelogram they span, and its direction follows the right-hand
rule: point your right forefinger along the first vector and middle finger along the second; your
thumb points along the cross product.

The coordinate formula is:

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

where $\theta$ is the angle between them. Notice the similarity to the dot product's $\cos\theta$
form: dot product measures alignment, cross product measures perpendicular area.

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

## Determinants, volume, and why the cross-product formula works

The **scalar triple product** of three vectors is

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

### Why the cross-product formula works: duality

Chapter 11 explains why the familiar "put $\hat{\imath}, \hat{\jmath}, \hat{k}$ in the first column
and take the determinant" mnemonic gives the geometric cross product. It is not just a notational
trick; it is the 3D version of the duality idea from Part 4.

Fix two vectors $\mathbf{v}$ and $\mathbf{w}$, and let $\mathbf{x} = (x_1, x_2, x_3)$ vary. Define

$$
T(\mathbf{x}) =
\det\begin{bmatrix}
x_1 & v_1 & w_1 \\
x_2 & v_2 & w_2 \\
x_3 & v_3 & w_3
\end{bmatrix}.
$$

A determinant is linear in each column, so $T$ is a linear map from 3D vectors to numbers. By
duality, there is a unique vector $\mathbf{p}$ such that $T(\mathbf{x}) = \mathbf{p}\cdot\mathbf{x}$
for every $\mathbf{x}$.

There are two ways to find that dual vector, and they must agree:

- **Computational route.** Expand the determinant along the first column. The coefficient of $x_1$
  is $v_2w_3 - v_3w_2$, the coefficient of $x_2$ is $v_3w_1 - v_1w_3$, and the coefficient of $x_3$
  is $v_1w_2 - v_2w_1$. These are exactly the coordinates of $\mathbf{v}\times\mathbf{w}$.
- **Geometric route.** The determinant is the signed volume of the parallelepiped defined by
  $\mathbf{x}, \mathbf{v}, \mathbf{w}$: area of the parallelogram spanned by $\mathbf{v}$ and
  $\mathbf{w}$, multiplied by the component of $\mathbf{x}$ perpendicular to that parallelogram.
  That is a dot product with a vector $\mathbf{p}$ perpendicular to $\mathbf{v}$ and $\mathbf{w}$,
  whose length is the parallelogram's area and whose direction is fixed by the right-hand rule.

Both routes produce a dual vector for the same linear map $T$; uniqueness forces them to be the same
vector. That is why the coordinate formula and the geometric description of the cross product match.

The determinant is therefore not only "area/volume scaling" but also a compact way to encode
orientation and collapse:

- $\det = 0$: the vectors are linearly dependent and the volume collapses to zero.
- $|\det| = 1$: volume is preserved (rotations, reflections, shears with unit determinant).
- $|\det| > 1$: volume expands; $|\det| < 1$: volume contracts.
- A negative determinant reverses orientation while keeping the volume scale equal to $|\det|$.

This is the same determinant from Part 3, now viewed through the cross product and duality.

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

## Functions are vectors too

Before giving the abstract definition, Chapter 16 spends most of its time on functions. Functions
can be added pointwise and scaled pointwise:

$$
(f+g)(x) = f(x) + g(x), \qquad (cf)(x) = c\,f(x).
$$

So functions behave like vectors with infinitely many coordinates. A transformation that takes one
function to another is sometimes called an **operator**; the derivative is a linear one because
differentiation respects sums and constant multiples:

$$
(f+g)' = f' + g', \qquad (cf)' = c f'.
$$

To represent the derivative as a matrix, restrict to polynomials and choose the basis

$$
b_0(x) = 1, \quad b_1(x) = x, \quad b_2(x) = x^2, \quad b_3(x) = x^3, \quad \dots
$$

A polynomial $p(x) = a_0 + a_1x + a_2x^2 + a_3x^3 + \cdots$ then has coordinates
$(a_0, a_1, a_2, a_3, \dots)$. For example, $x^2 + 3x + 5$ has coordinates
$(5, 3, 1, 0, \dots)$.

Differentiate each basis function and put the coordinates of the result in a column:
$b_0' = 0$, $b_1' = 1 = b_0$, $b_2' = 2x = 2b_1$, $b_3' = 3x^2 = 3b_2$, and so on. Truncated
to cubics, the resulting matrix is

$$
D = \begin{bmatrix}
0 & 1 & 0 & 0 \\
0 & 0 & 2 & 0 \\
0 & 0 & 0 & 3 \\
0 & 0 & 0 & 0
\end{bmatrix}.
$$

Multiplying $D$ by $(a_0, a_1, a_2, a_3)$ gives $(a_1, 2a_2, 3a_3, 0)$, the coordinates of the
derivative. On the full space of polynomials, this is an infinite matrix with the positive integers
along the diagonal above the main diagonal. Matrix-vector multiplication and differentiation are
both members of the same family. In the world of functions, the dot product becomes an **inner
product** and eigenvectors of operators become **eigenfunctions**.

## Abstract vector spaces

Chapter 16 asks what a vector really is. The answer is a set of objects that can be added and scaled
while obeying the usual rules. The video presents eight **axioms** and describes them as an
interface: a mathematician proves results using only the axioms, and anyone who defines a new space
can verify the axioms once and then apply all of those results.

A real **vector space** is a set $V$ with two operations, vector addition and scalar multiplication
by real numbers, satisfying these eight axioms:

| Rule | Statement |
| --- | --- |
| Associativity of addition | $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ |
| Commutativity of addition | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| Additive identity | There is $\mathbf{0} \in V$ with $\mathbf{u} + \mathbf{0} = \mathbf{u}$ |
| Additive inverses | For each $\mathbf{u}$, there is $-\mathbf{u}$ with $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$ |
| Compatibility of scaling | $(cd)\mathbf{u} = c(d\mathbf{u})$ |
| Scalar identity | $1\mathbf{u} = \mathbf{u}$ |
| Distributivity over vector addition | $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$ |
| Distributivity over scalar addition | $(c+d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$ |

The operations must also be **closed**: $\mathbf{u} + \mathbf{v}$ and $c\mathbf{u}$ must stay in
$V$. Closure is part of defining the operations; some texts list it separately, giving ten axioms
instead of eight. The scalars are usually real numbers in ML, though complex and other scalar fields
are also used. What matters is that every object in the set can be combined according to the same
rules.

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
- In function spaces, the dot product becomes an **inner product** and special vectors of an
  operator become **eigenfunctions** — the same ideas under new names.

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


## Video checkpoints

Official captions were checked against this page on 2026-12-20. These links point to where each idea
is developed in the videos.

| Topic | Video anchor |
| --- | --- |
| 2D cross product as signed area and determinant | [Ch. 10, 01:01](https://www.youtube.com/watch?v=eu6i7WJeinw&t=61s) and [02:37](https://www.youtube.com/watch?v=eu6i7WJeinw&t=157s) |
| 3D cross product: length, perpendicular direction, and right-hand rule | [Ch. 10, 05:31](https://www.youtube.com/watch?v=eu6i7WJeinw&t=331s) and [05:50](https://www.youtube.com/watch?v=eu6i7WJeinw&t=350s) |
| Determinant as volume and duality behind the formula | [Ch. 11, 04:43](https://www.youtube.com/watch?v=BaM7OCEm3G0&t=283s) and [09:36](https://www.youtube.com/watch?v=BaM7OCEm3G0&t=576s) |
| Computational and geometric dual vectors agree | [Ch. 11, 11:35](https://www.youtube.com/watch?v=BaM7OCEm3G0&t=695s) |
| Cramer's rule from scaled areas | [Ch. 12, 08:04](https://www.youtube.com/watch?v=jBsC34PxzoM&t=484s) |
| Derivative as a linear map and an infinite matrix | [Ch. 16, 06:53](https://www.youtube.com/watch?v=TgKwz5Ikpc8&t=413s) and [10:31](https://www.youtube.com/watch?v=TgKwz5Ikpc8&t=631s) |
| Vector-space axioms as an interface | [Ch. 16, 12:36](https://www.youtube.com/watch?v=TgKwz5Ikpc8&t=756s) and [12:58](https://www.youtube.com/watch?v=TgKwz5Ikpc8&t=778s) |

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
