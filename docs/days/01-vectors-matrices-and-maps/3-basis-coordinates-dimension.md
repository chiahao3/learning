# 3 · Basis, coordinates and dimension

<p class="lesson-meta">Day 01 · Lesson 3 of 5 · about 10 minutes</p>

Every reconstruction picks a basis without announcing it: pixels for the object, Fourier components for the aperture, a few orthogonal modes for partial coherence. Changing basis never changes the object, only the list of numbers that describes it.

## Basis

A **basis** of \(V\) is a list of vectors that is both **independent** and **spanning** [[1]](#r1)[[2]](#r2)[[3]](#r3)[[5]](#r5). Spanning means every vector can be reached; independence (lesson 2) means it can be reached in only one way. Together: every \(\mathbf{x}\in V\) has exactly one list of **coordinates** \(c_1,\dots,c_n\) with

\[
\mathbf{x}=c_1\mathbf{b}_1+\dots+c_n\mathbf{b}_n .
\]

The standard basis \(\mathbf{e}_1,\dots,\mathbf{e}_n\) of \(\mathbb{R}^n\) (a 1 in one slot, zeros elsewhere) is the one you use without thinking; for an image, it is the pixel basis, and the coordinates are the pixel values.

## Dimension

Every basis of a finite-dimensional space has the **same length**, and that number is the **dimension** [[1]](#r1)[[2]](#r2)[[3]](#r3). It follows from the counting rule in lesson 2: an independent list can never be longer than a spanning list, and a basis is both. Some dimensions to keep in mind:

- \(\mathbb{R}^n\) and \(\mathbb{C}^n\): \(n\) (over \(\mathbb{R}\) and \(\mathbb{C}\) respectively) [[1]](#r1)[[2]](#r2).
- Polynomials of degree at most \(m\): \(m+1\), for example with basis \(1, x, \dots, x^m\) [[1]](#r1).
- A \(512\times512\) complex object: \(262{,}144\) over \(\mathbb{C}\), or \(524{,}288\) over \(\mathbb{R}\) once real and imaginary parts are counted separately.

A practical consequence: in an \(n\)-dimensional space, an independent list of length \(n\) is automatically a basis, and so is a spanning list of length \(n\) [[1]](#r1)[[2]](#r2). You only have to check one of the two properties.

## Coordinates as a matrix equation

Put the basis vectors as the columns of a square matrix \(B=[\mathbf{b}_1\ \cdots\ \mathbf{b}_n]\). Then

\[
\mathbf{x}=B\,\mathbf{c}, \qquad \mathbf{c}=B^{-1}\mathbf{x}.
\]

\(B\) is invertible precisely because its columns form a basis; Day 02 makes that precise. Margalit and Rabinoff call \(\mathbf{c}\) the "\(\mathcal{B}\)-coordinates" of \(\mathbf{x}\) and treat the basis as a new coordinate grid laid over the space [[4]](#r4), which is exactly what the widget draws.

<figure markdown>
![The same vector x drawn on a standard grid and on a skewed grid, with its coordinates in each](../../assets/figures/d01-two-bases.svg)
<figcaption>One vector, two bases. The arrow never moves; its coordinates change from (2, 1.5) on the square grid to other numbers on the skewed grid.</figcaption>
</figure>

<div class="widget" data-widget="basis"></div>

Two things to try. First, choose "Orthonormal, rotated": the coordinates now equal the dot products \(\mathbf{b}_i\cdot\mathbf{x}\), which is why orthonormal bases are so convenient (Day 03). Second, choose "Nearly parallel" and nudge \(\mathbf{x}\): the coordinates swing wildly. That basis is technically valid but numerically poor. The "dual basis" checkbox is a preview of Day 03, where it turns out to be the reciprocal lattice.

## Compare: three bases you already use

| Basis | Adapted to | What becomes simple | In EM |
|:--|:--|:--|:--|
| Pixels (standard basis) | nothing in particular | local operations, masks, positivity | object and probe arrays |
| Fourier (plane waves) | translation invariance | convolution and propagation become diagonal (Day 05) | diffraction patterns, apertures, Fresnel propagator |
| Data-adapted (SVD, PCA, modes) | one particular dataset or operator | most energy in a few coordinates (Days 04–05) | mixed-state probe modes, PCA of spectrum images |

The first two are fixed in advance; the third is computed from the data, which is why it can be far more compact, and why it costs an SVD to get.

## Check your understanding

Answer in a few sentences, in chat or on [Your answers](answers.md#lesson-3).

1. In the widget, choose "Nearly parallel" and drag \(\mathbf{x}\) slightly. Why do the coordinates change so much, and what would this mean for a set of probe modes that are almost linearly dependent?
2. An aberration function can be written in the basis \(1, k, k^2, \dots\) or in an orthogonal polynomial basis (such as Zernike polynomials on a circular aperture). The function is the same; what changes, and why might one basis make fitted coefficients more stable than the other?

## Go deeper

- **Video:** 3Blue1Brown, [Change of basis](https://www.youtube.com/watch?v=P2LTAUO1TdA) (ch. 13); also available as a [text lesson](https://www.3blue1brown.com/lessons/change-of-basis). This previews Day 03.
- **Read:** Margalit and Rabinoff, ["Bases as Coordinate Systems"](https://textbooks.math.gatech.edu/ila/bases-as-coord-systems.html).

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §2B "Bases", §2C "Dimension". [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., 2023. §3.4 "Independence, Basis, and Dimension". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Basis and Dimension"](https://textbooks.math.gatech.edu/ila/dimension.html).
4. <span id="r4"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Bases as Coordinate Systems"](https://textbooks.math.gatech.edu/ila/bases-as-coord-systems.html).
5. <span id="r5"></span>S. Boyd and L. Vandenberghe, *Introduction to Applied Linear Algebra*, Cambridge, 2018. §5.2 "Basis". [free PDF](https://web.stanford.edu/~boyd/vmls/)
6. <span id="r6"></span>G. Sanderson (3Blue1Brown), ["Change of basis"](https://www.youtube.com/watch?v=P2LTAUO1TdA), *Essence of linear algebra*, ch. 13, 2016.
