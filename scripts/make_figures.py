"""Regenerate the static lesson figures in docs/assets/figures/.

Run:  python scripts/make_figures.py   (needs numpy and matplotlib)
"""
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

OUT = Path(__file__).resolve().parents[1] / "docs" / "assets" / "figures"
OUT.mkdir(parents=True, exist_ok=True)
BLUE, ORANGE, GREEN, MAG = "#3f6fd8", "#e8710a", "#1e9e6a", "#c2185b"
plt.rcParams.update({"font.size": 10, "axes.spines.top": False, "axes.spines.right": False})


def save(fig, name):
    fig.savefig(OUT / name, bbox_inches="tight", transparent=False, facecolor="white")
    plt.close(fig)
    print("wrote", name)


def arrow(ax, v, color, label=None, origin=(0, 0), lw=2.2):
    ax.annotate("", xy=(origin[0] + v[0], origin[1] + v[1]), xytext=origin,
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=14))
    if label:
        ax.text(origin[0] + v[0] * 1.08, origin[1] + v[1] * 1.08, label, color=color, fontsize=11, ha="center", va="center")


def grid(ax, b1, b2, color, n=4, alpha=0.35):
    for k in range(-n, n + 1):
        p = np.array([k * b1 - n * b2, k * b1 + n * b2]); ax.plot(p[:, 0], p[:, 1], color=color, lw=0.8, alpha=alpha)
        p = np.array([k * b2 - n * b1, k * b2 + n * b1]); ax.plot(p[:, 0], p[:, 1], color=color, lw=0.8, alpha=alpha)


def square(ax, lim=3.2):
    ax.set_xlim(-lim, lim); ax.set_ylim(-lim, lim); ax.set_aspect("equal")
    ax.set_xticks([]); ax.set_yticks([])
    for s in ax.spines.values(): s.set_visible(False)


# ---------- 01: one vector, two bases ----------
def fig_basis():
    x = np.array([2.0, 1.5])
    e1, e2 = np.array([1.0, 0]), np.array([0, 1.0])
    b1, b2 = np.array([1.0, 0.4]), np.array([-0.5, 1.0])
    c = np.linalg.solve(np.column_stack([b1, b2]), x)
    fig, axs = plt.subplots(1, 2, figsize=(8, 3.8))
    for ax, (u, w, cu, cw, title, coef) in zip(axs, [
        (e1, e2, BLUE, ORANGE, "standard basis", (2, 1.5)),
        (b1, b2, BLUE, ORANGE, "skewed basis", tuple(c))]):
        grid(ax, u, w, "#777")
        arrow(ax, coef[0] * u, cu, origin=(0, 0), lw=1.2)
        arrow(ax, coef[1] * w, cw, origin=tuple(coef[0] * u), lw=1.2)
        arrow(ax, u, cu, r"$\mathbf{b}_1$" if title != "standard basis" else r"$\mathbf{e}_1$")
        arrow(ax, w, cw, r"$\mathbf{b}_2$" if title != "standard basis" else r"$\mathbf{e}_2$")
        arrow(ax, x, "k", r"$\mathbf{x}$", lw=2.6)
        square(ax)
        ax.set_title(f"{title}: coordinates ({coef[0]:.2f}, {coef[1]:.2f})", fontsize=10)
    save(fig, "d01-two-bases.svg")


# ---------- 02: eigen directions of a 2x2 map ----------
def fig_eigen():
    A = np.array([[1.5, 0.6], [0.6, 0.7]])
    w, V = np.linalg.eigh(A)
    th = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    fig, ax = plt.subplots(figsize=(4.6, 4.6))
    circ = np.linspace(0, 2 * np.pi, 200)
    C = np.stack([np.cos(circ), np.sin(circ)])
    ax.plot(*C, color="#999", lw=1)
    ax.plot(*(A @ C), color=GREEN, lw=1.5)
    for t in th:
        v = np.array([np.cos(t), np.sin(t)]); Av = A @ v
        ax.annotate("", xy=Av, xytext=v, arrowprops=dict(arrowstyle="-|>", color="#888", lw=0.8, mutation_scale=8))
    for k, col in zip(range(2), [ORANGE, BLUE]):
        d = V[:, k]
        ax.plot([-2.2 * d[0], 2.2 * d[0]], [-2.2 * d[1], 2.2 * d[1]], color=col, lw=1, ls="--")
        arrow(ax, w[k] * d, col, rf"$\lambda_{k+1}={w[k]:.2f}$")
    square(ax, 2.2)
    ax.set_title("each unit vector v (gray) moves to Av;\nonly the eigen-directions (dashed) keep their line", fontsize=9)
    save(fig, "d04-eigen-directions.svg")


# ---------- 03: SVD rotate-stretch-rotate ----------
def fig_svd():
    A = np.array([[1.2, 0.9], [-0.3, 0.8]])
    U, s, Vt = np.linalg.svd(A)
    circ = np.linspace(0, 2 * np.pi, 200); C = np.stack([np.cos(circ), np.sin(circ)])
    stages = [(np.eye(2), r"$\mathbf{x}$ on the unit circle"), (Vt, r"$V^\top\mathbf{x}$  (rotate)"),
              (np.diag(s) @ Vt, r"$\Sigma V^\top\mathbf{x}$  (stretch)"), (A, r"$U\Sigma V^\top\mathbf{x} = A\mathbf{x}$  (rotate)")]
    fig, axs = plt.subplots(1, 4, figsize=(11, 3.1))
    for ax, (M, title) in zip(axs, stages):
        P = M @ C
        ax.plot(*P, color=GREEN, lw=1.6)
        ax.fill(*P, color=GREEN, alpha=0.08)
        arrow(ax, M @ Vt[0], BLUE, r"$\mathbf{v}_1$" if M is stages[0][0] else None)
        arrow(ax, M @ Vt[1], ORANGE, r"$\mathbf{v}_2$" if M is stages[0][0] else None)
        square(ax, 1.9); ax.set_title(title, fontsize=10)
    axs[-1].text(0, -1.8, rf"$\sigma_1={s[0]:.2f},\ \sigma_2={s[1]:.2f}$", ha="center", fontsize=9)
    save(fig, "d04-svd-stages.svg")


# ---------- 04: singular-value spectrum of a lattice image ----------
def lattice(n=64, a=8.0, angle=12.0, seed=0):
    yy, xx = np.mgrid[0:n, 0:n].astype(float)
    th = np.deg2rad(angle)
    img = np.zeros((n, n))
    for i in range(-n, 2 * n // int(a) + 4):
        for j in range(-n, 2 * n // int(a) + 4):
            px = 4 + a * (i * np.cos(th) - j * np.sin(th)); py = 4 + a * (i * np.sin(th) + j * np.cos(th))
            if -6 < px < n + 6 and -6 < py < n + 6:
                img += np.exp(-((xx - px) ** 2 + (yy - py) ** 2) / (2 * 1.4 ** 2))
    return img / img.max()


def fig_lowrank():
    clean = lattice()
    rng = np.random.default_rng(1)
    noise = 0.15 * rng.standard_normal(clean.shape)
    noisy = clean + noise
    fig = plt.figure(figsize=(10, 3.4))
    gs = fig.add_gridspec(1, 4, width_ratios=[1.6, 1, 1, 1])
    ax = fig.add_subplot(gs[0])
    for M, lab, col in [(clean, "clean lattice", BLUE), (noise, "noise only", "#999"), (noisy, "lattice + noise", ORANGE)]:
        ax.semilogy(np.arange(1, 65), np.linalg.svd(M, compute_uv=False), "o-", ms=2.5, lw=1, label=lab, color=col)
    ax.set_xlabel("index i"); ax.set_ylabel(r"singular value $\sigma_i$"); ax.legend(frameon=False, fontsize=8)
    ax.set_title("signal lives in the first few values", fontsize=10)
    U, s, Vt = np.linalg.svd(noisy)
    for k, gsi in zip([3, 10, 64], [1, 2, 3]):
        a2 = fig.add_subplot(gs[gsi])
        a2.imshow((U[:, :k] * s[:k]) @ Vt[:k], cmap="gray", vmin=-0.2, vmax=1.1)
        a2.set_xticks([]); a2.set_yticks([]); a2.set_title(f"rank {k}" + ("  (= noisy input)" if k == 64 else ""), fontsize=10)
    save(fig, "d05-lattice-spectrum.svg")


# ---------- 05: DFT matrix and a diagonalized circulant ----------
def fig_fourier():
    N = 32
    j = np.arange(N)
    F = np.exp(-2j * np.pi * np.outer(j, j) / N) / np.sqrt(N)
    h = np.zeros(N); h[[0, 1, 2, N - 1, N - 2]] = [0.4, 0.2, 0.1, 0.2, 0.1]
    C = np.array([np.roll(h, k) for k in range(N)]).T
    D = F @ C @ F.conj().T
    fig, axs = plt.subplots(1, 4, figsize=(11, 3))
    for ax, (M, t, cm, lim) in zip(axs, [(F.real, r"Re $F$", "RdBu_r", 0.2), (F.imag, r"Im $F$", "RdBu_r", 0.2),
                                         (C, "circulant $C$ (a blur)", "magma", None), (np.abs(D), r"$|F C F^{H}|$", "magma", None)]):
        if lim: ax.imshow(M, cmap=cm, vmin=-lim, vmax=lim)
        else: ax.imshow(M, cmap=cm)
        ax.set_xticks([]); ax.set_yticks([]); ax.set_title(t, fontsize=10)
    save(fig, "d05-dft-matrix.svg")


# ---------- day 01 ----------
def fig_image_vector():
    n = 4
    rng = np.random.default_rng(3)
    img = np.round(rng.random((n, n)), 1)
    fig = plt.figure(figsize=(9, 2.6))
    ax = fig.add_axes([0.0, 0.08, 0.22, 0.84])
    ax.imshow(img, cmap="gray", vmin=0, vmax=1)
    for r in range(n):
        for c in range(n):
            ax.text(c, r, f"{img[r, c]:.1f}", ha="center", va="center", fontsize=8, color="red" if img[r, c] > 0.5 else "white")
    ax.set_xticks([]); ax.set_yticks([]); ax.set_title("a 4×4 image", fontsize=10)
    ax2 = fig.add_axes([0.28, 0.25, 0.7, 0.5])
    v = img.ravel()
    cols = [BLUE, ORANGE, GREEN, MAG]
    ax2.bar(np.arange(16), v, color=[cols[i // n] for i in range(16)])
    ax2.set_xticks(np.arange(16)); ax2.set_xticklabels([f"{i}" for i in range(16)], fontsize=7)
    ax2.set_yticks([0, 1]); ax2.set_ylim(0, 1.05)
    ax2.set_title("the same image as a vector in $\\mathbb{R}^{16}$ (rows laid end to end, colored by row)", fontsize=10)
    save(fig, "d01-image-as-vector.svg")


def fig_span():
    fig, axs = plt.subplots(1, 3, figsize=(10, 3.4))
    cases = [([1.5, 0.5], [0.5, 1.5], None, "independent: span = whole plane"),
             ([1.5, 0.5], [-0.75, -0.25], None, "dependent: span = a line"),
             ([1.5, 0.5], [0.5, 1.5], [1.6, 1.6], "three vectors in the plane:\nalways dependent")]
    for ax, (u, w, z, title) in zip(axs, cases):
        u, w = np.array(u), np.array(w)
        if title.startswith("dependent"):
            ax.plot([-4 * u[0], 4 * u[0]], [-4 * u[1], 4 * u[1]], color=MAG, lw=8, alpha=0.18)
        else:
            ax.add_patch(plt.Rectangle((-3, -3), 6, 6, color=MAG, alpha=0.06))
        arrow(ax, u, BLUE, r"$\mathbf{v}_1$"); arrow(ax, w, ORANGE, r"$\mathbf{v}_2$")
        if z is not None:
            z = np.array(z); c = np.linalg.solve(np.column_stack([u, w]), z)
            arrow(ax, z, GREEN, r"$\mathbf{v}_3$")
            ax.plot([0, c[0] * u[0], z[0]], [0, c[0] * u[1], z[1]], ls=":", color="#555", lw=1)
            ax.text(0.2, -2.6, rf"$\mathbf{{v}}_3 = {c[0]:.1f}\,\mathbf{{v}}_1 + {c[1]:.1f}\,\mathbf{{v}}_2$", fontsize=9)
        square(ax, 3); ax.set_title(title, fontsize=10)
    save(fig, "d01-span.svg")


def fig_matrix_columns():
    A = np.array([[1.5, 0.6], [0.4, 1.2]])
    fig, axs = plt.subplots(1, 2, figsize=(8, 3.8))
    for ax, M, title in [(axs[0], np.eye(2), "before: unit square, e₁, e₂"), (axs[1], A, "after A: columns of A are Ae₁, Ae₂")]:
        for k in range(-4, 5):
            p = M @ np.array([[k, k], [-4, 4]]); ax.plot(*p, color=BLUE, lw=0.6, alpha=0.4)
            p = M @ np.array([[-4, 4], [k, k]]); ax.plot(*p, color=ORANGE, lw=0.6, alpha=0.4)
        sq = M @ np.array([[0, 1, 1, 0], [0, 0, 1, 1]])
        ax.fill(*sq, color=GREEN, alpha=0.2); ax.plot(*np.c_[sq, sq[:, :1]], color=GREEN)
        arrow(ax, M[:, 0], BLUE, r"$A\mathbf{e}_1$" if M is A else r"$\mathbf{e}_1$")
        arrow(ax, M[:, 1], ORANGE, r"$A\mathbf{e}_2$" if M is A else r"$\mathbf{e}_2$")
        square(ax, 3); ax.set_title(title, fontsize=10)
    axs[1].text(-2.9, -2.8, r"$A=\begin{bmatrix}1.5&0.6\\0.4&1.2\end{bmatrix}$" if False else "A = [1.5 0.6; 0.4 1.2]", fontsize=9)
    save(fig, "d01-matrix-columns.svg")


def fig_composition():
    F = [np.array([[0, 0], [0, 2]]), np.array([[0, 1.2], [2, 2]]), np.array([[0, 0.9], [1.1, 1.1]])]
    R = np.array([[0, -1], [1, 0]]); S = np.array([[1, 1], [0, 1]])
    fig, axs = plt.subplots(1, 4, figsize=(11, 2.9))
    for ax, M, t, col in [(axs[0], np.eye(2), "x", "k"), (axs[1], S, "Sx  (shear)", ORANGE),
                          (axs[2], R @ S, "R(Sx) = (RS)x", BLUE), (axs[3], S @ R, "S(Rx) = (SR)x", MAG)]:
        ax.axhline(0, color="#ccc", lw=0.8); ax.axvline(0, color="#ccc", lw=0.8)
        for seg in F:
            p = M @ seg; ax.plot(*p, color=col, lw=4, solid_capstyle="round")
        square(ax, 3.2); ax.set_title(t, fontsize=10)
    fig.suptitle("R = rotate 90°, S = shear: the two orders give different results", fontsize=10, y=1.02)
    save(fig, "d01-composition.svg")


if __name__ == "__main__":
    fig_image_vector(); fig_span(); fig_basis(); fig_matrix_columns(); fig_composition()
    fig_eigen(); fig_svd(); fig_lowrank(); fig_fourier()
