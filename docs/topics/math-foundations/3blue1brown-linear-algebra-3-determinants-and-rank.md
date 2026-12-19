# Part 3 — Determinants, Inverses, and Rank

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 6–7 |
| **Length** | ~22 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

This part asks what a transformation does to area, whether it can be undone, and what information it
loses. The determinant gives the area or volume scale factor. The inverse exists only when no
information is lost. Rank and null space describe exactly what survives and what collapses.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 6 | [The determinant](https://www.youtube.com/watch?v=Ip3X9LOh2dk) | 10:03 | Signed area or volume scaling; zero determinant loses information |
| 7 | [Inverse matrices, column space and null space](https://www.youtube.com/watch?v=uQhTuRlWMxw) | 12:09 | Inverses, reachable outputs, and inputs that collapse to zero |

## Determinant: signed area or volume scaling

For a 2×2 matrix, the determinant is

$$
\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc.
$$

Geometrically, $|\det(A)|$ is the factor by which $A$ scales area (or volume in higher
dimensions). A negative determinant also flips orientation. A zero determinant means the
transformation squashes space onto a line or point, so distinct inputs collapse together and no
inverse can exist.

For $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$:

$$
\det(A) = 2\cdot 2 - 1\cdot 1 = 4 - 1 = 3.
$$

Area triples, and the determinant is positive, so orientation is preserved.

### Common determinant values

- **Identity:** $\det(I) = 1$. Nothing changes, so area does not change.
- **Uniform scaling:** $\det(cI) = c^2$ in 2D and $c^3$ in 3D. Scaling both axes by $c$ scales area
  by $c^2$.
- **Rotation by 90°:** $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has $\det(R) = 1$.
  Rotations preserve area and orientation.
- **Reflection across an axis:** $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ has determinant
  $-1$. Area is preserved but orientation flips.
- **Horizontal shear:** $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has determinant 1. The
  square tilts into a parallelogram of the same area.
- **Singular matrix:** $S = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}$ has determinant 0.
  Area collapses to zero.

Two useful identities follow from the geometry:

$$
\det(AB) = \det(A)\det(B), \qquad
\det(A^{-1}) = \frac{1}{\det(A)} \quad (\det A \ne 0).
$$

Composition multiplies area scale factors, and undoing a transformation divides them back out.
For a square matrix, $\det(A) = 0$ is equivalent to the columns being linearly dependent: the
columns lie in a lower-dimensional subspace, so the image has zero area.

## Inverse, column space, and null space

If $\det(A) \ne 0$, the transformation is invertible and $A^{-1}$ undoes it. For the same $A$:

$$
A^{-1} = \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}, \qquad
A^{-1}A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.
$$

For a general 2×2 matrix with nonzero determinant:

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}.
$$

You can check the product directly: the diagonal entries become $(ad - bc)/(ad - bc) = 1$ and the
off-diagonal entries cancel to zero.

### Solving a system with the inverse

Solving $A\mathbf{x} = \mathbf{b}$ is asking which input maps to $\mathbf{b}$. Take

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
\mathbf{b} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}.
$$

The equations are $2x + y = 5$ and $x + 2y = 4$. Using the inverse:

$$
\mathbf{x} = A^{-1}\mathbf{b}
= \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}
\begin{bmatrix} 5 \\ 4 \end{bmatrix}
= \frac{1}{3}\begin{bmatrix} 10 - 4 \\ -5 + 8 \end{bmatrix}
= \begin{bmatrix} 2 \\ 1 \end{bmatrix}.
$$

Check: $A(2, 1) = (4 + 1,\; 2 + 2) = (5, 4)$. The solution is unique because the determinant is
nonzero. This is the linear-algebra version of "invert the map to recover the input."

### Column space, null space, and rank

The **column space** is the set of all possible outputs $A\mathbf{x}$. It is the span of the
columns of $A$. The **rank** is the dimension of the column space.

The **null space** is the set of inputs sent to zero: $A\mathbf{x} = \mathbf{0}$. Its dimension is
called the **nullity**. For an $m \times n$ matrix, the rank-nullity theorem says

$$
\operatorname{rank}(A) + \operatorname{nullity}(A) = n,
$$

where $n$ is the number of input columns. In words: every input dimension either survives into the
output or is collapsed into the null space.

### A singular example

Consider

$$
S = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}, \qquad
\det(S) = 1\cdot 2 - 2\cdot 1 = 0.
$$

Its two columns are $(1, 1)$ and $(2, 2)$, so the column space is the line along $(1, 1)$ and
$\operatorname{rank}(S) = 1$. The nonzero vector $(2, -1)$ satisfies

$$
S\begin{bmatrix} 2 \\ -1 \end{bmatrix}
= \begin{bmatrix} 2 - 2 \\ 2 - 2 \end{bmatrix}
= \begin{bmatrix} 0 \\ 0 \end{bmatrix},
$$

so the null space is the line spanned by $(2, -1)$ and nullity is 1. Indeed, rank 1 + nullity 1 =
2 input dimensions. Adding $(2, -1)$ to any input does not change its output, which is exactly why
$S$ is not invertible.

This also explains which systems $S\mathbf{x} = \mathbf{b}$ can solve:

- **No solution:** $\mathbf{b} = (1, 0)$ is impossible because both output coordinates of $S$ are
  always equal: $S(x, y) = (x + 2y,\; x + 2y)$.
- **Infinitely many solutions:** $\mathbf{b} = (3, 3)$ is solvable. The particular solution
  $(1, 1)$ works, and adding any multiple of $(2, -1)$ gives another solution. For example,
  $(1, 1) + (2, -1) = (3, 0)$ also maps to $(3, 3)$.

So "singular" does not mean "no solutions"; it means solutions are not unique when they exist.

### The invertible matrix theorem for square matrices

For an $n \times n$ matrix $A$, the following statements are equivalent:

- $A$ is invertible.
- $\det(A) \ne 0$.
- The columns of $A$ are linearly independent.
- The rank of $A$ is $n$.
- The null space contains only the zero vector.
- $A\mathbf{x} = \mathbf{b}$ has a unique solution for every $\mathbf{b}$.
- The transformation is one-to-one and maps onto the whole space.

For a non-square matrix, the same rank, column space, and null space ideas apply, but "invertible"
and "determinant" require a square matrix.

## Visual: area scaling and collapse

<div class="la-figure">
  <svg viewBox="0 0 560 260" role="img" aria-label="A unit square mapped by matrix A to a parallelogram of area 3, and mapped by singular matrix S to a line.">
    <g transform="translate(30,28)">
      <text x="0" y="0" class="la-figure-title">A = [[2, 1], [1, 2]], det = 3</text>
      <g transform="translate(50,190)">
        <line x1="0" y1="0" x2="200" y2="0" class="la-figure-axis"/>
        <line x1="0" y1="0" x2="0" y2="-170" class="la-figure-axis"/>
        <polygon points="0,0 30,0 30,-30 0,-30" class="la-figure-unit"/>
        <polygon points="0,0 60,-30 90,-90 30,-60" class="la-figure-area"/>
        <line x1="0" y1="0" x2="60" y2="-30" class="la-figure-vector"/>
        <line x1="0" y1="0" x2="30" y2="-60" class="la-figure-vector alt"/>
        <text x="64" y="-34" class="la-figure-label">Ae₁</text>
        <text x="34" y="-64" class="la-figure-label">Ae₂</text>
      </g>
    </g>
    <g transform="translate(300,28)">
      <text x="0" y="0" class="la-figure-title">S = [[1, 2], [1, 2]], det = 0</text>
      <g transform="translate(50,190)">
        <line x1="0" y1="0" x2="200" y2="0" class="la-figure-axis"/>
        <line x1="0" y1="0" x2="0" y2="-170" class="la-figure-axis"/>
        <polygon points="0,0 30,0 30,-30 0,-30" class="la-figure-unit"/>
        <polygon points="0,0 30,-30 90,-90 60,-60" class="la-figure-area is-singular"/>
        <line x1="0" y1="0" x2="30" y2="-30" class="la-figure-vector"/>
        <line x1="0" y1="0" x2="60" y2="-60" class="la-figure-vector alt"/>
        <text x="34" y="-34" class="la-figure-label">Se₁</text>
        <text x="64" y="-64" class="la-figure-label">Se₂</text>
      </g>
    </g>
  </svg>
</div>

<p class="viz-caption">The dashed square is the unit square. Under <em>A</em>, it becomes a
parallelogram with area 3. Under the singular matrix <em>S</em>, it collapses onto a line, so its
area is zero and information is lost.</p>

## Why it matters in ML

- **Redundant features and collinearity.** If columns of a design matrix are dependent, the matrix
  is rank-deficient or poorly conditioned. Coefficients become unstable or non-unique, which is
  why multicollinearity matters in linear models.
- **Near-singular systems.** A determinant that is small but not exactly zero can make a linear
  solve very sensitive to tiny changes. The condition number quantifies that sensitivity; it is a
  numerical-linear-algebra topic the videos do not cover.
- **Regularisation.** Ridge regression adds a penalty that makes the normal-equation matrix
  $X^\top X + \lambda I$ invertible and better conditioned, shrinking coefficients toward zero.
  Regularisation is the practical answer when raw features create a singular or near-singular
  system.
- **Low-rank structure and compression.** A rank-$r$ matrix carries only $r$ independent directions.
  Low-rank approximations and low-rank adapters exploit exactly this idea.
- **Least squares when no exact inverse exists.** When $A\mathbf{x} = \mathbf{b}$ has no exact
  solution, least squares and the pseudoinverse find the closest fit instead of a unique inverse.
- **Information loss in projections.** A map with a nontrivial null space forgets some input
  directions. If a projection has rank lower than the input dimension, those directions cannot be
  recovered from the output.

## Common pitfalls

- **"Zero determinant means the system has no solution."** It means the matrix is not invertible:
  a linear system with a singular matrix can have no solution or infinitely many solutions.
- **"Negative determinant means negative area."** Area is non-negative; a negative determinant
  means orientation flips. The area scale is $|\det(A)|$.
- **"Small entries mean a matrix is near-singular."** A matrix can have large entries and still be
  nearly singular if its columns are close to parallel. Conditioning depends on the ratio of
  directions, not just the size of entries.
- **"Rank is about rows only."** Rank counts the dimension of the column space and equals the
  dimension of the row space; row rank and column rank agree.
- **"A nonzero null space only happens for weird matrices."** It happens whenever columns are
  dependent, including duplicate or proportional features.

## Check yourself

1. What does the determinant measure, and what do positive, negative, and zero determinants mean?
2. Why do $\det(AB) = \det(A)\det(B)$ and $\det(A^{-1}) = 1/\det(A)$ make geometric sense?
3. When does $A^{-1}$ exist, and what does solving $A\mathbf{x} = \mathbf{b}$ mean geometrically?
4. What is the column space of a matrix, and how is rank defined from it?
5. What is the null space, and why does a nonzero null space make a matrix non-invertible?
6. For $S = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}$, what are its column space, rank, null
   space, and nullity? Which right-hand sides give no solution or infinitely many?
7. State the rank-nullity theorem and check it for the singular example.
8. Why can a near-zero determinant be more dangerous in practice than the exact zero in a textbook
   example?

## Next

[Part 4 — Dot Products and Duality](3blue1brown-linear-algebra-4-dot-products.md) turns the
geometric picture toward measurement: alignment, projection, and linear maps to numbers.
