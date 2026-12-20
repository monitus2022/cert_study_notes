# Part 2 — Transformations and Composition

| Field | Value |
| --- | --- |
| **Series** | [3Blue1Brown — Essence of Linear Algebra](3blue1brown-linear-algebra.md) |
| **Chapters** | 3–5, 8 |
| **Length** | ~30 min |
| **Topic** | [Math Foundations](index.md) |
| **Status** | processed |

## What this part covers

This part makes matrices visual. A matrix is not an arbitrary grid of numbers; it records where a
linear transformation sends the basis vectors. Once that idea is clear, matrix–vector
multiplication, matrix–matrix composition, three-dimensional transformations, and rectangular
matrices all follow from the same picture.

## Chapters

| Ch. | Chapter | Length | Focus |
| --- | --- | --- | --- |
| 3 | [Linear transformations and matrices](https://www.youtube.com/watch?v=kYB8IZa5AuE) | 10:59 | Linearity; columns are where the basis vectors land |
| 4 | [Matrix multiplication as composition](https://www.youtube.com/watch?v=XkY2DOUCWMU) | 10:04 | Applying transformations one after another |
| 5 | [Three-dimensional linear transformations](https://www.youtube.com/watch?v=rHLEWRxRGiM) | 4:46 | The same transformation picture in 3D |
| 8 | [Nonsquare matrices as transformations between dimensions](https://www.youtube.com/watch?v=v8VSDg_WQlA) | 4:27 | Rectangular matrices map between spaces of different dimensions |

## What makes a transformation linear?

A **transformation** is a function that takes in a vector and returns a vector. The video uses
"transformation" instead of "function" to suggest watching every input vector move to its output:
a grid of points is squished, stretched, or rotated around the plane.

Visually, the video calls a 2D transformation **linear** when two properties hold: straight lines
stay straight (they do not curve), and the origin stays fixed. Globally, this means grid lines stay
parallel and evenly spaced. Checking only the horizontal and vertical grid lines is not enough —
the video shows a nonlinear map that keeps those two families of lines straight while curving a
diagonal line.

Formally, a linear transformation $T$ respects addition and scaling:

$$
T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad
T(c\mathbf{u}) = cT(\mathbf{u}).
$$

Setting $c = 0$ gives $T(\mathbf{0}) = T(0\mathbf{u}) = 0T(\mathbf{u}) = \mathbf{0}$, so a linear
transformation must fix the origin. The visual and algebraic definitions describe the same maps in
two dimensions: linearity keeps lines straight and parallel and evenly spaced, with the origin
fixed.

Linearity also means the transformation is completely determined by what it does to a basis.
Every input is a linear combination of basis vectors:

$$
\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2
\quad\Longrightarrow\quad
T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2).
$$

So if you know where the two basis vectors land, you know the transformation everywhere.

Linearity rules out many familiar maps:

- **Translation** $T(\mathbf{x}) = \mathbf{x} + (1, 0)$ is not linear: it moves the origin, and
  $T(\mathbf{0}) = (1, 0) \ne \mathbf{0}$.
- **Squaring** $T(x, y) = (x^2, y^2)$ is not linear:
  $T(2, 1) = (4, 1)$ while $2T(1, 0) + T(0, 1) = (2, 0) + (0, 1) = (2, 1)$.
- **Rotation**, scaling, reflection, and shear are linear.

For example, $T(x, y) = (2x + y,\; x + 2y)$ is linear. Check additivity:

$$
T(x + u,\; y + v) = (2(x + u) + (y + v),\; (x + u) + 2(y + v))
= T(x, y) + T(u, v),
$$

and scaling $T(cx, cy) = cT(x, y)$ follows the same way.

## A matrix records where the basis vectors land

For a 2×2 matrix:

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad
A\mathbf{e}_1 = \begin{bmatrix} a \\ c \end{bmatrix}, \qquad
A\mathbf{e}_2 = \begin{bmatrix} b \\ d \end{bmatrix},
$$

where $\mathbf{e}_1 = (1, 0)$ and $\mathbf{e}_2 = (0, 1)$. The first column is the image of
$\mathbf{e}_1$; the second column is the image of $\mathbf{e}_2$.

That gives matrix–vector multiplication its geometric meaning:

$$
A\begin{bmatrix} x \\ y \end{bmatrix}
= x\begin{bmatrix} a \\ c \end{bmatrix} +
y\begin{bmatrix} b \\ d \end{bmatrix}
= \begin{bmatrix} ax + by \\ cx + dy \end{bmatrix}.
$$

In words: **apply the transformation by taking a linear combination of its columns**, using the
input coordinates as weights. Each row computes one output coordinate from both inputs; the columns
tell you what the transformation does to the elementary directions.

Because $A\mathbf{e}_1$ is the first column and $A\mathbf{e}_2$ is the second column, the matrix is
uniquely determined by the two images. There is no extra data hiding in the other entries: entry
$a$ is the x-component of where $\mathbf{e}_1$ lands, and entry $c$ is its y-component.

If the two columns are linearly dependent — one is a scalar multiple of the other — the two basis
vectors land on the same line. The transformation then squishes all of 2D space onto that line.
The **Singular** preset in the explorer below shows this collapse.

## Worked numeric example

Take

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad
\mathbf{v} = \begin{bmatrix} 1.5 \\ 1 \end{bmatrix}.
$$

The columns are $A\mathbf{e}_1 = (2, 1)$ and $A\mathbf{e}_2 = (1, 2)$, so

$$
A\mathbf{v}
= 1.5\begin{bmatrix} 2 \\ 1 \end{bmatrix} +
1\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= \begin{bmatrix} 3 \\ 1.5 \end{bmatrix} +
\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= \begin{bmatrix} 4 \\ 3.5 \end{bmatrix}.
$$

The direct row calculation agrees:

$$
\begin{bmatrix} 2(1.5) + 1(1) \\ 1(1.5) + 2(1) \end{bmatrix}
= \begin{bmatrix} 4 \\ 3.5 \end{bmatrix}.
$$

The determinant is $\det(A) = 2\cdot 2 - 1\cdot 1 = 3$. Areas are scaled by 3 and orientation is
preserved.

Try a vector that points along one of the transformation's special directions:
$\mathbf{v} = (1, -1)$ gives

$$
A\begin{bmatrix} 1 \\ -1 \end{bmatrix}
= \begin{bmatrix} 2 - 1 \\ 1 - 2 \end{bmatrix}
= \begin{bmatrix} 1 \\ -1 \end{bmatrix}.
$$

The direction did not change; it was multiplied by 1. Part 5 gives that phenomenon its name:
$(1, -1)$ is an eigenvector with eigenvalue 1.

## Try a transformation

Move the sliders to change the matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, or pick
a preset. The columns are the transformed basis vectors
$A\mathbf{e}_1 = (a, c)$ and $A\mathbf{e}_2 = (b, d)$. The sample vector is
$\mathbf{v} = (1.5, 1)$; the dark arrow is $A\mathbf{v}$.

<div class="la-explorer" data-linear-explorer>
  <div class="la-presets" role="group" aria-label="Example transformations">
    <button type="button" data-la-preset="identity" aria-pressed="false">Identity</button>
    <button type="button" data-la-preset="scale" aria-pressed="false">Scale ×1.5</button>
    <button type="button" data-la-preset="rotate" aria-pressed="false">Rotate 90°</button>
    <button type="button" data-la-preset="shear" aria-pressed="false">Shear</button>
    <button type="button" data-la-preset="eigen" aria-pressed="true">Stretch</button>
    <button type="button" data-la-preset="singular" aria-pressed="false">Singular</button>
  </div>
  <p class="la-hint">Original grid and basis vectors are dashed. Solid arrows show the transformed
  basis vectors and the sample vector’s image. The readout updates the coordinates and
  determinant.</p>
  <div class="la-layout">
    <div>
      <svg class="la-canvas" data-la-svg viewBox="0 0 400 400" role="img" aria-label="Illustrative 2D linear transformation of the standard grid."></svg>
      <div class="la-legend" aria-hidden="true">
        <span><span class="la-swatch orig"></span>original grid and basis</span>
        <span><span class="la-swatch e1"></span>Ae₁</span>
        <span><span class="la-swatch e2"></span>Ae₂</span>
        <span><span class="la-swatch v"></span>Av</span>
      </div>
    </div>
    <div class="la-controls">
      <label class="la-slider" for="la-a">
        <code>a</code>
        <input id="la-a" data-la-input="a" type="range" min="-2" max="2" step="0.1" value="2">
        <output data-la-output="a">2.0</output>
      </label>
      <label class="la-slider" for="la-b">
        <code>b</code>
        <input id="la-b" data-la-input="b" type="range" min="-2" max="2" step="0.1" value="1">
        <output data-la-output="b">1.0</output>
      </label>
      <label class="la-slider" for="la-c">
        <code>c</code>
        <input id="la-c" data-la-input="c" type="range" min="-2" max="2" step="0.1" value="1">
        <output data-la-output="c">1.0</output>
      </label>
      <label class="la-slider" for="la-d">
        <code>d</code>
        <input id="la-d" data-la-input="d" type="range" min="-2" max="2" step="0.1" value="2">
        <output data-la-output="d">2.0</output>
      </label>
      <p class="la-readout" data-la-readout aria-live="polite"></p>
      <p class="la-note" data-la-note></p>
    </div>
  </div>
  <p class="viz-caption">Illustrative transformation of a 2D grid. The matrix entries are
  hand-chosen examples, not fitted parameters. The determinant reports how area changes; a negative
  value also flips orientation. Move the sliders or use the preset buttons, which are keyboard
  operable.</p>
  <details class="la-fallback">
    <summary>Read the presets as a table</summary>
    <table>
      <thead>
        <tr><th>Preset</th><th>Matrix</th><th>det(A)</th><th>Ae₁</th><th>Ae₂</th><th>Av for v = (1.5, 1)</th></tr>
      </thead>
      <tbody>
        <tr><td>Identity</td><td>[[1, 0], [0, 1]]</td><td>1</td><td>(1, 0)</td><td>(0, 1)</td><td>(1.5, 1)</td></tr>
        <tr><td>Scale ×1.5</td><td>[[1.5, 0], [0, 1.5]]</td><td>2.25</td><td>(1.5, 0)</td><td>(0, 1.5)</td><td>(2.25, 1.5)</td></tr>
        <tr><td>Rotate 90°</td><td>[[0, -1], [1, 0]]</td><td>1</td><td>(0, 1)</td><td>(-1, 0)</td><td>(-1, 1.5)</td></tr>
        <tr><td>Shear</td><td>[[1, 1], [0, 1]]</td><td>1</td><td>(1, 0)</td><td>(1, 1)</td><td>(2.5, 1)</td></tr>
        <tr><td>Stretch</td><td>[[2, 1], [1, 2]]</td><td>3</td><td>(2, 1)</td><td>(1, 2)</td><td>(4, 3.5)</td></tr>
        <tr><td>Singular</td><td>[[1, 2], [1, 2]]</td><td>0</td><td>(1, 1)</td><td>(2, 2)</td><td>(3.5, 3.5)</td></tr>
      </tbody>
    </table>
  </details>
</div>

## Matrix multiplication is composition

Applying one transformation and then another is still a linear transformation. In the product
$BA$, the rightmost matrix $A$ acts first and $B$ acts second:

$$
(BA)_{ij} = \sum_k B_{ik} A_{kj}.
$$

The columns of $BA$ are $B$ applied to each column of $A$: the image of each basis vector under
both transformations, with $A$ acting first. Equivalently, for any vector $\mathbf{x}$,

$$
(BA)\mathbf{x} = B(A\mathbf{x}).
$$

The sum in the entry formula runs over the inner dimension. That is why the shapes must match: a
$p \times q$ matrix $B$ can multiply a $q \times r$ matrix $A$, producing a $p \times r$ matrix.
The inner size $q$ disappears.

Matrix multiplication is associative, $(AB)C = A(BC)$, and has an identity matrix $I$ with
$IA = AI = A$. It is generally **not commutative**. Associativity becomes almost obvious in the
transformation picture: both $(AB)C$ and $A(BC)$ mean "apply $C$, then $B$, then $A$"; only the
grouping of the bookkeeping changes, not the order of the transformations.

### Worked composition

Let $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ be the stretch from above and let
$R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ rotate vectors 90° counterclockwise. Rotate
first, then apply the stretch:

$$
AR =
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
=
\begin{bmatrix} 1 & -2 \\ 2 & -1 \end{bmatrix}.
$$

Check it on $\mathbf{e}_1$: $R\mathbf{e}_1 = (0, 1)$, then $A(0, 1) = (1, 2)$, which is the first
column of $AR$. Check it in the other order:

$$
RA =
\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
=
\begin{bmatrix} -1 & -2 \\ 2 & 1 \end{bmatrix}
\ne AR.
$$

Both products have determinant $\det(AR) = \det(RA) = 3$, because the determinant of a composition
is the product of determinants: $3 \cdot 1 = 3$. But the maps differ: $AR$ sends $\mathbf{e}_1$ to
$(1, 2)$, while $RA$ sends it to $(-1, 2)$.

Repeated composition gives matrix powers. The rotation satisfies

$$
R^2 = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad
R^4 = I,
$$

so four 90° rotations return every vector to where it started.

## Three dimensions and rectangular matrices

Chapter 5 repeats the same picture in three dimensions. A 3×3 matrix sends the three standard basis
vectors $\hat{\imath}, \hat{\jmath}, \hat{k}$ to its three columns. The video's worked example is a
90° rotation about the y-axis:

$$
R_y = \begin{bmatrix}
0 & 0 & 1 \\
0 & 1 & 0 \\
-1 & 0 & 0
\end{bmatrix},
$$

so $\hat{\imath} \mapsto (0, 0, -1)$, $\hat{\jmath} \mapsto (0, 1, 0)$, and
$\hat{k} \mapsto (1, 0, 0)$. This is a genuinely non-diagonal 3D transformation. Composing such
matrices is important in computer graphics and robotics, where a complicated 3D rotation can be
built from simpler rotations.

For a diagonal example, the determinant measures signed volume scaling:

$$
M = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

stretches the x-axis by 2, the y-axis by 3, and leaves the z-axis unchanged. Its determinant is
$2 \cdot 3 \cdot 1 = 6$, so volumes grow by a factor of 6.

Chapter 8 explains a rectangular matrix as a map between *different* spaces: the input and output
spaces are not the same copy of $\mathbb{R}^n$. A 3×2 matrix maps $\mathbb{R}^2$ to $\mathbb{R}^3$.
For example,

$$
E = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}
$$

sends $(x, y)$ to

$$
E\begin{bmatrix} x \\ y \end{bmatrix}
= x\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} +
y\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}
= \begin{bmatrix} x \\ y \\ x + y \end{bmatrix}.
$$

The columns are the images of the two input basis vectors. All outputs lie on the plane
$z = x + y$ inside $\mathbb{R}^3$; this plane is the **column space** of $E$. Because the column
space is 2D, the same dimension as the input space, the 3×2 matrix is **full rank**.

The other direction works the same way. A 2×3 matrix starts with three basis vectors and lands them
in a 2D space, mapping $\mathbb{R}^3$ onto a plane; a 1×2 matrix maps $\mathbb{R}^2$ to the number
line. That last case is exactly a linear map from 2D vectors to numbers, which Part 4 connects to
the dot product. A matrix does not have to be square to be a perfectly good linear transformation.

### Shapes tell the story

| Transformation | Matrix shape | Input dimension | Output dimension | Example |
| --- | --- | --- | --- | --- |
| Square map | `n × n` | `n` | `n` | `A = [[2, 1], [1, 2]]` |
| Linear layer | `d_out × d_in` | `d_in` | `d_out` | `W x` |
| Attention projection | `d_k × d_model` | `d_model` | `d_k` | `W^Q x` |
| 2D to 3D embedding | `3 × 2` | 2 | 3 | `E` above |
| 3D to 2D projection | `2 × 3` | 3 | 2 | maps onto a plane |
| Vector to number | `1 × 2` | 2 | 1 | dot product with a row |
| Composition `BA` | `p × r` | `r` | `p` | shape `p × q` times `q × r` |

## Linear layers versus affine layers

A matrix by itself is linear. A neural-network linear layer usually adds a bias:

$$
\mathbf{y} = W\mathbf{x} + \mathbf{b}.
$$

That is an **affine** map, not strictly a linear one, because $\mathbf{x} = \mathbf{0}$ maps to
$\mathbf{b}$ rather than zero. The matrix $W$ still carries the linear part: it maps differences
between inputs and controls how directions are stretched and mixed. Keeping the bias separate from
the linear transformation makes the geometry easier to reason about.

## Why it matters in ML

- Linear layers, attention projections, and output heads are matrices. Their columns describe where
  input basis directions go; their shapes tell you which dimensions map to which.
- Composing layers composes matrices. Residual connections add the original vector back rather
  than composing another transformation.
- A low-rank adapter replaces a large matrix update with a product of two thinner rectangular
  matrices; the rank and shape language comes from Parts 2 and 3.
- When reading `d_model → d_k`, remember that a rectangular matrix changes dimension, and its
  columns still tell you what happens to each input direction.


## Video checkpoints

Official captions were checked against this page on 2026-12-20. These links point to where each idea
is developed in the videos.

| Topic | Video anchor |
| --- | --- |
| Transformations as functions and moving points | [Ch. 3, 00:47](https://www.youtube.com/watch?v=kYB8IZa5AuE&t=47s) |
| Visual test for linearity and its grid-line caveat | [Ch. 3, 02:39](https://www.youtube.com/watch?v=kYB8IZa5AuE&t=159s) |
| Columns are where the basis vectors land | [Ch. 3, 03:48](https://www.youtube.com/watch?v=kYB8IZa5AuE&t=228s) |
| Composition reads right to left | [Ch. 4, 03:56](https://www.youtube.com/watch?v=XkY2DOUCWMU&t=236s) |
| Columns of a product and associativity | [Ch. 4, 06:31](https://www.youtube.com/watch?v=XkY2DOUCWMU&t=391s) and [08:55](https://www.youtube.com/watch?v=XkY2DOUCWMU&t=535s) |
| Three-dimensional transformations | [Ch. 5, 02:17](https://www.youtube.com/watch?v=rHLEWRxRGiM&t=137s) |
| Rectangular matrices between dimensions | [Ch. 8, 01:23](https://www.youtube.com/watch?v=v8VSDg_WQlA&t=83s) and [03:13](https://www.youtube.com/watch?v=v8VSDg_WQlA&t=193s) |

## Check yourself

1. What conditions make a transformation linear, and why does a linear map fix the origin?
2. What is the column interpretation of a matrix, and how do you compute $A\mathbf{x}$ from the
   columns?
3. When you compute $BA$, which transformation acts first, and why is matrix multiplication not
   commutative?
4. What do the matrix shapes $p \times q$ and $q \times r$ tell you about the composition $BA$ and
   the shape of the result?
5. What does a rectangular matrix represent, and what do its columns mean?
6. How does the interactive example change when the determinant is negative or zero?
7. Why is a neural layer with a bias called affine rather than linear?
8. Give an example of a map that is not linear and explain why it fails.

## Next

[Part 3 — Determinants, Inverses, and Rank](3blue1brown-linear-algebra-3-determinants-and-rank.md)
measures how much a transformation scales space and what happens when it collapses.
