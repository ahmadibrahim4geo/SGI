# Canvas formats for screen and print

The brief sets the new canvas. Take explicit dimensions, a named standard, or a recorded selection delegated by the user. When the size is missing, offer a few formats suited to the intended use and ask the user to choose before rendering. A product example is a drawing reference. Use its dimensions only when the user explicitly asks to match that example's size. An existing image being edited retains its measured canvas unless the request changes it.

## Digital images

Use exact width × height in pixels when given. Keep the specified order. When a named standard is selected, use the dimensions below. A requested portrait variant swaps the listed width and height. A ratio or orientation describes the shape and still needs a pixel size or a chosen generator tier.

| Named format | Landscape width × height | Ratio |
|---|---:|---:|
| Full HD / FHD / 1080p | 1920 × 1080 | 16:9 |
| QHD / 1440p | 2560 × 1440 | 16:9 |
| 4K UHD | 3840 × 2160 | 16:9 |
| DCI 2K full container | 2048 × 1080 | 256:135 |
| DCI 4K full container | 4096 × 2160 | 256:135 |

For `2K` or `4K` alone, use the context if it unambiguously specifies a standard or a particular generator tier. Otherwise ask whether the user means a screen format, the cinema format, or the active model's tier. The brief can also specify custom pixels. Look up the model's actual pixel pair for its tier and aspect ratio, and communicate it when known. [ITU screen formats](https://www.itu.int/hub/2020/04/new-itu-reports-help-shape-next-tv-revolution-high-dynamic-range-hdr/) · [QHD dimensions](https://www.benq.com/en-us/knowledge-center/knowledge/what-is-hdr.html) · [DCI container dimensions](https://dcss.dcimovies.com/latest/dcss.html#decoder-specification)

Offer shapes that suit how the image will be viewed. These are composition options. Confirm the size or tier if it is absent.

| Shape | Common choices | Example use |
|---|---|---|
| Landscape | `16:9`, `4:3`, `3:2` | Slide, teaching figure or broad scene |
| Portrait | `9:16`, `3:4`, `2:3` | Mobile viewing or a vertical explanatory panel |
| Square | `1:1` | Self-contained figure or panel |
| Panorama | `21:9` or an explicit custom ratio | Long cross-section or wide landscape |

Canvas shape is independent of camera, 2D versus illustrated depth and the geographic boundary. Fit the scientific relationships to the chosen frame. Widening the canvas does not authorize more ground coverage or cropping required features.

## Print

| ISO A format | Portrait width × height (mm) |
|---|---:|
| A5 | 148 × 210 |
| A4 | 210 × 297 |
| A3 | 297 × 420 |
| A2 | 420 × 594 |
| A1 | 594 × 841 |
| A0 | 841 × 1189 |

Take portrait or landscape and the intended density from the brief. Swap the listed dimensions for landscape. Custom physical dimensions can use mm, cm or inches. Ask for any unresolved choice before rendering. If the user needs a starting point, offer 300 pixels per inch for raster print and use it once selected or expressly delegated. For example, A4 portrait at 300 PPI is **2480 × 3508 px** and A3 landscape at 300 PPI is **4961 × 3508 px**. Convert each edge using `round(mm × PPI / 25.4)` and keep the physical size and density with the recorded pixel target. The paper table gives trimmed dimensions. Include margins or bleed only according to the print brief. [ISO 216 table](https://preview.sist.si/sist-preview/36631/c0883203ea25445c9992bb09343620c5/ISO-216-2007.pdf)

## Confirm the target and check the model

> تحبها للشاشة ولا للطباعة؟ للشاشة أقدر أعرِض لك FHD أو 4K UHD أو مقاس مخصص، وللطباعة اختار مثلًا A4 أو A3. لو اخترت الطباعة، نحدد الاتجاه ودقة الطباعة قبل الرسم.

Use only the unresolved part of that question. An explicit size or binding publication requirement needs no repeated confirmation. State the exact selected pixel target. For print, also report paper format or physical dimensions, orientation and density.

Use the tables and conversion above or run the optional local helper with the selected settings:

```text
python -B scripts/resolve_canvas_size.py A3 --orientation landscape --ppi 300
python -B scripts/resolve_canvas_size.py UHD
python -B scripts/resolve_canvas_size.py 21x29.7 --unit cm --ppi 300
```

Use the resulting pixel target in `image-models-and-sizing.md` to confirm native support before generation. If the current model cannot output the chosen standard, explain its documented native sizes and agree on an available renderer or export method that meets the brief. A change to print metadata alone does not change pixel dimensions. After any agreed export, measure the actual final file and verify the physical page or print metadata if part of the deliverable.
