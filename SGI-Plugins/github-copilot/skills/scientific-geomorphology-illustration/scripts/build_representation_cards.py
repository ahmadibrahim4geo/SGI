#!/usr/bin/env python3
"""Build eight illustrated teaching examples for SGI's representation guide."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "references/representations"
SIZE = (540, 360)
INK = "#173738"
PAPER = "#edf1e8"


def source(path, center=(0.5, 0.5)):
    with Image.open(ROOT / path) as image:
        return ImageOps.fit(image.convert("RGB"), SIZE, Image.Resampling.LANCZOS, centering=center)


def dune_pair():
    image = Image.new("RGB", SIZE, "#edc995")
    with Image.open(ROOT / "references/atlas/dunes-west.webp") as plate:
        plate = ImageOps.contain(plate.convert("RGB"), SIZE, Image.Resampling.LANCZOS)
        image.paste(plate, (0, (SIZE[1]-plate.height)//2))
    return image


def font(size):
    return ImageFont.load_default(size=size)


def delta_plan():
    image = Image.new("RGB", SIZE, "#407b97")
    draw = ImageDraw.Draw(image)
    shore = [(0, 134), (38, 155), (88, 160), (141, 208), (187, 228), (224, 257), (273, 272),
             (327, 257), (378, 218), (431, 195), (494, 168), (539, 161)]
    draw.polygon([(0, 0), (539, 0), *reversed(shore)], fill="#c7bd85")
    draw.polygon([(255, 58), (374, 142), (424, 184), (376, 221), (324, 256), (272, 269), (210, 243),
                  (151, 210), (160, 177)], fill="#9fac73")
    for path in [
        [(307, 0), (286, 34), (259, 53), (254, 82), (266, 111), (247, 148)],
        [(260, 104), (296, 121), (327, 145), (353, 150), (382, 181), (433, 198)],
        [(249, 140), (210, 146), (188, 174), (150, 185), (131, 207)],
        [(246, 138), (249, 181), (230, 199), (236, 223), (222, 254)],
        [(251, 173), (285, 189), (302, 206), (292, 234), (279, 270)],
        [(333, 147), (323, 173), (344, 196), (337, 224), (353, 245)],
        [(195, 168), (163, 157), (139, 162), (116, 185)],
    ]:
        width = 9 if path[0][1] == 0 else 5
        draw.line(path, fill="#246078", width=width+2, joint="curve")
        draw.line(path, fill="#68aabc", width=width, joint="curve")
    draw.line(shore, fill="#e3cd96", width=2, joint="curve")
    draw.line([(31, 66), (31, 39)], fill=INK, width=2)
    draw.polygon([(31, 34), (26, 45), (36, 45)], fill=INK)
    draw.text((26, 15), "N", fill=INK, font=font(15))
    for x, y in [(30, 270), (63, 244), (105, 276), (172, 289), (367, 275), (408, 250), (470, 221)]:
        draw.line([(x, y), (x+17, y+2), (x+32, y)], fill="#68a0b1", width=2)
    return image


def volcanic_block():
    image = Image.new("RGB", SIZE, PAPER)
    draw = ImageDraw.Draw(image)
    grid = np.linspace(-1, 1, 65)
    e, n = np.meshgrid(grid, grid)
    radius = np.hypot(e + .12, n - .14)
    z = 1.88 * np.maximum(0, 1 - radius / 1.13)**1.8
    z -= .53 * np.exp(-(radius / .112)**2)
    z += .06*np.sin(np.arctan2(n-.14, e+.12)*10)*np.exp(-((radius-.42)/.32)**2)
    z += .10*np.cos(e*5)*np.cos(n*3)
    dz_n, dz_e = np.gradient(z, grid, grid)
    light = np.clip(.62 + (-.34*dz_e+.24*dz_n)/np.sqrt(1+dz_e**2+dz_n**2), .22, .98)

    def project(x, y, h):
        return (265 + x*155 + y*91, 195 + x*33 - y*61 - h*97)

    def edge(indices, tint):
        points = [project(e[a,b], n[a,b], z[a,b]) for a,b in indices]
        draw.polygon([*points, *[project(e[a,b], n[a,b], -.41) for a,b in reversed(indices)]], fill=tint)

    end = len(grid)-1
    edge([(0, col) for col in range(end+1)], "#8e6a57")
    edge([(row, end) for row in range(end+1)], "#684f47")
    for row in range(end-1, -1, -1):
        for col in range(end):
            corners = [(row,col),(row,col+1),(row+1,col+1),(row+1,col)]
            r=radius[row,col]
            blend = np.clip((r-.50)/.35, 0, 1)
            base = np.array([166, 120, 95])*(1-blend)+np.array([172, 166, 122])*blend
            if r<.119:
                base = np.array([111, 77, 63])
            color = tuple(np.clip(base*(.61+light[row,col]*.61), 0, 255).astype(int))
            draw.polygon([project(e[a,b], n[a,b], z[a,b]) for a,b in corners], fill=color)
    ridge = [project(e[0,col], n[0,col], z[0,col]) for col in range(end+1)]
    draw.line(ridge, fill="#664f45", width=1)
    return image


def glacial_relief():
    x, y = np.meshgrid(np.linspace(-2.3, 2.3, SIZE[0]), np.linspace(-1.52, 1.52, SIZE[1]))
    trough = .33*np.sin(1.85*y) + .16*y
    wall = 1-np.exp(-(np.abs(x-trough)/.57)**4)
    peaks = np.zeros_like(x)
    for east,north,height,radius in [(-1.75,-.94,1.55,1.18),(-.94,-.30,1.62,.81),(-1.48,.85,1.44,.91),
                                      (1.37,-1.22,1.68,.98),(1.08,-.12,1.28,.68),(1.73,.63,1.62,.91),(1.03,1.42,1.52,.69)]:
        distance = np.hypot(x-east,(y-north)*1.08)
        ridges = np.cos(5*np.arctan2(y-north,x-east)+north)
        ridge = 1-.18*(1-ridges)*np.clip((distance/.72)**2, 0, 1)
        peaks = np.maximum(peaks,height*np.exp(-(distance/radius)**1.6)*ridge)
    rng = np.random.default_rng(57)
    texture = sum(np.asarray(Image.fromarray(rng.normal(0,strength,(n,n)).astype("float32")).resize(
                  SIZE,Image.Resampling.BICUBIC)) for n,strength in [(14,.045),(38,.013),(90,.004)])
    z = wall*(.47+peaks+texture)+.14*y
    dz_y,dz_x = np.gradient(z, 3.04/SIZE[1], 4.6/SIZE[0])
    light = np.clip(.56+(.58*dz_x+.39*dz_y)/np.sqrt(1+dz_x**2+dz_y**2), .18, .99)
    blue = np.clip(1 - (np.abs(x-trough)/.22)**4, 0, 1)*np.exp(-((y-.9)/.67)**4)*.68
    gray = (light*177 + 55)[...,None]
    color = gray*np.array([1, .98, .91])*(1-blue[...,None])+np.array([101, 152, 170])*blue[...,None]
    return Image.fromarray(np.clip(color,0,255).astype("uint8"))


def annotated_valley():
    image = source("references/styles/examples/japanese-anime.webp")
    draw = ImageDraw.Draw(image)
    marks = [((167, 126), (105, 111), "Headwater"), ((380, 146), (429, 110), "Rock bench"),
             ((358, 261), (418, 283), "Meander")]
    for feature, label, name in marks:
        draw.line([feature, label], fill="#fcf6df", width=2)
        x,y = feature
        draw.ellipse((x-3,y-3,x+3,y+3), fill="#fcf6df", outline=INK)
        x,y = label
        width = draw.textlength(name, font=font(15))+16
        draw.rounded_rectangle((x-width/2,y-12,x+width/2,y+12), radius=5, fill=INK)
        draw.text((x,y), name, anchor="mm", fill="white", font=font(15))
    return image


def meander_stages():
    image = Image.new("RGB", SIZE, "#f0edda")
    with Image.open(ROOT/"references/atlas/oxbow-illustrated.webp") as figure:
        panels = [(5,54,593,519),(607,54,1194,519),(1209,54,1795,519)]
        draw = ImageDraw.Draw(image)
        for i, box in enumerate(panels):
            x = 9+i*176
            panel = ImageOps.fit(figure.crop(box), (170, 219), Image.Resampling.LANCZOS)
            image.paste(panel,(x,63))
            draw.ellipse((x+71,23,x+99,51), fill=INK)
            draw.text((x+85,37), str(i+1), anchor="mm", fill="white", font=font(14))
            draw.text((x+85,322),("Meander","Neck cutoff","Oxbow lake")[i],anchor="mm",fill=INK,font=font(16))
        draw.line([(50,298),(490,298)], fill="#8f9a80", width=2)
        for x in (166,342):
            draw.polygon([(x,292),(x+9,298),(x,304)],fill=INK)
    return image


def main():
    examples = {
        "scientific-2d": dune_pair(),
        "panorama": source("assets/gallery/coastal-environment.webp", (0.5, .44)),
        "plan-view": delta_plan(),
        "block-diagram": volcanic_block(),
        "cutaway": source("assets/gallery/karst-environment.webp", (0.5, .63)),
        "process-sequence": meander_stages(),
        "shaded-relief": glacial_relief(),
        "annotated-panorama": annotated_valley(),
    }
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, image in examples.items():
        image.save(OUTPUT/f"{name}.webp", "WEBP", quality=90, method=6)
    print(f"Built {len(examples)} representation examples.")


if __name__ == "__main__":
    main()
