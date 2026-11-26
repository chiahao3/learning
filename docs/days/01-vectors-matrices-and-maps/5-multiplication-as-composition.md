# 5 · Matrix multiplication as composition

<p class="lesson-meta">Day 01 · Lesson 5 of 5 · about 10 minutes</p>

Matrix multiplication looks like an arbitrary rule of rows times columns. It is the only rule that makes one fact true: **the matrix of "do \(B\), then do \(A\)" is \(AB\).**

## The definition, from composition

If \(B\) maps \(\mathbb{R}^p\to\mathbb{R}^n\) and \(A\) maps \(\mathbb{R}^n\to\mathbb{R}^m\), applying one after the other is again a linear map, \(\mathbb{R}^p\to\mathbb{R}^m\). By lesson 4 it has a matrix, whose column \(j\) is where \(\mathbf{e}_j\) lands:

\[
(AB)\,\mathbf{e}_j = A\,(B\mathbf{e}_j) = A\,(\text{column } j \text{ of } B).
\]

So **column \(j\) of \(AB\) is \(A\) times column \(j\) of \(B\)**, and \((AB)\mathbf{x}=A(B\mathbf{x})\) for every \(\mathbf{x}\) [[1]](#r1)[[2]](#r2)[[3]](#r3)[[4]](#r4). Taking the row view of each of those products gives the familiar entry formula, \((AB)_{ij}=\sum_k A_{ik}B_{kj}\): row \(i\) of \(A\) dotted with column \(j\) of \(B\).

Shapes follow from the same picture: \((m\times n)(n\times p)=m\times p\). The inner sizes must match because the output of \(B\) has to be a valid input to \(A\).

## Read right to left

\(AB\mathbf{x}\) means \(B\) acts first. That is the same convention as function composition, \(f(g(x))\), and it is the most common source of sign and order mistakes in practice [[2]](#r2)[[4]](#r4).

<figure markdown>
![An F shape transformed by a rotation then a shear, and by the shear then the rotation, giving different results](../../assets/figures/d01-composition.svg)
<figcaption markdown="span">\(R\) rotates by 90° and \(S\) shears. \(RS\mathbf{x}\) (shear first) and \(SR\mathbf{x}\) (rotate first) are different shapes, so \(RS\neq SR\).</figcaption>
</figure>

## Associative, not commutative

- **Associative:** \((AB)C = A(BC)\). Both mean "do \(C\), then \(B\), then \(A\)", so no proof by index juggling is needed [[1]](#r1)[[2]](#r2)[[4]](#r4).
- **Not commutative:** in general \(AB\neq BA\). The figure shows one counterexample; the widget lets you find pairs that do commute.

<div class="widget" data-widget="compose"></div>

Two things to try. Pair "Rotate 90°" with "Stretch x by 2" and watch the two results differ. Then pair "Rotate 90°" with "Identity", or try two stretches along the axes: those commute.

## Order of evaluation is a cost, not just a convention

Associativity says \((AB)\mathbf{x}=A(B\mathbf{x})\), but the costs differ hugely. For \(n\times n\) matrices, forming \(AB\) takes about \(n^3\) multiplications, while \(A(B\mathbf{x})\) takes two matrix–vector products, about \(2n^2\). With a chain of many matrices, choosing where to put the parentheses is a genuine optimization problem, and it is one of the classic examples of dynamic programming you will meet in week 2.

## Contrast: an imaging model is a composition

Many inverse problems, such as deblurring, super-resolution and inpainting, use the same kind of forward model: a chain of linear maps applied to the unknown image \(\mathbf{x}\),

\[
\mathbf{y} = M\,D\,H\,\mathbf{x},
\]

blur with a fixed kernel (\(H\)), downsample (\(D\)), then keep only the observed pixels (\(M\)). Gradient-based solvers need the **adjoint**, which reverses the order and transposes each factor (conjugate-transposes, for complex data):

\[
(M D H)^{\mathsf T} = H^{\mathsf T} D^{\mathsf T} M^{\mathsf T}.
\]

This "reverse the chain" rule, \((AB)^{\mathsf T}=B^{\mathsf T}A^{\mathsf T}\), is why backpropagation runs backwards; Day 03 treats adjoints properly. Notice also that nobody ever forms the product as one matrix: each factor is applied as a fast operation (a convolution or FFT, a strided slice, a pointwise mask).

| | 2D rotations | 3D rotations |
|:--|:--|:--|
| Commute? | yes: rotating by \(\alpha\) then \(\beta\) is rotating by \(\alpha+\beta\) | no |
| Example | | rotate \(\mathbf{e}_y\) by 90° about \(x\), then 90° about \(y\): you get \(\mathbf{e}_x\). Reverse the order: you get \(\mathbf{e}_z\). |
| In practice | rotating an image on screen | a two-axis gimbal or pan-tilt mount: the order of the two rotations matters |

## Check your understanding

Answer in a few sentences on [Your answers](answers.md#lesson-5).

1. An image has \(10^6\) pixels, and the forward model is \(MDH\) as above. Why would you never multiply these factors into a single matrix with \(10^6\) columns? Give a memory estimate and say what you do instead.
2. Rotations in the plane commute, but rotations in 3D do not. On a two-axis gimbal, why does it matter which axis you turn first, and in which special case does the order not matter?

## Go deeper

- **Video:** 3Blue1Brown, [Matrix multiplication as composition](https://www.youtube.com/watch?v=XkY2DOUCWMU) (ch. 4, about 10 minutes); also a [text lesson](https://www.3blue1brown.com/lessons/matrix-multiplication).
- **Read:** Strang §1.4, which also introduces the \(A = CR\) factorization that Day 02 builds on.

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §3C "Matrices" (matrix of a product of linear maps). [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., 2023. §1.4 "Matrix Multiplication AB and CR". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Matrix Multiplication"](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html).
4. <span id="r4"></span>G. Sanderson (3Blue1Brown), ["Matrix multiplication as composition"](https://www.youtube.com/watch?v=XkY2DOUCWMU), *Essence of linear algebra*, ch. 4, 2016.
