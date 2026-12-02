#!/usr/bin/env python3
"""Read the SGI valley landmarks from the source plate and project a shared west view."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SCENE = ROOT / "references/valley-viewpoint-anchors.json"
WEST_VERTICAL_LIMITS = (-2510, 3555)


def back_project(camera, width, height, pixel, depth=None):
    x, y = pixel
    east, north, elev = camera["position"]
    focal = camera["focal_px"]
    pitch = np.radians(camera["pitch_down_deg"])
    u, v = (x - width / 2) / focal, (height / 2 - y) / focal
    north_ray = np.cos(pitch) + v * np.sin(pitch)
    up_ray = -np.sin(pitch) + v * np.cos(pitch)
    # Pale banks/vegetation sit near the water grade in this approximate reconstruction.
    scale = ((depth - north) / north_ray if depth is not None
             else (25 + .006 * north - elev) / (up_ray - .006 * north_ray))
    return np.array([east + u * scale, north + north_ray * scale, elev + up_ray * scale])


def read_model(scene):
    camera = scene["source_camera"]
    width, height = scene["canvas_px"]
    river = np.array([back_project(camera, width, height, pixel) for pixel in scene["river_upstream_to_downstream_px"]])
    landmarks = {}
    for landmark in scene["landmarks"]:
        point = back_project(camera, width, height, landmark["pixel"], landmark.get("depth_n"))
        if "river_index" in landmark:
            point = river[landmark["river_index"]]
        cap = back_project(camera, width, height, landmark["cap_pixel"], point[1] + 100) if "cap_pixel" in landmark else None
        landmarks[landmark["id"]] = {**landmark, "point": point, "cap": cap}
    return river, landmarks


def west_screen(xyz, pitch=29):
    angle = np.radians(pitch)
    east, north, height = np.moveaxis(xyz, -1, 0)
    return np.stack((-north, east * np.sin(angle) + height * np.cos(angle)), axis=-1)


def validate_model(river, landmarks):
    assert np.all(np.diff(river[:, 1]) < 0) and np.all(np.diff(river[:, 2]) < 0), "The river runs continuously downhill toward the south"
    positions = {key: value["point"] for key, value in landmarks.items()}
    assert all(positions[key][1] > positions["H"][1] for key in ("P1", "P2", "P3"))
    assert positions["H"][1] > positions["B1"][1] > positions["B2"][1] > positions["D"][1]
    channel_east = lambda north: np.interp(north, river[::-1, 1], river[::-1, 0])
    assert all(positions[key][0] > channel_east(positions[key][1]) for key in ("O1", "O2", "R", "T3"))
    assert all(positions[key][0] < channel_east(positions[key][1]) for key in ("T1", "T2", "T4"))
    for previous, following in zip(("H", "B1", "B2"), ("B1", "B2", "D")):
        assert west_screen(positions[previous])[0] < west_screen(positions[following])[0]
    horizontal_limits = (-max(point[1] for point in positions.values()) - 910, -river[-1, 1] + 460)
    for point in positions.values():
        x, y = west_screen(point)
        assert horizontal_limits[0] < x < horizontal_limits[1] and WEST_VERTICAL_LIMITS[0] < y < WEST_VERTICAL_LIMITS[1]


def plot_west(ax, river, landmarks, annotated=False):
    north = np.linspace(river[-1, 1] - 460, max(entry["point"][1] for entry in landmarks.values()) + 910, 182)
    east = np.linspace(-5200, 4650, 170)
    e, n = np.meshgrid(east, north)
    ce = np.interp(n, river[::-1, 1], river[::-1, 0])
    along = np.clip((n + 1600) / 8500, 0, 1)
    separation = np.abs(e - ce)
    floor = 25 + n * .006
    side_height = 380 + 125 * np.cos(n / 950)
    wash_width = 280 - 120 * along
    in_headwaters = n >= river[0, 1]
    relief = side_height * (1 - np.exp(-np.maximum(separation - wash_width, 0) / 2500)) ** 1.58
    peak_shoulder = np.zeros_like(e)
    for key, width_e, width_n in (("P1", 2100, 1700), ("P2", 2300, 1650), ("P3", 1950, 1350)):
        px, py, pz = landmarks[key]["point"]
        distance = np.hypot((e - px) / width_e, (n - py) / width_n)
        ridges = 0.92 + .08 * np.cos(7 * np.arctan2(n - py, e - px))
        summit = (pz - 120) * np.exp(-1.65 * distance ** 1.1) * ridges
        peak_shoulder = np.maximum(peak_shoulder, summit)
    peak_shoulder *= np.where(in_headwaters, 1, np.clip(separation / 1250, 0, 1) ** 1.6)
    head_e, head_n, _ = river[0]
    mouth = np.exp(-((n - head_n - 105) / 750) ** 2)
    for side in (-1, 1):
        spur = np.exp(-((e - head_e - side * 580 - side * (n - head_n) * .18) / 620) ** 2)
        peak_shoulder += 335 * mouth * spur * np.clip((separation - 110) / 440, 0, 1)
    texture = 18 * np.sin(e / 205 + n / 365) * np.cos(e / 415 - n / 254)
    z = floor + relief + peak_shoulder + texture * np.clip(separation / 1000, 0, 1)
    exposed_stone = np.zeros_like(e)
    strata = np.zeros_like(e)
    for index, key in enumerate(("O1", "O2")):
        px, py, _ = landmarks[key]["point"]
        cap = landmarks[key]["cap"][2]
        offset = e - px - (n - py) * (.10 if index == 0 else -.17) + 44*np.sin(n/135) + 23*np.sin(n/70)
        north_falloff = np.exp(-((n - py) / (620 if index == 0 else 510)) ** 2)
        # Each face climbs into a continuous eastern hillside.
        ramp = np.clip(offset / 620 + .42, 0, 1)
        z += np.maximum(cap - 105, 50) * north_falloff * ramp
        strength = north_falloff**1.65 * np.clip(ramp*10, 0, 1) * np.clip((1-ramp)*9, 0, 1)
        strongest = strength > exposed_stone
        exposed_stone = np.maximum(exposed_stone, strength)
        strata[strongest] = np.floor((ramp[strongest] + .03*np.sin(n[strongest]/142)) * landmarks[key]["face_bands"])
    vertices = west_screen(np.stack((e, n, z), axis=-1))
    triangles = np.stack((
        vertices[:-1, :-1], vertices[:-1, 1:], vertices[1:, 1:], vertices[1:, :-1],
    ), axis=2).reshape(-1, 4, 2)
    dz_n, dz_e = np.gradient(z, north[1] - north[0], east[1] - east[0])
    illumination = np.clip((.73 + .49 * dz_e + .31 * dz_n) / np.sqrt(1 + dz_e**2 + dz_n**2), .28, .92)
    sand = np.array([.89, .69, .44])
    stone = np.array([.58, .48, .49])
    fraction = np.clip(peak_shoulder / 850, 0, .9)[..., None]
    color = sand + (stone - sand) * fraction
    color = np.clip(color * (.70 + .47 * illumination[..., None]) + .046 * illumination[..., None], 0, 1)
    bedding_color = np.where(strata[...,None] % 2 == 0, [.89,.68,.44], [.71,.48,.28])
    bedding_color *= .74 + .30 * illumination[...,None]
    color += (bedding_color - color) * exposed_stone[...,None]
    # Paint from east (far) to west (near).
    order = np.argsort(-e[:-1, :-1].ravel(), kind="stable")
    ax.axhspan(-3000, -2150, color="#d6ae75", zorder=0)
    ax.add_collection(PolyCollection(triangles[order], facecolors=color[:-1,:-1].reshape(-1,3)[order], edgecolors="face", linewidth=.14))
    sampled_n = np.linspace(river[0, 1], river[-1, 1], 480)
    sampled_e = np.interp(sampled_n, river[::-1,1], river[::-1,0])
    water_z = 25 + sampled_n * .006 + 9
    half_width = 74 + 87 * np.linspace(0,1,len(sampled_n))
    channel_w = west_screen(np.stack((sampled_e-half_width, sampled_n, water_z), axis=-1))
    channel_e = west_screen(np.stack((sampled_e+half_width, sampled_n, water_z), axis=-1))
    channel = np.vstack((west_screen(river[0]), channel_w, channel_e[::-1]))
    ax.fill(channel[:,0], channel[:,1], color="#247c86", ec="#225f64", lw=.8, zorder=4)
    for fraction, opacity in ((-.32,.40),(.17,.35),(.61,.32)):
        current = west_screen(np.stack((sampled_e + half_width*fraction, sampled_n, water_z+7), axis=-1))
        ax.plot(*current.T, color="#8eced1", alpha=opacity, lw=1.4, zorder=5)
    for key, direction in (("B1",1),("B2",-1)):
        bend = landmarks[key]["point"][1]
        within = np.abs(sampled_n - bend) < 340
        bar_n = sampled_n[within]
        center = sampled_e[within] + direction*half_width[within]
        bar_e = center - direction*(.73*half_width[within]) * np.maximum(0, 1-((bar_n-bend)/350)**2)
        shape = west_screen(np.stack((np.concatenate((center,bar_e[::-1])),np.concatenate((bar_n,bar_n[::-1])),
                                      np.concatenate((water_z[within]+11,water_z[within][::-1]+11))),axis=-1))
        ax.fill(*shape.T, color="#f8d59d", ec="#ac824a", lw=.45, zorder=6)
    rng = np.random.default_rng(197)
    for key, data in landmarks.items():
        px, py, pz = data["point"]
        if data["kind"] not in ("trees", "boulder"):
            continue
        ix = np.argmin(np.abs(east-px))
        iy = np.argmin(np.abs(north-py))
        ground = z[iy, ix]
        if data["kind"] == "boulder":
            x, y = west_screen(np.array([px,py,ground]))
            ax.fill([x-93,x-69,x+5,x+69,x+92,x+58,x-73],
                    [y+2,y+39,y+76,y+59,y+14,y-8,y-12], color="#746258", ec="#443d37", lw=.9,zorder=7)
            ax.fill([x-69,x+5,x+69,x+17,x-29],[y+39,y+76,y+59,y+34,y+21],color="#a68d74",zorder=8)
            continue
        for i in range(data["count"]):
            de, dn = rng.uniform(-150,150,2)
            x, y = west_screen(np.array([px+de,py+dn,ground]))
            tree_h = rng.uniform(46,100)
            ax.plot([x,x+6],[y,y+tree_h*.77], color="#553d26", lw=1.2, zorder=7)
            ax.scatter([x-7,x+7,x+3],[y+tree_h*.75,y+tree_h*.87,y+tree_h],
                       s=[15,15,19], c=["#607647","#56663e","#879958"], edgecolors="#4b5932", linewidth=.35,zorder=8)
    ax.set_xlim(-north[-1], -north[0])
    ax.set_ylim(*WEST_VERTICAL_LIMITS)
    ax.set_aspect("equal")
    ax.set_facecolor("#a9ccd7")
    if annotated:
        for key, item in landmarks.items():
            point = item["point"]
            if key.startswith("O"):
                point = point.copy()
                point[2] = landmarks[key]["cap"][2] * .68
            x, y = west_screen(point)
            ax.annotate(key, (x,y), xytext=(3, 7), textcoords="offset points", fontsize=8,
                        weight="bold", color="#17343b",
                        bbox=dict(boxstyle="round,pad=.18", fc="#fcf3d8", ec="none"), zorder=10)


def render(output, scene):
    source_image = ROOT / scene["source"]
    if sha256(source_image.read_bytes()).hexdigest() != scene["source_sha256"]:
        raise ValueError("The source plate differs from the one used to trace the anchors.")
    river, landmarks = read_model(scene)
    validate_model(river, landmarks)
    output.mkdir(parents=True, exist_ok=True)
    fig = plt.figure(figsize=(15.36, 10.24), dpi=100)
    view = fig.add_axes([0, 0, 1, 1])
    plot_west(view, river, landmarks)
    view.set_xticks([]); view.set_yticks([])
    fig.savefig(output / "west-projection.png")
    plt.close(fig)

    fig, axes = plt.subplots(1, 3, figsize=(21, 7.5), layout="constrained", dpi=100)
    source, plan, projected = axes
    with Image.open(source_image) as image:
        if list(image.size) != scene["canvas_px"]:
            raise ValueError("Source dimensions do not match the traced anchor grid.")
        source.imshow(np.asarray(image.convert("RGB")))
    source.set_title("Source plate · visible anchors", loc="left", weight="bold")
    source.axis("off")
    plan.set_title("Reconstructed plan · north up", loc="left", weight="bold")
    projected.set_title("West projection · north at left", loc="left", weight="bold")
    plan.set_aspect("equal")
    plan.set_facecolor("#f0e9da")
    plan.plot(river[:,0], river[:,1],color="#187987",linewidth=3)
    for key, item in landmarks.items():
        px, py = item["pixel"]
        e, n, _ = item["point"]
        source.annotate(key, (px,py), xytext=(5,5), textcoords="offset points", weight="bold", fontsize=9,
                        bbox=dict(boxstyle="round,pad=.2", fc="#fcf3d8", ec="none"))
        plan.scatter(e,n,color="#793e24",s=15)
        plan.annotate(key,(e,n),xytext=(4,4),textcoords="offset points", fontsize=9,weight="bold")
    plan.annotate("look east", (20, 2150), xytext=(-5100,2150), arrowprops={"arrowstyle":"->","lw":2,"color":"#673521"},
                  color="#673521")
    plan.set_xlim(-5550, 4000)
    plan.set_ylim(-1750, 6900)
    plan.set_xlabel("Conceptual east / west")
    plan.set_ylabel("Conceptual north / south")
    plan.set_xticks([])
    plan.set_yticks([])
    plot_west(projected, river, landmarks, annotated=True)
    projected.set_xticks([])
    projected.set_yticks([])
    fig.savefig(output / "valley-viewpoint-evidence.png")
    plt.close(fig)
    evidence = {key: {"source_px":item["pixel"], "conceptual_position":item["point"].round(3).tolist(),
                      "west_projection":west_screen(item["point"]).round(3).tolist()} for key,item in landmarks.items()}
    (output / "landmarks.json").write_text(json.dumps(evidence,indent=2)+"\n",encoding="utf-8")
    print(f"Verified source-to-downstream order, mountain headwaters, all {len(landmarks)} landmarks and near/far bank assignment.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    render(parser.parse_args().output, json.loads(SCENE.read_text(encoding="utf-8")))
