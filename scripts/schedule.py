"""Single source for the schedule. Regenerates:
  - the schedule tables in docs/index.md
  - the tracker table in docs/tracker.md (keeps existing statuses)
  - the nav section of mkdocs.yml
A day links once its folder docs/days/<slug>/index.md exists.

Run:  python scripts/schedule.py
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"

# (iso date, label, day title, slug without number, [five lesson titles]).
# Day numbers and folder names (NN-slug) are assigned in order.
_WEEKS = [
    ("Week 1 · Linear algebra (Fri Nov 27 to Fri Dec 4)", [
        ("2026-11-27", "Fri Nov 27", "Vectors, matrices and linear maps", "vectors-matrices-and-maps",
         ["Vectors and vector spaces", "Linear combinations, span and independence", "Basis, coordinates and dimension",
          "Matrices as linear transformations", "Matrix multiplication as composition"]),
        ("2026-11-30", "Mon Nov 30", "Rank, subspaces, inverses and determinants", "rank-subspaces-inverses",
         ["Column space, null space and solving Ax = b", "Rank and the rank–nullity theorem", "The four fundamental subspaces",
          "Inverses and when they exist", "Determinants as volume scaling"]),
        ("2026-12-01", "Tue Dec 1", "Change of basis, geometry and operators", "basis-geometry-operators",
         ["Change of basis and similar matrices", "Inner products, norms and orthogonality", "Orthonormal bases, Gram–Schmidt and QR",
          "Projections and least squares", "Operators and adjoints"]),
        ("2026-12-02", "Wed Dec 2", "Eigenvalues and the SVD", "eigen-and-svd",
         ["Eigenvalues and eigenvectors", "Diagonalization, powers and power iteration", "Symmetric matrices and the spectral theorem",
          "The SVD: rotate, stretch, rotate", "The SVD, pseudoinverse and conditioning"]),
        ("2026-12-03", "Thu Dec 3", "Low rank and Fourier", "low-rank-and-fourier",
         ["Low-rank approximation and Eckart–Young", "PCA and denoising", "The DFT as a matrix",
          "Circulant matrices and the convolution theorem", "Imaging as a chain of linear operators"]),
        ("2026-12-04", "Fri Dec 4", "Numerical linear algebra in practice", "numerical-linear-algebra",
         ["Floating point and conditioning in practice", "Iterative solvers and Krylov methods", "Sparse and structured matrices",
          "Tensors, einsum and batching", "Jacobians, JVPs and VJPs"]),
    ]),
    ("Week 2 · Algorithms and hardware", [
        ("2026-12-07", "Mon Dec 7", "Complexity and divide and conquer, up to the FFT", "complexity-and-the-fft",
         ["Cost models and big-O", "Recurrences and the master theorem", "Divide and conquer", "The Cooley–Tukey FFT", "FFTs in practice"]),
        ("2026-12-08", "Tue Dec 8", "Graphs and dynamic programming", "graphs-and-dynamic-programming",
         ["Graphs and their representations", "Breadth- and depth-first search", "Shortest paths and priority queues",
          "Dynamic programming", "Applications: phase unwrapping and Viterbi"]),
        ("2026-12-09", "Wed Dec 9", "GPU architecture", "gpu-architecture",
         ["CPU vs GPU design", "SMs, warps and SIMT", "The memory hierarchy", "Tensor cores and number formats", "Multi-GPU and interconnects"]),
        ("2026-12-10", "Thu Dec 10", "Roofline and real constraints", "roofline-and-constraints",
         ["Arithmetic intensity", "The roofline model", "Occupancy and latency hiding", "Memory capacity and what fills it",
          "Case study: profiling a training step"]),
        ("2026-12-11", "Fri Dec 11", "Kernels, frameworks and engineering", "kernels-and-frameworks",
         ["The CUDA programming model", "Triton: block-level kernels", "PyTorch eager and torch.compile",
          "JAX: tracing, jit and XLA", "Software engineering for research code"]),
    ]),
    ("Week 3 · ML foundations", [
        ("2026-12-14", "Mon Dec 14", "Backprop and optimizers", "backprop-and-optimizers",
         ["Forward- and reverse-mode autodiff", "Computational graphs and backprop", "SGD and momentum", "Adam and its relatives",
          "Learning-rate schedules"]),
        ("2026-12-15", "Tue Dec 15", "Generalization", "generalization",
         ["Bias, variance and the classical picture", "Regularization", "Double descent", "Implicit bias of SGD",
          "Validation, augmentation and leakage"]),
        ("2026-12-16", "Wed Dec 16", "Convolutional networks", "convolutional-networks",
         ["The convolution layer", "Equivariance and pooling", "Receptive fields", "Residual networks", "U-Nets"]),
        ("2026-12-17", "Thu Dec 17", "Attention and transformers", "attention-and-transformers",
         ["Attention as soft lookup", "Multi-head attention and positional encoding", "The transformer block",
          "Vision transformers", "The cost of context"]),
        ("2026-12-18", "Fri Dec 18", "Scaling", "scaling",
         ["Scaling laws", "Compute-optimal training", "Data as the bottleneck", "Inference-time compute", "What scaling does not fix"]),
    ]),
    ("Week 4 · Beyond diffusion", [
        ("2026-12-21", "Mon Dec 21", "Flow matching", "flow-matching",
         ["Continuous normalizing flows", "Probability paths", "Conditional flow matching", "Diffusion as a special case",
          "Training and sampling in practice"]),
        ("2026-12-22", "Tue Dec 22", "Rectified flow", "rectified-flow",
         ["Straight paths", "Reflow", "Links to optimal transport", "Few-step sampling", "Rectified flow in large models"]),
        ("2026-12-23", "Wed Dec 23", "Consistency models and distillation", "consistency-and-distillation",
         ["Consistency models", "Consistency training vs distillation", "Progressive distillation",
          "Shortcut and mean-flow models", "Adversarial distillation"]),
        ("2026-12-24", "Thu Dec 24", "Latent generation", "latent-generation",
         ["Autoencoders and VAEs", "Latent diffusion", "Diffusion and flow transformers", "Tokenizers for images and video",
          "Choosing a latent space"]),
        ("2026-12-25", "Fri Dec 25", "Discrete generation", "discrete-generation",
         ["Generating discrete data", "Masked diffusion", "Discrete flow matching", "Diffusion language models",
          "Compared with autoregression"]),
    ]),
    ("Week 5 · World models and applications", [
        ("2026-12-28", "Mon Dec 28", "Dreamer and model-based RL", "dreamer-and-model-based-rl",
         ["Reinforcement learning in one page", "Model-based RL", "Latent dynamics models", "Learning in imagination", "DreamerV3 and after"]),
        ("2026-12-29", "Tue Dec 29", "JEPA", "jepa",
         ["Self-supervised learning", "Contrastive vs predictive objectives", "I-JEPA", "V-JEPA", "JEPA vs generative world models"]),
        ("2026-12-30", "Wed Dec 30", "Video world models", "video-world-models",
         ["Video generation", "Action conditioning", "Interactive simulators", "Evaluating world models", "Physical consistency"]),
        ("2026-12-31", "Thu Dec 31", "Applications: robotics, science and inverse problems", "applications",
         ["Vision-language-action models", "Planning with world models", "Generative models in science",
          "Inverse problems with flow priors", "Scientific imaging: where this is heading"]),
    ]),
]


WEEKS, _n = [], 0
for _w, _days in _WEEKS:
    _rows = []
    for _iso, _lab, _t, _slug, _ls in _days:
        _n += 1
        _rows.append((f"{_n:02d}", _iso, _lab, _t, f"{_n:02d}-{_slug}", _ls))
    WEEKS.append((_w, _rows))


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
