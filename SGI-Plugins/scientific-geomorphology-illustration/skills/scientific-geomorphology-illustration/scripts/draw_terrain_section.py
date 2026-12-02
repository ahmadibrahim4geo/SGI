#!/usr/bin/env python3
"""Draw a construction plan and its A–B terrain profile from the same elevation grid."""
import argparse
from pathlib import Path


def pixel_xy(transform, columns, rows):
    """Apply the raster's affine transform to arrays, including rotated grids."""
    return (transform.a * columns + transform.b * rows + transform.c,
            transform.d * columns + transform.e * rows + transform.f)


def plot_mesh_cut(axis, source, start, end, colors):
    """Show the same transect on a decimated surface, cut in the A–B vertical plane."""
    import numpy as np
    import pyvista as pv

    factor = min(1, 120 / max(source.shape))
    shape = tuple(max(2, round(n * factor)) for n in source.shape)
    z = source.read(1, out_shape=shape, masked=True).astype(float).filled(np.nan)
    z = z * source.scales[0] + source.offsets[0]
    row, col = np.indices(shape, dtype=float)
    x, y = pixel_xy(source.transform, (col + .5) * source.width / shape[1],
                    (row + .5) * source.height / shape[0])
    valid = np.isfinite(z)
    cells = valid[:-1, :-1] & valid[1:, :-1] & valid[:-1, 1:] & valid[1:, 1:]
    if not cells.any():
        raise ValueError("No complete terrain cells for an oblique mesh.")
    surface = pv.StructuredGrid(x, y, np.where(valid, z, 0)).extract_cells(cells.ravel(order="F"))
    dx, dy = np.subtract(end, start)
    direction = np.array([dx, dy, 0.])
    cut = surface.slice(normal=(dy, -dx, 0), origin=(*start, 0))
    cut = cut.clip(normal=direction, origin=(*start, 0), invert=False)
    cut = cut.clip(normal=direction, origin=(*end, 0), invert=True)
    if not cut.n_cells:
        raise ValueError("The overview mesh has no valid intersection on A–B.")
    axis.set_facecolor("#fcfaf3")
    # Overlay the sampled intersection as a construction line, including obscured segments.
    axis.computed_zorder = False
    axis.plot_surface(x, y, z, cmap=colors, linewidth=0, antialiased=False, rasterized=True, zorder=1)
    for cell in cut.cell:
        axis.plot(*cell.points.T, color="#273e49", lw=2, zorder=3)
    axis.set_proj_type("ortho")
    axis.set_box_aspect((np.ptp(x), np.ptp(y), .32 * max(np.ptp(x), np.ptp(y))))
    axis.set_axis_off()
    axis.set_title("Same terrain  ·  A–B cut", loc="left")
    return cut


def draw(source, start, end, output, oblique=False):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.colors import LinearSegmentedColormap
    import numpy as np

    if not source.crs or not source.crs.is_projected:
        raise ValueError("Supply a projected DEM and A/B coordinates in its CRS.")
    if start == end or not np.isfinite([*start, *end]).all():
        raise ValueError("Use distinct, finite transect endpoints.")
    for x, y in (start, end):
        row, col = source.index(x, y)
        if not (0 <= row < source.height and 0 <= col < source.width):
            raise ValueError("Both endpoints must lie inside the DEM.")

    # Read the background at display resolution and sample the original DEM for the cut.
    scale = min(1, 640 / max(source.height, source.width))
    rows, cols = (max(1, round(n * scale)) for n in (source.height, source.width))
    relief = source.read(1, out_shape=(rows, cols), masked=True).astype(float)
    relief = np.ma.masked_invalid(relief * source.scales[0] + source.offsets[0])
    pixel_y, pixel_x = np.mgrid[0:rows+1, 0:cols+1]
    map_x, map_y = pixel_xy(source.transform, pixel_x * source.width / cols, pixel_y * source.height / rows)
    length = float(np.linalg.norm(np.subtract(end, start)))
    count = min(4097, max(65, int(length / min(source.res)) + 1))
    xy = np.linspace(start, end, count)
    values = np.ma.asarray([float(v[0]) if not np.ma.is_masked(v[0]) else np.nan
                            for v in source.sample(xy, indexes=1, masked=True)])
    elevations = np.ma.masked_invalid(values * source.scales[0] + source.offsets[0])
    if elevations.count() < 2:
        raise ValueError("Fewer than two valid terrain samples along the section.")

    colors = LinearSegmentedColormap.from_list("terrain_guide", ["#a8c7bb", "#eee2b8", "#c49f75", "#816650"])
    matplotlib.rcParams["svg.hashsalt"] = "sgi-transect"
    with plt.rc_context({"font.family": "DejaVu Sans", "font.size": 10, "svg.fonttype": "none"}):
        panels = 3 if oblique else 2
        fig = plt.figure(figsize=(4.5 * panels, 3.8), layout="constrained", facecolor="#fcfaf3")
        try:
            plan = fig.add_subplot(1, panels, 1)
            profile = fig.add_subplot(1, panels, 2)
            plan.pcolormesh(map_x, map_y, relief, shading="flat", cmap=colors, rasterized=True)
            plan.set_aspect("equal")
            plan.plot(*xy.T, color="#364b53", ls="--", lw=1.7)
            for letter, point in zip("AB", (start, end)):
                plan.plot(*point, "o", color="#33474c", ms=4)
                plan.annotate(letter, point, xytext=(0, 7), textcoords="offset points",
                              ha="center", weight="bold")
            plan.set_axis_off()
            plan.set_title("Plan  ·  A–B", loc="left")
            distance = np.linspace(0, length, count)
            profile.set_facecolor("#fcfaf3")
            profile.fill_between(distance, elevations, elevations.min(), color="#dac6a3")
            profile.plot(distance, elevations, color="#6c5747", lw=2.1)
            profile.set_xlim(0, length)
            profile.set_xlabel(f"Distance from A to B ({source.crs.linear_units})")
            unit = source.units[0] or "source units"
            profile.set_ylabel(f"Elevation ({unit})")
            profile.set_title("Surface profile  ·  A → B", loc="left")
            profile.spines[["top", "right"]].set_visible(False)
            profile.grid(axis="y", color="#cfc9bb", lw=.55)
            if oblique:
                plot_mesh_cut(fig.add_subplot(1, panels, 3, projection="3d"), source, start, end, colors)
            fig.savefig(output, facecolor=fig.get_facecolor(),
                        metadata={"Date": None} if output.suffix.lower() == ".svg" else {})
        finally:
            plt.close(fig)
    return xy, elevations


def demo(output, oblique=False):
    import numpy as np
    from rasterio.io import MemoryFile
    from rasterio.transform import from_origin

    # A synthetic valley curves across the map. The low point of the cut is off-centre.
    row, col = np.mgrid[0:80, 0:110]
    axis = 65 + 10 * np.sin(row / 18)
    heights = 30 + .32 * (80 - row) + 110 * (1 - np.exp(-((col - axis) / 25) ** 2))
    with MemoryFile() as memory:
        with memory.open(driver="GTiff", height=80, width=110, count=1, dtype="float32",
                         transform=from_origin(500000, 3000800, 10, 10), crs="EPSG:32636") as ds:
            ds.write(heights.astype("float32"), 1)
            ds.set_band_unit(1, "m")
            return draw(ds, (500075, 3000405), (501025, 3000405), output, oblique)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--dem", type=Path, help="projected local elevation raster; band 1")
    group.add_argument("--demo", action="store_true", help="use the synthetic valley")
    parser.add_argument("--start", nargs=2, type=float, metavar=("X", "Y"))
    parser.add_argument("--end", nargs=2, type=float, metavar=("X", "Y"))
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--oblique", action="store_true", help="add a PyVista mesh cut and an oblique view")
    args = parser.parse_args()
    if args.output.suffix.lower() not in {".svg", ".png"}:
        parser.error("Output must be .svg or .png.")
    if args.dem and (args.start is None or args.end is None):
        parser.error("A local DEM requires both --start and --end.")
    if args.demo and (args.start is not None or args.end is not None):
        parser.error("--demo uses the atlas transect. Supply --dem for a different cut.")
    try:
        if args.demo:
            demo(args.output, args.oblique)
        else:
            import rasterio
            with rasterio.open(args.dem) as ds:
                draw(ds, tuple(args.start), tuple(args.end), args.output, args.oblique)
    except (ImportError, OSError, ValueError) as exc:
        parser.exit(1, f"Could not draw section: {exc}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
