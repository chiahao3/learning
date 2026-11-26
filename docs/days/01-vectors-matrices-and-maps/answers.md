# Day 01 · Your answers

Write your answers under each question, in your own words. A few sentences is enough; the point is to say *why*. Short feedback is added under each answer, and anything worth expanding goes to [Q&A and deep dives](notes.md).

To edit on GitHub, use the pencil icon at the top of this page.

## Lesson 1 · Vectors and vector spaces {#lesson-1}

**Q1.** For \(256\times256\) complex images, which of these are subspaces, and why? (a) images that vanish outside a fixed circular aperture, (b) images whose real part is non-negative, (c) images whose Fourier transform vanishes outside a fixed band of frequencies.

> *Your answer:*

**Q2.** When would it matter whether you treat a complex object as a vector over \(\mathbb{C}\) or over \(\mathbb{R}\)? Think of counting unknowns against measurements, or of what an optimizer sees.

> *Your answer:*

## Lesson 2 · Linear combinations, span and independence {#lesson-2}

**Q1.** Explain, without computing anything, why three vectors in \(\mathbb{R}^2\) must be dependent.

> *Your answer:*

**Q2.** You fit an image as a combination of 50 template patterns, and two of the templates are almost identical. What do you expect the two fitted weights to look like, and why does that follow from (near) dependence?

> *Your answer:*

## Lesson 3 · Basis, coordinates and dimension {#lesson-3}

**Q1.** With the "Nearly parallel" basis, why do the coordinates swing so much when \(\mathbf{x}\) moves a little? What would this mean for a model whose features are almost linearly dependent?

> *Your answer:*

**Q2.** The same smooth curve on \([-1,1]\) written in the basis \(1, x, x^2,\dots\) and in Legendre polynomials: what changes, and why might one basis give more stable fitted coefficients?

> *Your answer:*

## Lesson 4 · Matrices as linear transformations {#lesson-4}

**Q1.** For a fixed mask \(\mathbf{m}\), which are linear in \(\mathbf{x}\): (a) \(\mathbf{m}\odot\operatorname{shift}(\mathbf{x})\); (b) \(\mathcal{F}\{\mathbf{m}\odot \mathbf{x}\}\); (c) \(|\mathcal{F}\{\mathbf{m}\odot \mathbf{x}\}|^2\); (d) \(\mathbf{m}\odot \mathbf{x}+\mathbf{b}\)? For each "no", which property fails?

> *Your answer:*

**Q2.** What does \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\) do to the plane? Read it from the columns.

> *Your answer:*

## Lesson 5 · Matrix multiplication as composition {#lesson-5}

**Q1.** For a \(10^6\)-pixel image, why would you never multiply the forward model \(MDH\) into one matrix? Estimate the memory and say what you do instead.

> *Your answer:*

**Q2.** On a two-axis gimbal, why does the order of the two rotations matter, and when does it not?

> *Your answer:*
