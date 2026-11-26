# 4 · Matrices as linear transformations

<p class="lesson-meta">Day 01 · Lesson 4 of 5 · about 10 minutes</p>

A matrix is not primarily a table of numbers. It is a **linear map** written down in a chosen basis, and its columns tell you exactly where the basis vectors go.

## What "linear" means

A map \(T: V\to W\) is **linear** if it respects the two operations of a vector space [[1]](#r1)[[2]](#r2)[[3]](#r3):

\[
T(\mathbf{u}+\mathbf{v}) = T\mathbf{u}+T\mathbf{v}, \qquad T(c\,\mathbf{v}) = c\,T\mathbf{v}.
\]

Equivalently, \(T\) sends every linear combination to the same combination of the images. Two quick consequences: \(T(\mathbf{0})=\mathbf{0}\) always, and a linear map is completely determined once you know what it does to a basis.

## Columns are images of basis vectors

Write \(\mathbf{x}=x_1\mathbf{e}_1+\dots+x_n\mathbf{e}_n\). Linearity gives

\[
T\mathbf{x} = x_1\,T\mathbf{e}_1+\dots+x_n\,T\mathbf{e}_n .
\]

So if you stack the images \(T\mathbf{e}_j\) as columns, \(A=[\,T\mathbf{e}_1\ \cdots\ T\mathbf{e}_n\,]\), then \(T\mathbf{x}=A\mathbf{x}\) for every \(\mathbf{x}\). This is the **matrix of \(T\)** with respect to the standard bases [[1]](#r1)[[2]](#r2)[[4]](#r4)[[6]](#r6). An \(m\times n\) matrix therefore maps \(\mathbb{R}^n\to\mathbb{R}^m\): \(n\) columns because the input has \(n\) basis vectors, \(m\) rows because each image lives in \(\mathbb{R}^m\).

<figure markdown>
![A grid and the unit square before and after a 2 by 2 matrix; the images of e1 and e2 are the two columns](../../assets/figures/d01-matrix-columns.svg)
<figcaption markdown="span">The matrix \(\begin{bmatrix}1.5&0.6\\0.4&1.2\end{bmatrix}\): its first column is where \(\mathbf{e}_1\) lands, its second where \(\mathbf{e}_2\) lands. Grid lines stay straight, parallel and evenly spaced, and the origin stays put.</figcaption>
</figure>

## Two ways to read a matrix times a vector

- **Column view:** \(A\mathbf{x}\) is a linear combination of the columns of \(A\), with weights \(x_j\). This is the geometric view, and it connects directly to span: the outputs of \(A\) are exactly the span of its columns, the **column space** (Day 02) [[2]](#r2)[[5]](#r5).
- **Row view:** entry \(i\) of \(A\mathbf{x}\) is the dot product of row \(i\) with \(\mathbf{x}\). This is how you compute by hand, and it is how each output pixel "measures" the input [[2]](#r2)[[5]](#r5).

The two views give the same numbers; they just group the same \(mn\) multiplications differently. The widget prints both.

<div class="widget" data-widget="transform"></div>

Try "Squash to a line": the whole plane collapses onto one line because the two columns are parallel. That is a matrix whose outputs span only one dimension, the first example of rank deficiency (Day 02).

## Which signal and imaging operations are linear?

You will almost never form these matrices explicitly, since they would be enormous, but knowing that an operation *is* a matrix tells you which tools apply (adjoints, least squares, SVD).

| Operation on an image \(\mathbf{x}\) (or a complex field \(\psi\)) | Linear? | Its matrix, conceptually |
|:--|:--|:--|
| Multiply pointwise by a fixed mask \(\mathbf{m}\) | yes, in \(\mathbf{x}\) | diagonal matrix \(\operatorname{diag}(\mathbf{m})\) |
| Shift by an integer number of pixels (circularly) | yes | permutation matrix |
| Discrete Fourier transform | yes | the DFT matrix (Day 05) |
| Convolution with a fixed kernel | yes | a circulant matrix (Day 05) |
| Free-space propagation of a wave by a fixed distance | yes | \(F^{-1}\operatorname{diag}(H)F\) |
| Intensity \(\lvert\psi\rvert^2\), phase \(\arg\psi\), thresholding | no | none |
| Adding a constant background | no (affine) | a matrix plus an offset |

The last row is worth remembering: "linear plus a constant" is **affine**, not linear, because it moves the origin [[1]](#r1)[[3]](#r3). The intensity row is why phase retrieval is hard: in a typical optical model everything up to the field at the sensor is linear, and only the final measurement \(|\cdot|^2\) is not.

## Check your understanding

Answer in a few sentences on [Your answers](answers.md#lesson-4).

1. For a fixed mask \(\mathbf{m}\), which of these are linear in the image \(\mathbf{x}\)? (a) \(\mathbf{m}\odot \operatorname{shift}(\mathbf{x})\); (b) the Fourier transform \(\mathcal{F}\{\mathbf{m}\odot \mathbf{x}\}\); (c) the power spectrum \(|\mathcal{F}\{\mathbf{m}\odot \mathbf{x}\}|^2\); (d) \(\mathbf{m}\odot \mathbf{x} + \mathbf{b}\) for a constant background \(\mathbf{b}\). For each "no", which property in the definition fails?
2. Without multiplying anything out, what does \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) do to the plane? Read the answer from its columns, then check it in the widget.

## Go deeper

- **Video:** 3Blue1Brown, [Linear transformations and matrices](https://www.youtube.com/watch?v=kYB8IZa5AuE) (ch. 3, about 11 minutes). The best single picture of this lesson.
- **Read:** Margalit and Rabinoff, ["Matrix Transformations"](https://textbooks.math.gatech.edu/ila/matrix-transformations.html), which has its own interactive demos.

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §3A "Vector Space of Linear Maps", §3C "Matrices". [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., 2023. §1.3 "Matrices and Their Column Spaces", §8.1 "The Idea of a Linear Transformation", §8.2 "The Matrix of a Linear Transformation". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Linear Transformations"](https://textbooks.math.gatech.edu/ila/linear-transformations.html).
4. <span id="r4"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Matrix Transformations"](https://textbooks.math.gatech.edu/ila/matrix-transformations.html).
5. <span id="r5"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Matrix Equations"](https://textbooks.math.gatech.edu/ila/matrix-equations.html).
6. <span id="r6"></span>G. Sanderson (3Blue1Brown), ["Linear transformations and matrices"](https://www.youtube.com/watch?v=kYB8IZa5AuE), *Essence of linear algebra*, ch. 3, 2016.
