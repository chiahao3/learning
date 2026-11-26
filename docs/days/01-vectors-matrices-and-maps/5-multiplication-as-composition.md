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
<figcaption>\(R\) rotates by 90° and \(S\) shears. \(RS\mathbf{x}\) (shear first) and \(SR\mathbf{x}\) (rotate first) are different shapes, so \(RS\neq SR\).</figcaption>
</figure>

## Associative, not commutative

- **Associative:** \((AB)C = A(BC)\). Both mean "do \(C\), then \(B\), then \(A\)", so no proof by index juggling is needed [[1]](#r1)[[2]](#r2)[[4]](#r4).
- **Not commutative:** in general \(AB\neq BA\). The figure shows one counterexample; the widget lets you find pairs that do commute.

<div class="widget" data-widget="compose"></div>

Two things to try. Pair "Rotate 90°" with "Stretch x by 2" and watch the two results differ. Then pair "Rotate 90°" with "Identity", or try two stretches along the axes: those commute.

## Order of evaluation is a cost, not just a convention

Associativity says \((AB)\mathbf{x}=A(B\mathbf{x})\), but the costs differ hugely. For \(n\times n\) matrices, forming \(AB\) takes about \(n^3\) multiplications, while \(A(B\mathbf{x})\) takes two matrix–vector products, about \(2n^2\). With a chain of many matrices, choosing where to put the parentheses is a genuine optimization problem, and it is one of the classic examples of dynamic programming you will meet in week 2.

## Contrast: your forward model is a composition

A single ptychography view is a chain of linear maps applied to the object \(\mathbf{o}\):

\[
\boldsymbol{\psi}_j = F\,\operatorname{diag}(\mathbf{p})\,S_j\,\mathbf{o},
\]

shift to scan position \(j\) (\(S_j\)), multiply by the probe (\(\operatorname{diag}(\mathbf{p})\)), then propagate to the detector (\(F\)). Gradient-based reconstruction needs the **adjoint**, which reverses the order and conjugates each factor:

\[
\big(F\operatorname{diag}(\mathbf{p})S_j\big)^{H} = S_j^{\mathsf T}\,\operatorname{diag}(\bar{\mathbf{p}})\,F^{H}.
\]

This "reverse the chain" rule, \((AB)^H=B^HA^H\), is why backpropagation runs backwards; Day 03 treats adjoints properly. Notice also that nobody ever forms the product as one matrix: each factor is applied as a fast operation (an index shift, a pointwise product, an FFT).

| | 2D rotations | 3D rotations |
|:--|:--|:--|
| Commute? | yes: rotating by \(\alpha\) then \(\beta\) is rotating by \(\alpha+\beta\) | no |
| Example | | rotate \(\mathbf{e}_y\) by 90° about \(x\), then 90° about \(y\): you get \(\mathbf{e}_x\). Reverse the order: you get \(\mathbf{e}_z\). |
| In the lab | in-plane image rotation | a double-tilt holder: the order of \(\alpha\) and \(\beta\) tilts matters |

## Check your understanding

Answer in a few sentences, in chat or on [Your answers](answers.md#lesson-5).

1. Your object has \(10^6\) pixels, and the forward model for one view is \(F\operatorname{diag}(\mathbf{p})S_j\). Why would you never multiply these three factors into a single \(10^6\times10^6\) matrix? Give a memory estimate and say what you do instead.
2. Rotations in the plane commute, but rotations in 3D do not. In a double-tilt holder, why does it matter whether you tilt \(\alpha\) first or \(\beta\) first, and in which special case does the order not matter?

## Go deeper

- **Video:** 3Blue1Brown, [Matrix multiplication as composition](https://www.youtube.com/watch?v=XkY2DOUCWMU) (ch. 4, about 10 minutes); also a [text lesson](https://www.3blue1brown.com/lessons/matrix-multiplication).
- **Read:** Strang §1.4, which also introduces the \(A = CR\) factorization that Day 02 builds on.

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §3C "Matrices" (matrix of a product of linear maps). [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., 2023. §1.4 "Matrix Multiplication AB and CR". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Matrix Multiplication"](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html).
4. <span id="r4"></span>G. Sanderson (3Blue1Brown), ["Matrix multiplication as composition"](https://www.youtube.com/watch?v=XkY2DOUCWMU), *Essence of linear algebra*, ch. 4, 2016.
