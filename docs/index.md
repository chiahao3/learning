# Learning 2026

A self-study track, one day every day from **Fri Nov 27** to **Thu Dec 31, 2026** (35 days). Each day is about an hour: five lessons of roughly ten minutes, each with text, a figure, an interactive, inline sources and a couple of check questions. Every day has its own folder, which grows as you ask questions.

<div class="today-callout admonition tip" markdown></div>

Progress lives on the [tracker](tracker.md).

The arc runs from the linear algebra that sits under scientific computing and machine learning, through the algorithms and GPU hardware that make it fast, into ML foundations, and ends with two weeks on what is new beyond diffusion: flow matching, few-step generators, and world models.

## Schedule

<!-- schedule:start -->
### Part 1 · Linear algebra (Fri Nov 27 to Fri Dec 4)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 01<span data-date="2026-11-27"></span> | Fri Nov 27 | [Vectors, matrices and linear maps](days/01-vectors-matrices-and-maps/index.md) | Vectors and vector spaces; Linear combinations, span and independence; Basis, coordinates and dimension; Matrices as linear transformations; Matrix multiplication as composition |
| 02<span data-date="2026-11-28"></span> | Sat Nov 28 | Solving Ax = b: elimination and LU | Linear systems: row and column pictures; Gaussian elimination; LU factorization; Pivoting and when elimination fails; The cost of solving, and reusing a factorization |
| 03<span data-date="2026-11-29"></span> | Sun Nov 29 | Rank, subspaces, inverses and determinants | Column space, null space and solution sets; Rank and the rank–nullity theorem; The four fundamental subspaces; Inverses and when they exist; Determinants as volume scaling |
| 04<span data-date="2026-11-30"></span> | Mon Nov 30 | Inner products, orthogonality and least squares | Inner products, norms and angles; Orthogonal complements; Orthonormal bases, Gram–Schmidt and QR; Projections; Least squares |
| 05<span data-date="2026-12-01"></span> | Tue Dec 1 | Change of basis and operators | Change of basis and similar matrices; Dual bases and the reciprocal lattice; Adjoints; Orthogonal and unitary operators; Operators on function spaces |
| 06<span data-date="2026-12-02"></span> | Wed Dec 2 | Eigenvalues and the SVD | Eigenvalues and eigenvectors; Diagonalization, powers and power iteration; Symmetric matrices and the spectral theorem; The SVD: rotate, stretch, rotate; The SVD, pseudoinverse and conditioning |
| 07<span data-date="2026-12-03"></span> | Thu Dec 3 | Low rank and Fourier | Low-rank approximation and Eckart–Young; PCA and denoising; The DFT as a matrix; Circulant matrices and the convolution theorem; Linear inverse problems and regularization |
| 08<span data-date="2026-12-04"></span> | Fri Dec 4 | Numerical linear algebra in practice | Floating point and conditioning in practice; Iterative solvers and Krylov methods; Sparse and structured matrices; Tensors, einsum and batching; Jacobians, JVPs and VJPs |

### Part 2 · Algorithms and hardware (Sat Dec 5 to Fri Dec 11)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 09<span data-date="2026-12-05"></span> | Sat Dec 5 | Complexity and divide and conquer, up to the FFT | Cost models and big-O; Recurrences and the master theorem; Divide and conquer; The Cooley–Tukey FFT; FFTs in practice |
| 10<span data-date="2026-12-06"></span> | Sun Dec 6 | Graphs and dynamic programming | Graphs and their representations; Breadth- and depth-first search; Shortest paths and priority queues; Dynamic programming; Applications: sequence alignment and Viterbi |
| 11<span data-date="2026-12-07"></span> | Mon Dec 7 | Data structures and randomized algorithms | Sorting and its lower bound; Hash tables; Trees and heaps; Randomized algorithms and sketching; Nearest-neighbor search |
| 12<span data-date="2026-12-08"></span> | Tue Dec 8 | GPU architecture | CPU vs GPU design; SMs, warps and SIMT; The memory hierarchy; Tensor cores and number formats; Multi-GPU and interconnects |
| 13<span data-date="2026-12-09"></span> | Wed Dec 9 | Roofline and real constraints | Arithmetic intensity; The roofline model; Occupancy and latency hiding; Memory capacity and what fills it; Case study: profiling a training step |
| 14<span data-date="2026-12-10"></span> | Thu Dec 10 | Writing kernels: CUDA and Triton | The CUDA programming model; Coalescing and shared memory; A tiled matrix multiply; Triton: block-level kernels; Profiling kernels |
| 15<span data-date="2026-12-11"></span> | Fri Dec 11 | Frameworks and engineering | PyTorch eager mode and autograd internals; torch.compile; JAX: tracing, jit and XLA; Distributed training basics; Software engineering for research code |

### Part 3 · ML foundations (Sat Dec 12 to Fri Dec 18)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 16<span data-date="2026-12-12"></span> | Sat Dec 12 | Learning as optimization | Losses and maximum likelihood; Linear and logistic regression; Gradient descent and conditioning; Convexity, and what breaks without it; Priors as regularizers |
| 17<span data-date="2026-12-13"></span> | Sun Dec 13 | Backprop and optimizers | Forward- and reverse-mode autodiff; Computational graphs and backprop; SGD and momentum; Adam and its relatives; Learning-rate schedules |
| 18<span data-date="2026-12-14"></span> | Mon Dec 14 | Generalization | Bias, variance and the classical picture; Regularization; Double descent; Implicit bias of SGD; Validation, augmentation and leakage |
| 19<span data-date="2026-12-15"></span> | Tue Dec 15 | Convolutional networks | The convolution layer; Equivariance and pooling; Receptive fields; Residual networks; U-Nets |
| 20<span data-date="2026-12-16"></span> | Wed Dec 16 | Attention and transformers | Attention as soft lookup; Multi-head attention and positional encoding; The transformer block; Vision transformers; The cost of context |
| 21<span data-date="2026-12-17"></span> | Thu Dec 17 | Representations and generative basics | Autoencoders and VAEs; Contrastive learning; Score functions and denoising; Diffusion recap: SDE and ODE views; Evaluating generative models |
| 22<span data-date="2026-12-18"></span> | Fri Dec 18 | Scaling | Scaling laws; Compute-optimal training; Data as the bottleneck; Inference-time compute; What scaling does not fix |

### Part 4 · Beyond diffusion (Sat Dec 19 to Fri Dec 25)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 23<span data-date="2026-12-19"></span> | Sat Dec 19 | Flow matching | Continuous normalizing flows; Probability paths; Conditional flow matching; Diffusion as a special case; Training and sampling in practice |
| 24<span data-date="2026-12-20"></span> | Sun Dec 20 | Rectified flow and optimal transport | Straight paths; Reflow; Links to optimal transport; Few-step sampling; Rectified flow in large models |
| 25<span data-date="2026-12-21"></span> | Mon Dec 21 | Consistency models and distillation | Consistency models; Consistency training vs distillation; Progressive distillation; Shortcut and mean-flow models; Adversarial distillation |
| 26<span data-date="2026-12-22"></span> | Tue Dec 22 | Latent generation | Why generate in a latent space; Latent diffusion; Diffusion and flow transformers; Tokenizers for images and video; Choosing a latent space |
| 27<span data-date="2026-12-23"></span> | Wed Dec 23 | Discrete generation | Generating discrete data; Masked diffusion; Discrete flow matching; Diffusion language models; Compared with autoregression |
| 28<span data-date="2026-12-24"></span> | Thu Dec 24 | Guidance and conditioning | Classifier and classifier-free guidance; Conditioning mechanisms; Guidance for flows; Posterior sampling for inverse problems; Reward fine-tuning |
| 29<span data-date="2026-12-25"></span> | Fri Dec 25 | Generators in practice | Samplers and ODE solvers; Evaluation beyond FID; Training at scale; Open models worth studying; What is still open |

### Part 5 · World models and applications (Sat Dec 26 to Thu Dec 31)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 30<span data-date="2026-12-26"></span> | Sat Dec 26 | Dreamer and model-based RL | Reinforcement learning in one page; Model-based RL; Latent dynamics models; Learning in imagination; DreamerV3 and after |
| 31<span data-date="2026-12-27"></span> | Sun Dec 27 | JEPA | Self-supervised learning; Contrastive vs predictive objectives; I-JEPA; V-JEPA; JEPA vs generative world models |
| 32<span data-date="2026-12-28"></span> | Mon Dec 28 | Video world models | Video generation; Action conditioning; Interactive simulators; Evaluating world models; Physical consistency |
| 33<span data-date="2026-12-29"></span> | Tue Dec 29 | World models for planning and robotics | Vision-language-action models; Planning with world models; Sim-to-real transfer; Benchmarks; Failure modes |
| 34<span data-date="2026-12-30"></span> | Wed Dec 30 | Generative models in science | Molecules and materials; Weather and climate; Scientific imaging and inverse problems; Uncertainty quantification; Validating against physics |
| 35<span data-date="2026-12-31"></span> | Thu Dec 31 | Synthesis and next steps | How the pieces connect; Reading papers efficiently; A small project to build; Open problems; Where to go next |

<!-- schedule:end -->

Days are written one at a time, shaped by your feedback on the day before, so the outline above is a plan rather than a promise. Weeks 4 and 5 will also be built from current papers, so they may shift to follow the newest work.

## How a day works

1. **Morning:** work through the day's five lessons in order (about an hour). Play with each interactive; they are there to build intuition, not decoration.
2. **Answer the check questions** at the end of each lesson. Write answers on the day's *Your answers* page (it can be edited on GitHub); feedback is written into that page.
3. **Ask anything** later in the day. Answers and deeper material go into the day's *Q&A and deep dives* page, so each folder grows over time.
4. The [tracker](tracker.md) records each day as read, answered and deepened.

## How sources work

Every knowledge point is backed by at least three independent sources, at least one of them a textbook or other authoritative reference, cited inline as numbers that link to the lesson's reference list. Where a claim is a derivation you can check yourself, the lesson shows the steps. Videos are few and short: at most one per lesson, chosen to complement the text.
