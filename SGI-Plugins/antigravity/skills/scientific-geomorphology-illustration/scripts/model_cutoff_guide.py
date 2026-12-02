#!/usr/bin/env python3
"""Draw a three-stage teaching guide from a synthetic neck and MeanderPy's cutoff routine."""
import argparse
from pathlib import Path


def draw(output):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    import numpy as np
    from meanderpy import cut_off_cutoffs
    from scipy.interpolate import CubicSpline

    # Design one nearly touching neck. Interpolate to approximately uniform arc length.
    controls = np.array([(-130,-12), (-75,-14), (-24,-9), (-8,1), (-22,21),
                         (-52,48), (-53,80), (-31,105), (7,109), (42,89),
                         (50,53), (28,25), (8,1), (34,-12), (80,-15), (130,-5)])
    t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(controls, axis=0), axis=1))]
    dense = CubicSpline(t, controls)(np.linspace(0, t[-1], 1600))
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(dense, axis=0), axis=1))]
    samples = np.linspace(0, s[-1], round(s[-1]) + 1)
    x, y = (np.interp(samples, s, column) for column in dense.T)
    new_x, new_y, _, old_x, old_y, _ = cut_off_cutoffs(x, y, np.zeros_like(x), samples, 18, 1)
    if len(old_x) != 1:
        raise ValueError(f"Expected one teaching cutoff, received {len(old_x)}.")
    loop_x, loop_y = old_x[0], old_y[0]
    fig, axes = plt.subplots(1, 3, figsize=(10, 2.6), layout="constrained")
    try:
        for ax, title in zip(axes, ("Narrow neck", "Shortcut opens", "Isolated remnant")):
            ax.set(xlim=(-120, 120), ylim=(-36, 126), aspect="equal", title=title)
            ax.set_axis_off()
        axes[0].plot(x, y, color="#518686", lw=5)
        axes[1].plot(x, y, color="#88aaa1", lw=5)
        axes[1].plot(new_x, new_y, color="#518686", lw=3)
        axes[2].plot(new_x, new_y, color="#518686", lw=5)
        # The model returns the abandoned loop. Shorten the wetted ends to illustrate plugs.
        arc = np.r_[0, np.cumsum(np.hypot(np.diff(loop_x), np.diff(loop_y)))]
        wet = (arc > 10) & (arc < arc[-1] - 10)
        axes[2].plot(loop_x[wet], loop_y[wet], color="#859f8d", lw=4)
        fig.savefig(output)
    finally:
        plt.close(fig)
    return len(x), len(new_x), len(loop_x)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="new SVG or PNG construction sheet")
    args = parser.parse_args()
    if args.output.suffix.lower() not in {".png", ".svg"}:
        parser.error("Output must be .svg or .png.")
    try:
        before, after, loop = draw(args.output)
    except (ImportError, OSError, ValueError) as exc:
        parser.exit(1, f"Could not draw MeanderPy guide: {exc}\n")
    print(f"One cutoff. Centerline samples before/after: {before}/{after}. Old loop: {loop}.")
