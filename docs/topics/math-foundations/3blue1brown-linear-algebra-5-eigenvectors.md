# Part 5 — Change of Basis and Eigenvectors

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 13–15 |
| **Length** | ~43 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

This part separates a transformation from the coordinates used to describe it. A change of basis
rewrites the same map in a different coordinate system. Eigenvectors are the special directions
that a transformation does not rotate, only stretches or flips. Together these ideas explain
diagonalisation, PCA, matrix powers, and stability analysis.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 13 | [Change of basis](https://www.youtube.com/watch?v=P2LTAUO1TdA) | 12:51 | The same transformation in different coordinate systems |
| 14 | [Eigenvectors and eigenvalues](https://www.youtube.com/watch?v=PFDu9oVAE-g) | 17:16 | Directions that only stretch; scaling factors; diagonalisation |
| 15 | [A quick trick for computing eigenvalues](https://www.youtube.com/watch?v=e50Bj7jn9IQ) | 13:13 | Trace and determinant shortcut for 2×2 eigenvalues |

## Change of basis

The same geometric transformation has different matrix entries in different basis choices. Let $P$
be the matrix whose columns are the new basis vectors expressed in the old coordinates. If
$\mathbf{x}_{\text{new}}$ is a coordinate vector in the new basis, then the same geometric vector
in old coordinates is

$$
\mathbf{x}_{\text{old}} = P\mathbf{x}_{\text{new}}.
$$

To apply an old-coordinate transformation $A$ and express the result back in the new basis:

1. Convert new coordinates to old coordinates: $P\mathbf{x}_{\text{new}}$.
2. Apply the transformation in old coordinates: $AP\mathbf{x}_{\text{new}}$.
3. Convert the result back to new coordinates: $P^{-1}AP\mathbf{x}_{\text{new}}$.

Therefore the matrix of the same transformation in the new basis is

$$
A' = P^{-1} A P.
$$

This is a **similarity transformation**: it changes coordinates, not the underlying map. The order
matters. $P^{-1}$ is on the left because the output must be converted back; $P$ is on the right
because the input starts in the new coordinates.

### Worked change of basis

Use the eigenbasis from the next section:

$$
P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad
P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix},
$$

and the transformation

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}.
$$

Compute the new matrix:

$$
P^{-1} A P
=
\frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
=
\begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}.
$$

In this basis the transformation is just "stretch the first coordinate by 3 and leave the second
coordinate unchanged."

Check it on the geometric vector $(2, 0)$. Its coordinates in the new basis are

$$
P^{-1}\begin{bmatrix} 2 \\ 0 \end{bmatrix}
=
\frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\begin{bmatrix} 2 \\ 0 \end{bmatrix}
=
\begin{bmatrix} 1 \\ 1 \end{bmatrix}.
$$

Applying the diagonal matrix gives $(3, 1)$. Converting back to the old basis:

$$
P\begin{bmatrix} 3 \\ 1 \end{bmatrix}
=
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\begin{bmatrix} 3 \\ 1 \end{bmatrix}
=
\begin{bmatrix} 4 \\ 2 \end{bmatrix}.
$$

That matches the direct calculation $A(2, 0) = (4, 2)$. Same map, different coordinates.

In ML this appears whenever data is transformed into new features or projected onto a different
coordinate system. PCA, for example, is a change of basis chosen so that the new axes line up with
directions of variance.

## Eigenvectors and eigenvalues

An **eigenvector** is a nonzero vector whose direction is unchanged by a transformation; it is
only stretched or flipped:

$$
A\mathbf{v} = \lambda\mathbf{v}.
$$

The scalar $\lambda$ is the corresponding **eigenvalue**. A positive eigenvalue stretches along
that direction; a negative eigenvalue reverses it; an eigenvalue between 0 and 1 shrinks it; an
eigenvalue of 0 sends that direction to zero, so the eigenvector lies in the null space.

Every nonzero scalar multiple of an eigenvector is also an eigenvector with the same eigenvalue:

$$
A(c\mathbf{v}) = cA\mathbf{v} = c\lambda\mathbf{v} = \lambda(c\mathbf{v}).
$$

So an eigenvector is a direction, and the eigenvalue is the factor attached to it. In 3D, this gives
a useful way to understand a rotation: any vector on the axis of rotation stays on its own span, so
it is an eigenvector, and because rotations do not stretch lengths, the corresponding eigenvalue is
1. Finding that eigenvector reveals the axis of rotation.

The converse can also happen: a single eigenvalue may have more than a line of eigenvectors. The
matrix that scales every vector by 2 has only eigenvalue 2, but every nonzero vector in the plane is
an eigenvector for it.

### Finding eigenvalues from the characteristic equation

For a nonzero eigenvector $\mathbf{v}$, the equation $A\mathbf{v} = \lambda\mathbf{v}$ can be
rewritten as

$$
(A - \lambda I)\mathbf{v} = \mathbf{0}.
$$

A nonzero vector can be in the null space of $A - \lambda I$ only if that matrix is singular, so
$\det(A - \lambda I) = 0$. This is the **characteristic equation**.

For $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$:

$$
\det(A - \lambda I)
=
\det\begin{bmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda \end{bmatrix}
= (2 - \lambda)^2 - 1
= \lambda^2 - 4\lambda + 3.
$$

Factoring gives

$$
\lambda^2 - 4\lambda + 3 = (\lambda - 3)(\lambda - 1) = 0,
$$

so the eigenvalues are $\lambda = 3$ and $\lambda = 1$.

### Finding the eigenvectors

For $\lambda = 3$:

$$
A - 3I =
\begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix},
$$

so $(A - 3I)\mathbf{v} = \mathbf{0}$ says $-v_1 + v_2 = 0$, or $v_2 = v_1$. The eigenspace is
spanned by $(1, 1)$. Indeed,

$$
A\begin{bmatrix} 1 \\ 1 \end{bmatrix}
= \begin{bmatrix} 3 \\ 3 \end{bmatrix}
= 3\begin{bmatrix} 1 \\ 1 \end{bmatrix}.
$$

For $\lambda = 1$:

$$
A - I =
\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},
$$

so $v_1 + v_2 = 0$, or $v_2 = -v_1$. The eigenspace is spanned by $(1, -1)$. Indeed,

$$
A\begin{bmatrix} 1 \\ -1 \end{bmatrix}
= \begin{bmatrix} 1 \\ -1 \end{bmatrix}
= 1\begin{bmatrix} 1 \\ -1 \end{bmatrix}.
$$

The vector $(1, 1)$ is stretched by 3; $(1, -1)$ is fixed.

### The 2×2 shortcut

Chapter 15's goal is to compute 2×2 eigenvalues directly, without first expanding the
characteristic polynomial. Let

$$
m = \frac{\operatorname{tr}(A)}{2}, \qquad p = \det(A).
$$

The two eigenvalues are then

$$
\lambda = m \pm \sqrt{m^2 - p}.
$$

This is the mean-product formula for two numbers. The trace is the sum of the eigenvalues, so their
mean is the mean of the diagonal entries, $m$. Their product is the determinant, $p$. Writing the
two numbers as $m \pm d$, their product is $m^2 - d^2 = p$, so $d = \sqrt{m^2 - p}$.

For $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, $m = 4/2 = 2$ and $p = 3$, giving
$\lambda = 2 \pm \sqrt{4 - 3} = 3, 1$. Equivalently, the same calculation is the trace-determinant
form of the characteristic equation:

$$
\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0,
\qquad \lambda_1 + \lambda_2 = \operatorname{tr}(A),
\qquad \lambda_1\lambda_2 = \det(A).
$$

The video also notes that the mean-product formula solves any monic quadratic
$x^2 + bx + c = 0$: its roots have mean $-b/2$ and product $c$. The advantage is not just fewer
symbols; the mean and product can be read directly from the matrix.

## Visual: unit circle to ellipse

<div class="la-figure is-eigen">
  <svg viewBox="0 0 360 320" role="img" aria-label="The unit circle mapped by A to an ellipse with semi-axes 3 and 1 along the eigenvectors (1, 1) and (1, -1).">
    <g transform="translate(180,160)">
      <line x1="-160" y1="0" x2="160" y2="0" class="la-figure-axis"/>
      <line x1="0" y1="-150" x2="0" y2="150" class="la-figure-axis"/>
      <circle cx="0" cy="0" r="40" class="la-eigen-unit"/>
      <g transform="rotate(-45)">
        <ellipse cx="0" cy="0" rx="120" ry="40" class="la-eigen-ellipse"/>
      </g>
      <line x1="0" y1="0" x2="120" y2="-120" class="la-figure-vector"/>
      <line x1="0" y1="0" x2="40" y2="40" class="la-figure-vector alt"/>
      <text x="126" y="-126" class="la-figure-label">λ = 3</text>
      <text x="46" y="54" class="la-figure-label">λ = 1</text>
    </g>
  </svg>
</div>

<p class="viz-caption">The dashed unit circle is mapped by <em>A</em> to the ellipse. The major axis
lies along the eigenvector (1, 1) and is stretched by 3; the minor axis lies along (1, -1) and is
unchanged. The arrows mark those eigenvector directions.</p>

The picture explains why eigenvalues are useful: in the eigenvector basis, the matrix becomes
diagonal. For this symmetric matrix, a circle becomes an ellipse whose axes are the eigenvectors,
scaled by the absolute values of the eigenvalues. Do not generalise the axis statement to every
matrix: for a general non-symmetric matrix, the semi-axis lengths of the image ellipse are the
singular values, and its axes need not align with the eigenvectors.

## Diagonalisation and repeated transformations

If an $n \times n$ matrix has $n$ linearly independent eigenvectors, stack them as the columns of a
matrix $P$. Then

$$
A = P D P^{-1}, \qquad D = \operatorname{diag}(\lambda_1, \dots, \lambda_n),
$$

and the change of basis above gives $P^{-1}AP = D$.

Diagonal form makes repeated application simple:

$$
A^k = P D^k P^{-1},
$$

where $D^k$ just raises each diagonal eigenvalue to the $k$-th power. For $A$ above:

$$
A^2 =
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}^2
=
\begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix},
$$

and the diagonal form gives the same result:

$$
P\begin{bmatrix} 9 & 0 \\ 0 & 1 \end{bmatrix}P^{-1}
=
\begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}.
$$

This is why eigen-decomposition is powerful for dynamics: a repeated linear update
$\mathbf{x}_{k+1} = A\mathbf{x}_k$ evolves each eigen-direction by a factor of $\lambda_i^k$. If
$|\lambda_i| > 1$, that direction grows; if $|\lambda_i| < 1$, it decays; if $|\lambda_i| = 1$, it
persists, with negative eigenvalues flipping sign each step.

## When diagonalisation fails

Not every matrix is diagonalisable over the real numbers:

- **Repeated eigenvalues with too few eigenvectors.** The shear
  $S = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has trace 2, determinant 1, and characteristic
  equation $(\lambda - 1)^2 = 0$, so the only eigenvalue is $\lambda = 1$. But $S - I =
  \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ forces $y = 0$, so the eigenspace is only the line
  spanned by $(1, 0)$. There is no basis of eigenvectors, so $S$ is not diagonalisable.
- **Complex eigenvalues.** A 90° rotation $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has
  characteristic equation $\lambda^2 + 1 = 0$, with eigenvalues $\lambda = \pm i$. No real direction
  is fixed because the rotation turns every line. Complex eigenvalues capture rotation plus scaling;
  this is useful but beyond the visual chapter.

A useful contrast: if a real matrix is symmetric ($A^\top = A$), its eigenvalues are real and its
eigenvectors can be chosen orthogonal. That is why covariance matrices behave so well in PCA.

## A small PCA-style example

Suppose two standardised features have covariance matrix

$$
C = \begin{bmatrix} 4 & 2 \\ 2 & 4 \end{bmatrix}.
$$

This is an illustrative covariance matrix, not fitted data. Its trace is 8 and determinant is
$16 - 4 = 12$, so the characteristic equation is

$$
\lambda^2 - 8\lambda + 12 = (\lambda - 6)(\lambda - 2) = 0.
$$

The eigenvalues are 6 and 2. For $\lambda = 6$,

$$
C - 6I = \begin{bmatrix} -2 & 2 \\ 2 & -2 \end{bmatrix},
$$

giving eigenvector $(1, 1)$. For $\lambda = 2$,

$$
C - 2I = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix},
$$

giving eigenvector $(1, -1)$. The first principal component is the direction $(1, 1)$ and explains
$6 / (6 + 2) = 75\%$ of the total variance (trace = 8). Covariance matrices are symmetric, so their
eigenvectors are orthogonal; PCA uses them as a new basis ordered by eigenvalue.

## Why it matters in ML

- **PCA and feature projections.** Eigenvectors of a covariance matrix give directions of greatest
  variance; eigenvalues quantify variance explained along each direction.
- **Repeated linear updates and stability.** In a linear recurrence, eigenvalues decide whether
  directions grow, decay, oscillate, or stay bounded.
- **Spectral methods.** Clustering, graph methods, and kernel methods use eigenvectors of
  matrices to find structure.
- **Optimisation dynamics.** Local analysis of iterative algorithms often studies eigenvalues of a
  Jacobian or Hessian to understand convergence and curvature.
- **Coordinate changes.** Feature transforms and projections are change-of-basis operations; the
  same map can be simple in one basis and messy in another.


## Video checkpoints

Official captions were checked against this page on 2026-12-20. These links point to where each idea
is developed in the videos.

| Topic | Video anchor |
| --- | --- |
| Change-of-basis matrix translates coordinates | [Ch. 13, 05:18](https://www.youtube.com/watch?v=P2LTAUO1TdA&t=318s) |
| Same transformation in a new basis: $P^{-1}AP$ | [Ch. 13, 11:04](https://www.youtube.com/watch?v=P2LTAUO1TdA&t=664s) |
| Eigenvectors and eigenvalues defined | [Ch. 14, 03:22](https://www.youtube.com/watch?v=PFDu9oVAE-g&t=202s) |
| 3D rotation axis as an eigenvector | [Ch. 14, 04:07](https://www.youtube.com/watch?v=PFDu9oVAE-g&t=247s) |
| Characteristic equation from $\det(A - \lambda I) = 0$ | [Ch. 14, 07:29](https://www.youtube.com/watch?v=PFDu9oVAE-g&t=449s) |
| Complex eigenvalues | [Ch. 14, 11:22](https://www.youtube.com/watch?v=PFDu9oVAE-g&t=682s) |
| Eigenbasis and diagonalisation | [Ch. 14, 15:37](https://www.youtube.com/watch?v=PFDu9oVAE-g&t=937s) |
| Trace, determinant, and the $m \pm \sqrt{m^2 - p}$ shortcut | [Ch. 15, 02:03](https://www.youtube.com/watch?v=e50Bj7jn9IQ&t=123s) and [04:25](https://www.youtube.com/watch?v=e50Bj7jn9IQ&t=265s) |

## Check yourself

1. If $P$ changes basis, why is the new matrix $P^{-1}AP$ instead of $PAP^{-1}$?
2. What does $A\mathbf{v} = \lambda\mathbf{v}$ mean geometrically, and why is any nonzero multiple
   of $\mathbf{v}$ also an eigenvector?
3. How does $\det(A - \lambda I) = 0$ produce the characteristic equation?
4. What are the eigenvalues and eigenvectors of $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$?
5. How does the trace/determinant shortcut produce the characteristic equation for a 2×2 matrix?
6. Why does diagonalisation make matrix powers easy, and how does $A^k = PD^kP^{-1}$ work?
7. When can a matrix fail to be diagonalisable over the real numbers?
8. Why do PCA directions come from eigenvectors of a covariance matrix, and why are they
   orthogonal for a symmetric covariance matrix?
9. In the illustrative covariance example, what does the 75% variance share mean?

## Next

[Part 6 — Abstract Spaces and Geometry Extras](3blue1brown-linear-algebra-6-abstract-spaces.md) covers
the optional cross-product and Cramer's-rule chapters, then generalises vectors beyond arrows and
lists.
