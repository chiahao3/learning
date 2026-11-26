# 2 · Linear combinations, span and independence

<p class="lesson-meta">Day 01 · Lesson 2 of 5 · about 10 minutes</p>

## Linear combinations and span

A **linear combination** of vectors \(\mathbf{v}_1,\dots,\mathbf{v}_k\) is any \(c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k\) with scalars \(c_i\). Their **span** is the set of all such combinations [[1]](#r1)[[2]](#r2)[[3]](#r3). The span is always a subspace, and it is the *smallest* subspace that contains all the \(\mathbf{v}_i\) [[1]](#r1)[[3]](#r3).

Two questions run through all of linear algebra:

1. **Can you reach it?** Is a given \(\mathbf{b}\) in the span, that is, can \(\mathbf{b}\) be written as a combination of the \(\mathbf{v}_i\)? Tomorrow this becomes "does \(A\mathbf{x}=\mathbf{b}\) have a solution?"
2. **In how many ways?** If \(\mathbf{b}\) is reachable, are the coefficients unique?

<div class="widget" data-widget="span"></div>

## Linear independence

The list \(\mathbf{v}_1,\dots,\mathbf{v}_k\) is **linearly independent** if the only combination that gives the zero vector is the trivial one:

\[
c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k=\mathbf{0}\quad\Longrightarrow\quad c_1=\dots=c_k=0 .
\]

Otherwise it is **dependent**, which means at least one vector is a combination of the others and can be removed without shrinking the span [[1]](#r1)[[2]](#r2)[[4]](#r4)[[5]](#r5).

Independence is exactly what makes coefficients unique. If \(\sum c_i\mathbf{v}_i=\sum d_i\mathbf{v}_i\), subtracting gives \(\sum (c_i-d_i)\mathbf{v}_i=\mathbf{0}\), and independence forces \(c_i=d_i\). Dependence means a nonzero combination equals zero, and you can add any multiple of it to a solution without changing the result. In the widget, press "Make v₂ = 2 v₁" and watch many \((c_1,c_2)\) land on the same point.

<figure markdown>
![Three panels: two independent vectors spanning the plane, two parallel vectors spanning only a line, and three vectors in the plane where the third is a combination of the first two](../../assets/figures/d01-span.svg)
<figcaption markdown="span">Independent vectors fill the plane; parallel vectors only fill a line. Any third vector in the plane is a combination of two independent ones, so three vectors in ℝ² are always dependent.</figcaption>
</figure>

## A counting rule

In a space spanned by \(n\) vectors, any independent list has at most \(n\) vectors [[1]](#r1)[[5]](#r5). So in \(\mathbb{R}^n\), \(n+1\) vectors are always dependent: there is simply no room for them all to point in genuinely new directions [[2]](#r2)[[5]](#r5). This counting rule is the seed of the idea of dimension in the next lesson.

## How you test it in practice

Put the vectors as the columns of a matrix \(V\). They are independent exactly when \(V\mathbf{c}=\mathbf{0}\) has only the solution \(\mathbf{c}=\mathbf{0}\) [[2]](#r2)[[4]](#r4). Numerically, though, "exactly dependent" almost never happens; what happens is *nearly* dependent, and then small changes in the data make large changes in the coefficients. Day 04 gives the right tool for measuring this (the smallest singular value). For now, the widget shows the symptom: drag \(\mathbf{v}_2\) almost onto the line of \(\mathbf{v}_1\) and the coefficients needed to reach a fixed point blow up.

## Compare: redundancy in models

| Situation | Dependent? | Consequence |
|:--|:--|:--|
| Spectral unmixing with two reference spectra that are scaled copies of each other | yes | the split between the two components is not determined by the data |
| Image fitted as a sum of templates, two templates nearly identical | nearly | fitted weights are large, opposite in sign and unstable |
| An overcomplete dictionary (more atoms than pixels) | always | coefficients are not unique; a sparsity penalty is used to pick one |

The last row is a deliberate choice: compressed sensing and sparse coding *use* dependent lists and add a rule (like "fewest nonzero coefficients") to choose among the many representations.

## Check your understanding

Answer in a few sentences on [Your answers](answers.md#lesson-2).

1. Explain, without computing anything, why three vectors in \(\mathbb{R}^2\) must be dependent.
2. You fit an image as a combination of 50 template patterns, and two of the templates are almost identical. What do you expect the two fitted weights to look like, and why does that follow from (near) dependence?

## Go deeper

- **Video:** 3Blue1Brown, [Linear combinations, span, and basis vectors](https://www.youtube.com/watch?v=k7RM-ot2NWY) (ch. 2).
- **Read:** Margalit and Rabinoff, ["Linear Independence"](https://textbooks.math.gatech.edu/ila/linear-independence.html), which has interactive pictures of spans in 3D.

## References

1. <span id="r1"></span>S. Axler, *Linear Algebra Done Right*, 4th ed., Springer, 2024. §2A "Span and Linear Independence". [linear.axler.net](https://linear.axler.net/)
2. <span id="r2"></span>G. Strang, *Introduction to Linear Algebra*, 6th ed., 2023. §1.1 "Vectors and Linear Combinations", §3.4 "Independence, Basis, and Dimension". [book page](https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html)
3. <span id="r3"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Vector Equations and Spans"](https://textbooks.math.gatech.edu/ila/spans.html).
4. <span id="r4"></span>D. Margalit and J. Rabinoff, *Interactive Linear Algebra*, 2019. ["Linear Independence"](https://textbooks.math.gatech.edu/ila/linear-independence.html).
5. <span id="r5"></span>S. Boyd and L. Vandenberghe, *Introduction to Applied Linear Algebra*, Cambridge, 2018. §5.1 "Linear dependence", §5.2 "Basis". [free PDF](https://web.stanford.edu/~boyd/vmls/)
6. <span id="r6"></span>G. Sanderson (3Blue1Brown), ["Linear combinations, span, and basis vectors"](https://www.youtube.com/watch?v=k7RM-ot2NWY), *Essence of linear algebra*, ch. 2, 2016.
