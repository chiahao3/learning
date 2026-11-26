# Learning 2026

A self-study track, one day per weekday from **Fri Nov 27** to **Thu Dec 31, 2026** (25 days). Each day is about an hour: five lessons of roughly ten minutes, each with text, a figure, an interactive, inline sources and a couple of check questions. Every day has its own folder, which grows as you ask questions.

<div class="today-callout admonition tip" markdown></div>

Progress lives on the [tracker](tracker.md).

The arc runs from the linear algebra that sits under every reconstruction code, through the algorithms and GPU hardware that make it fast, into ML foundations, and ends with two weeks on what is new beyond diffusion: flow matching, few-step generators, and world models.
Where it helps, lessons tie back to electron microscopy and ptychography.

## Schedule

<!-- schedule:start -->
### Week 1 · Linear algebra (Fri Nov 27 to Fri Dec 4)

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 01<span data-date="2026-11-27"></span> | Fri Nov 27 | [Vectors, matrices and linear maps](days/01-vectors-matrices-and-maps/index.md) | Vectors and vector spaces; Linear combinations, span and independence; Basis, coordinates and dimension; Matrices as linear transformations; Matrix multiplication as composition |
| 02<span data-date="2026-11-30"></span> | Mon Nov 30 | Rank, subspaces, inverses and determinants | Column space, null space and solving Ax = b; Rank and the rank–nullity theorem; The four fundamental subspaces; Inverses and when they exist; Determinants as volume scaling |
| 03<span data-date="2026-12-01"></span> | Tue Dec 1 | Change of basis, geometry and operators | Change of basis and similar matrices; Inner products, norms and orthogonality; Orthonormal bases, Gram–Schmidt and QR; Projections and least squares; Operators and adjoints |
| 04<span data-date="2026-12-02"></span> | Wed Dec 2 | Eigenvalues and the SVD | Eigenvalues and eigenvectors; Diagonalization, powers and power iteration; Symmetric matrices and the spectral theorem; The SVD: rotate, stretch, rotate; The SVD, pseudoinverse and conditioning |
| 05<span data-date="2026-12-03"></span> | Thu Dec 3 | Low rank and Fourier | Low-rank approximation and Eckart–Young; PCA and denoising; The DFT as a matrix; Circulant matrices and the convolution theorem; Imaging as a chain of linear operators |
| 06<span data-date="2026-12-04"></span> | Fri Dec 4 | Numerical linear algebra in practice | Floating point and conditioning in practice; Iterative solvers and Krylov methods; Sparse and structured matrices; Tensors, einsum and batching; Jacobians, JVPs and VJPs |

### Week 2 · Algorithms and hardware

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 07<span data-date="2026-12-07"></span> | Mon Dec 7 | Complexity and divide and conquer, up to the FFT | Cost models and big-O; Recurrences and the master theorem; Divide and conquer; The Cooley–Tukey FFT; FFTs in practice |
| 08<span data-date="2026-12-08"></span> | Tue Dec 8 | Graphs and dynamic programming | Graphs and their representations; Breadth- and depth-first search; Shortest paths and priority queues; Dynamic programming; Applications: phase unwrapping and Viterbi |
| 09<span data-date="2026-12-09"></span> | Wed Dec 9 | GPU architecture | CPU vs GPU design; SMs, warps and SIMT; The memory hierarchy; Tensor cores and number formats; Multi-GPU and interconnects |
| 10<span data-date="2026-12-10"></span> | Thu Dec 10 | Roofline and real constraints | Arithmetic intensity; The roofline model; Occupancy and latency hiding; Memory capacity and what fills it; Case study: profiling a reconstruction step |
| 11<span data-date="2026-12-11"></span> | Fri Dec 11 | Kernels, frameworks and engineering | The CUDA programming model; Triton: block-level kernels; PyTorch eager and torch.compile; JAX: tracing, jit and XLA; Software engineering for research code |

### Week 3 · ML foundations

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 12<span data-date="2026-12-14"></span> | Mon Dec 14 | Backprop and optimizers | Forward- and reverse-mode autodiff; Computational graphs and backprop; SGD and momentum; Adam and its relatives; Learning-rate schedules |
| 13<span data-date="2026-12-15"></span> | Tue Dec 15 | Generalization | Bias, variance and the classical picture; Regularization; Double descent; Implicit bias of SGD; Validation, augmentation and leakage |
| 14<span data-date="2026-12-16"></span> | Wed Dec 16 | Convolutional networks | The convolution layer; Equivariance and pooling; Receptive fields; Residual networks; U-Nets |
| 15<span data-date="2026-12-17"></span> | Thu Dec 17 | Attention and transformers | Attention as soft lookup; Multi-head attention and positional encoding; The transformer block; Vision transformers; The cost of context |
| 16<span data-date="2026-12-18"></span> | Fri Dec 18 | Scaling | Scaling laws; Compute-optimal training; Data as the bottleneck; Inference-time compute; What scaling does not fix |

### Week 4 · Beyond diffusion

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 17<span data-date="2026-12-21"></span> | Mon Dec 21 | Flow matching | Continuous normalizing flows; Probability paths; Conditional flow matching; Diffusion as a special case; Training and sampling in practice |
| 18<span data-date="2026-12-22"></span> | Tue Dec 22 | Rectified flow | Straight paths; Reflow; Links to optimal transport; Few-step sampling; Rectified flow in large models |
| 19<span data-date="2026-12-23"></span> | Wed Dec 23 | Consistency models and distillation | Consistency models; Consistency training vs distillation; Progressive distillation; Shortcut and mean-flow models; Adversarial distillation |
| 20<span data-date="2026-12-24"></span> | Thu Dec 24 | Latent generation | Autoencoders and VAEs; Latent diffusion; Diffusion and flow transformers; Tokenizers for images and video; Choosing a latent space |
| 21<span data-date="2026-12-25"></span> | Fri Dec 25 | Discrete generation | Generating discrete data; Masked diffusion; Discrete flow matching; Diffusion language models; Compared with autoregression |

### Week 5 · World models and applications

| Day | Date | Topic | Five lessons |
|:--:|:--|:--|:--|
| 22<span data-date="2026-12-28"></span> | Mon Dec 28 | Dreamer and model-based RL | Reinforcement learning in one page; Model-based RL; Latent dynamics models; Learning in imagination; DreamerV3 and after |
| 23<span data-date="2026-12-29"></span> | Tue Dec 29 | JEPA | Self-supervised learning; Contrastive vs predictive objectives; I-JEPA; V-JEPA; JEPA vs generative world models |
| 24<span data-date="2026-12-30"></span> | Wed Dec 30 | Video world models | Video generation; Action conditioning; Interactive simulators; Evaluating world models; Physical consistency |
| 25<span data-date="2026-12-31"></span> | Thu Dec 31 | Applications: robotics, science and inverse problems | Vision-language-action models; Planning with world models; Generative models in science; Inverse problems with flow priors; Microscopy: where this is heading |

<!-- schedule:end -->

Days are written one at a time, shaped by your feedback on the day before, so the outline above is a plan rather than a promise. Weeks 4 and 5 will also be built from current papers, so they may shift to follow the newest work.

## How a day works

1. **Morning:** work through the day's five lessons in order (about an hour). Play with each interactive; they are there to build intuition, not decoration.
2. **Answer the check questions** at the end of each lesson. Reply in chat, or edit the day's *Your answers* page on GitHub; feedback is written into that page.
3. **Ask anything** later in the day. Answers and deeper material go into the day's *Q&A and deep dives* page, so each folder grows over time.
4. The [tracker](tracker.md) records each day as read, answered and deepened.

## How sources work

Every knowledge point is backed by at least three independent sources, at least one of them a textbook or other authoritative reference, cited inline as numbers that link to the lesson's reference list. Where a claim is a derivation you can check yourself, the lesson shows the steps. Videos are few and short: at most one per lesson, chosen to complement the text.
