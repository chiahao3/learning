# 1 · Vectors and vector spaces

<p class="lesson-meta">Day 01 · Lesson 1 of 5 · about 10 minutes</p>

## Three ways to see a vector

A physicist draws a vector as an arrow, a programmer stores it as a list of numbers, and a mathematician says a vector is *anything you can add and scale* [[4]](#r4). The third view is the useful one for us, because it covers objects that are neither arrows nor short lists: a diffraction pattern, a complex exit wave on a \(512\times512\) grid, a probe function, or a polynomial describing lens aberrations. Once you know these all live in vector spaces, every tool from this week applies to them.

## The definition

A **vector space** over \(\mathbb{F}\) (here \(\mathbb{F}=\mathbb{R}\) or \(\mathbb{C}\)) is a set \(V\) with an addition \(u+v\) and a scalar multiplication \(c\,v\) that stay inside \(V\) and obey the rules you would expect: addition is commutative and associative, there is a zero vector, every \(v\) has a negative \(-v\), \(1v=v\), and scalar multiplication distributes over both kinds of addition [[1]](#r1)[[2]](#r2)[[4]](#r4).

The standard examples are \(\mathbb{R}^n\) and \(\mathbb{C}^n\), lists of \(n\) numbers added and scaled entry by entry [[1]](#r1)[[2]](#r2)[[3]](#r3). Others that satisfy the same rules:

- **Images.** An \(H\times W\) real image is a vector in \(\mathbb{R}^{HW}\): adding two images or scaling one is done pixel by pixel. A complex exit wave is a vector in \(\mathbb{C}^{HW}\).
- **Polynomials** of degree at most \(m\), added and scaled coefficient by coefficient [[1]](#r1). Aberration functions \(\chi(\mathbf{k})\) written as sums of defocus, astigmatism, coma, spherical aberration and so on live in a space like this.
- **Functions** on an interval, added pointwise [[1]](#r1)[[2]](#r2).

<figure markdown>
![A 4 by 4 grayscale image with its pixel values, and the same values drawn as a bar chart of 16 entries](../../assets/figures/d01-image-as-vector.svg)
<figcaption>An image is a vector. Laying the rows end to end ("flattening") turns a 4×4 image into a vector in ℝ¹⁶. The 2D shape matters for display, not for the algebra.</figcaption>
</figure>

Flattening needs a fixed order. NumPy and PyTorch store arrays row by row by default, so `x.reshape(-1)` lays rows end to end, as in the figure. Any fixed order works, as long as you use the same one everywhere.

<div class="widget" data-widget="imagevec"></div>

## Subspaces

A **subspace** is a subset of \(V\) that contains \(\mathbf{0}\) and is closed under addition and scaling, so it is a vector space in its own right [[1]](#r1)[[2]](#r2)[[3]](#r3). This is a useful lens on the constraints used in phase retrieval and reconstruction:

| Constraint on an image | Subspace? | Why |
|:--|:--:|:--|
| zero outside a fixed support mask | yes | sums and multiples of masked images are still masked |
| mean value zero | yes | the mean of a sum is the sum of the means |
| all pixels real and \(\ge 0\) | no | \(-1\times\) a positive image is negative (it is a *cone*) |
| \(\lvert\text{pixel}\rvert = 1\) everywhere (pure phase) | no | the sum of two unit-modulus pixels is rarely unit modulus, and \(\mathbf{0}\) is excluded |
| total intensity fixed at \(I_0 \neq 0\) | no | it misses \(\mathbf{0}\) (it is a shifted, or *affine*, subspace) |

The contrast matters in practice: projecting onto a subspace is a linear operation and easy to analyze, projecting onto a cone is still convex and well behaved, while the unit-modulus set is not convex, which is part of why phase retrieval is hard.

## Real or complex?

\(\mathbb{C}^n\) is an \(n\)-dimensional space over \(\mathbb{C}\), but you can also view it as \(\mathbb{R}^{2n}\) by splitting real and imaginary parts. The two views agree on addition but not on what counts as a scalar: multiplying by \(i\) is a scalar multiplication in \(\mathbb{C}^n\) but a rotation of each (real, imaginary) pair in \(\mathbb{R}^{2n}\). Dimensions are made precise in lesson 3.

## Check your understanding

Answer in a few sentences, in chat or on [Your answers](answers.md#lesson-1).

1. For \(256\times256\) complex images, which of these are subspaces, and why? (a) images that vanish outside a fixed circular aperture, (b) images whose real part is non-negative, (c) images whose Fourier transform vanishes outside a fixed band of frequencies.
2. When would it matter whether you treat a complex object as a vector over \(\mathbb{C}\) or over \(\mathbb{R}\)? Think of counting unknowns against measurements, or of what an optimizer sees.

## Go deeper

- **Video:** 3Blue1Brown, [Vectors](https://www.youtube.com/watch?v=fNk_zzaMoSs) (Essence of linear algebra, ch. 1). The three views of a vector, animated.
- **Read:** Axler, sections 1B–1C, for the full list of axioms and many more subspace examples.

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §1A "Rⁿ and Cⁿ", §1B "Definition of Vector Space", §1C "Subspaces". [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., Wellesley-Cambridge Press, 2023. §1.1 "Vectors and Linear Combinations", §3.1 "Vector Spaces and Subspaces". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, Georgia Tech, 2019. ["Vectors"](https://textbooks.math.gatech.edu/ila/vectors.html) and ["Subspaces"](https://textbooks.math.gatech.edu/ila/subspaces.html).
4. <span id="r4"></span>G. Sanderson (3Blue1Brown), ["Vectors"](https://www.youtube.com/watch?v=fNk_zzaMoSs), *Essence of linear algebra*, ch. 1, 2016.
