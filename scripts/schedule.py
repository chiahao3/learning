"""Single source for the schedule. Regenerates:
  - the schedule tables in docs/index.md
  - the tracker table in docs/tracker.md (keeps existing statuses)
  - the nav section of mkdocs.yml
A day links once its folder docs/days/<slug>/index.md exists.

Run:  python scripts/schedule.py
"""
from datetime import date, timedelta
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"

# Parts of the track: (title, [(day title, slug without number, [five lesson titles]), ...]).
# One day per calendar day from START. Day numbers, dates and folder names (NN-slug)
# are assigned in order.
START = date(2026, 11, 27)

_PARTS = [
    ("Linear algebra", [
        ("Vectors, matrices and linear maps", "vectors-matrices-and-maps",
         ["Vectors and vector spaces", "Linear combinations, span and independence", "Basis, coordinates and dimension",
          "Matrices as linear transformations", "Matrix multiplication as composition"]),
        ("Solving Ax = b: elimination and LU", "elimination-and-lu",
         ["Linear systems: row and column pictures", "Gaussian elimination", "LU factorization",
          "Pivoting and when elimination fails", "The cost of solving, and reusing a factorization"]),
        ("Rank, subspaces, inverses and determinants", "rank-subspaces-inverses",
         ["Column space, null space and solution sets", "Rank and the rank–nullity theorem", "The four fundamental subspaces",
          "Inverses and when they exist", "Determinants as volume scaling"]),
        ("Inner products, orthogonality and least squares", "orthogonality-and-least-squares",
         ["Inner products, norms and angles", "Orthogonal complements", "Orthonormal bases, Gram–Schmidt and QR",
          "Projections", "Least squares"]),
        ("Change of basis and operators", "change-of-basis-and-operators",
         ["Change of basis and similar matrices", "Dual bases and the reciprocal lattice", "Adjoints",
          "Orthogonal and unitary operators", "Operators on function spaces"]),
        ("Eigenvalues and the SVD", "eigen-and-svd",
         ["Eigenvalues and eigenvectors", "Diagonalization, powers and power iteration", "Symmetric matrices and the spectral theorem",
          "The SVD: rotate, stretch, rotate", "The SVD, pseudoinverse and conditioning"]),
        ("Low rank and Fourier", "low-rank-and-fourier",
         ["Low-rank approximation and Eckart–Young", "PCA and denoising", "The DFT as a matrix",
          "Circulant matrices and the convolution theorem", "Linear inverse problems and regularization"]),
        ("Numerical linear algebra in practice", "numerical-linear-algebra",
         ["Floating point and conditioning in practice", "Iterative solvers and Krylov methods", "Sparse and structured matrices",
          "Tensors, einsum and batching", "Jacobians, JVPs and VJPs"]),
    ]),
    ("Algorithms and hardware", [
        ("Complexity and divide and conquer, up to the FFT", "complexity-and-the-fft",
         ["Cost models and big-O", "Recurrences and the master theorem", "Divide and conquer", "The Cooley–Tukey FFT", "FFTs in practice"]),
        ("Graphs and dynamic programming", "graphs-and-dynamic-programming",
         ["Graphs and their representations", "Breadth- and depth-first search", "Shortest paths and priority queues",
          "Dynamic programming", "Applications: sequence alignment and Viterbi"]),
        ("Data structures and randomized algorithms", "data-structures-and-randomized",
         ["Sorting and its lower bound", "Hash tables", "Trees and heaps", "Randomized algorithms and sketching",
          "Nearest-neighbor search"]),
        ("GPU architecture", "gpu-architecture",
         ["CPU vs GPU design", "SMs, warps and SIMT", "The memory hierarchy", "Tensor cores and number formats", "Multi-GPU and interconnects"]),
        ("Roofline and real constraints", "roofline-and-constraints",
         ["Arithmetic intensity", "The roofline model", "Occupancy and latency hiding", "Memory capacity and what fills it",
          "Case study: profiling a training step"]),
        ("Writing kernels: CUDA and Triton", "cuda-and-triton",
         ["The CUDA programming model", "Coalescing and shared memory", "A tiled matrix multiply",
          "Triton: block-level kernels", "Profiling kernels"]),
        ("Frameworks and engineering", "frameworks-and-engineering",
         ["PyTorch eager mode and autograd internals", "torch.compile", "JAX: tracing, jit and XLA",
          "Distributed training basics", "Software engineering for research code"]),
    ]),
    ("ML foundations", [
        ("Learning as optimization", "learning-as-optimization",
         ["Losses and maximum likelihood", "Linear and logistic regression", "Gradient descent and conditioning",
          "Convexity, and what breaks without it", "Priors as regularizers"]),
        ("Backprop and optimizers", "backprop-and-optimizers",
         ["Forward- and reverse-mode autodiff", "Computational graphs and backprop", "SGD and momentum", "Adam and its relatives",
          "Learning-rate schedules"]),
        ("Generalization", "generalization",
         ["Bias, variance and the classical picture", "Regularization", "Double descent", "Implicit bias of SGD",
          "Validation, augmentation and leakage"]),
        ("Convolutional networks", "convolutional-networks",
         ["The convolution layer", "Equivariance and pooling", "Receptive fields", "Residual networks", "U-Nets"]),
        ("Attention and transformers", "attention-and-transformers",
         ["Attention as soft lookup", "Multi-head attention and positional encoding", "The transformer block",
          "Vision transformers", "The cost of context"]),
        ("Representations and generative basics", "representations-and-generative-basics",
         ["Autoencoders and VAEs", "Contrastive learning", "Score functions and denoising",
          "Diffusion recap: SDE and ODE views", "Evaluating generative models"]),
        ("Scaling", "scaling",
         ["Scaling laws", "Compute-optimal training", "Data as the bottleneck", "Inference-time compute", "What scaling does not fix"]),
    ]),
    ("Beyond diffusion", [
        ("Flow matching", "flow-matching",
         ["Continuous normalizing flows", "Probability paths", "Conditional flow matching", "Diffusion as a special case",
          "Training and sampling in practice"]),
        ("Rectified flow and optimal transport", "rectified-flow",
         ["Straight paths", "Reflow", "Links to optimal transport", "Few-step sampling", "Rectified flow in large models"]),
        ("Consistency models and distillation", "consistency-and-distillation",
         ["Consistency models", "Consistency training vs distillation", "Progressive distillation",
          "Shortcut and mean-flow models", "Adversarial distillation"]),
        ("Latent generation", "latent-generation",
         ["Why generate in a latent space", "Latent diffusion", "Diffusion and flow transformers", "Tokenizers for images and video",
          "Choosing a latent space"]),
        ("Discrete generation", "discrete-generation",
         ["Generating discrete data", "Masked diffusion", "Discrete flow matching", "Diffusion language models",
          "Compared with autoregression"]),
        ("Guidance and conditioning", "guidance-and-conditioning",
         ["Classifier and classifier-free guidance", "Conditioning mechanisms", "Guidance for flows",
          "Posterior sampling for inverse problems", "Reward fine-tuning"]),
        ("Generators in practice", "generators-in-practice",
         ["Samplers and ODE solvers", "Evaluation beyond FID", "Training at scale", "Open models worth studying", "What is still open"]),
    ]),
    ("World models and applications", [
        ("Dreamer and model-based RL", "dreamer-and-model-based-rl",
         ["Reinforcement learning in one page", "Model-based RL", "Latent dynamics models", "Learning in imagination", "DreamerV3 and after"]),
        ("JEPA", "jepa",
         ["Self-supervised learning", "Contrastive vs predictive objectives", "I-JEPA", "V-JEPA", "JEPA vs generative world models"]),
        ("Video world models", "video-world-models",
         ["Video generation", "Action conditioning", "Interactive simulators", "Evaluating world models", "Physical consistency"]),
        ("World models for planning and robotics", "planning-and-robotics",
         ["Vision-language-action models", "Planning with world models", "Sim-to-real transfer", "Benchmarks", "Failure modes"]),
        ("Generative models in science", "generative-models-in-science",
         ["Molecules and materials", "Weather and climate", "Scientific imaging and inverse problems",
          "Uncertainty quantification", "Validating against physics"]),
        ("Synthesis and next steps", "synthesis",
         ["How the pieces connect", "Reading papers efficiently", "A small project to build", "Open problems", "Where to go next"]),
    ]),
]


def _fmt(d):
    return d.strftime("%a %b ") + str(d.day)


WEEKS, _n = [], 0
for _pi, (_title, _days) in enumerate(_PARTS, 1):
    _rows = []
    for _t, _slug, _ls in _days:
        d = START + timedelta(days=_n)
        _n += 1
        _rows.append((f"{_n:02d}", d.isoformat(), _fmt(d), _t, f"{_n:02d}-{_slug}", _ls))
    _label = f"Part {_pi} · {_title} ({_rows[0][2]} to {_rows[-1][2]})"
    WEEKS.append((_label, _rows))


def written(slug):
    return (DOCS / "days" / slug / "index.md").exists()


def link(title, slug, prefix=""):
    return f"[{title}]({prefix}days/{slug}/index.md)" if written(slug) else title


def lesson_files(slug):
    d = DOCS / "days" / slug
    return sorted(p for p in d.glob("[0-9]-*.md")) if d.exists() else []


def schedule_md():
    out = []
    for week, days in WEEKS:
        out += [f"### {week}", "", "| Day | Date | Topic | Five lessons |", "|:--:|:--|:--|:--|"]
        for n, iso, d, t, s, ls in days:
            out.append(f'| {n}<span data-date="{iso}"></span> | {d} | {link(t, s)} | {"; ".join(ls)} |')
        out.append("")
    return "\n".join(out)


def tracker_md(old):
    status = {}
    for line in old.splitlines():
        if re.match(r"\| \d\d<span", line):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            status[cells[0][:2]] = cells[3:7]
    out = ["| Day | Date | Topic | Read | Answered | Deepened | Notes |", "|:--:|:--|:--|:--:|:--:|:--:|:--|"]
    for _, days in WEEKS:
        for n, iso, d, t, s, _ls in days:
            r, a, dp, note = (status.get(n, ["—", "—", "—", ""]) + [""])[:4]
            out.append(f'| {n}<span data-date="{iso}"></span> | {d} | {link(t, s)} | {r} | {a} | {dp} | {note} |')
    return "\n".join(out)


def nav_yaml():
    out = ["nav:", "  - Home: index.md", "  - Tracker: tracker.md"]
    for week, days in WEEKS:
        live = [x for x in days if written(x[4])]
        if not live:
            continue
        out.append(f'  - "{week}":')
        for n, iso, d, t, s, ls in live:
            out.append(f'      - "Day {n} · {t}":')
            out.append(f"          - days/{s}/index.md")
            for f in lesson_files(s):
                out.append(f"          - days/{s}/{f.name}")
            for extra, label in (("answers.md", "Your answers"), ("notes.md", "Q&A and deep dives")):
                if (DOCS / "days" / s / extra).exists():
                    out.append(f'          - "{label}": days/{s}/{extra}')
    out.append("  - How this site works: about.md")
    return "\n".join(out) + "\n"


def replace_between(text, start, end, new):
    i, j = text.index(start) + len(start), text.index(end)
    return text[:i] + "\n" + new + "\n" + text[j:]


if __name__ == "__main__":
    idx = DOCS / "index.md"
    idx.write_text(replace_between(idx.read_text(), "<!-- schedule:start -->", "<!-- schedule:end -->", schedule_md()))
    tr = DOCS / "tracker.md"
    t = tr.read_text()
    tr.write_text(replace_between(t, "<!-- tracker:start -->", "<!-- tracker:end -->", tracker_md(t)))
    y = ROOT / "mkdocs.yml"
    yt = y.read_text()
    yt = yt[: yt.index("nav:")] + nav_yaml()
    y.write_text(yt)
    print("schedule, tracker and nav regenerated")
