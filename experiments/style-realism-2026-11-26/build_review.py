"""Assemble the requested comparison and viewer from the original trial images."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
import hashlib
import html
import json
import math

ROOT = Path(__file__).resolve().parent
PLAN = json.loads((ROOT / "trial-plan.json").read_text(encoding="utf-8"))
MODELS = PLAN["profiles"]
THUMBS = ROOT / "review"
THUMBS.mkdir(exist_ok=True)
records = []
for item in MODELS:
    path = ROOT / "models" / f"{item['id']}.png"
    with Image.open(path) as original:
        original.load()
        image = original.convert("RGB")
        size = image.size
        thumb = ImageOps.contain(image, (720, 480))
        thumb.save(THUMBS / f"{item['id']}.webp", quality=87)
    records.append(dict(item, file=path.relative_to(ROOT).as_posix(), width=size[0], height=size[1],
                        sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
if len({r["sha256"] for r in records}) != len(records):
    raise ValueError("Two candidate files are byte-identical.")

font_path = Path("C:/Windows/Fonts/segoeui.ttf")
title_font = ImageFont.truetype(str(font_path), 36)
label_font = ImageFont.truetype(str(font_path), 20)
small_font = ImageFont.truetype(str(font_path), 17)
tile_w, tile_h, gap, columns = 512, 385, 24, 4
rows = math.ceil(len(records) / columns)
board = Image.new("RGB", (columns * tile_w + (columns + 1) * gap, 100 + rows * (tile_h + gap)), "#f4f1e8")
pen = ImageDraw.Draw(board)
pen.text((gap, 15), "ILLUSTRATION STYLE & REALISM CONTROL", fill="#183f45", font=title_font)
pen.text((gap, 62), "ISTYLE-01  |  Same source scene  |  Experimental profiles for review", fill="#4e6263", font=small_font)
for index, record in enumerate(records):
    x, y = gap + index % columns * (tile_w + gap), 100 + index // columns * (tile_h + gap)
    with Image.open(ROOT / record["file"]) as original:
        tile = ImageOps.contain(original.convert("RGB"), (tile_w, 342))
    board.paste(tile, (x + (tile_w - tile.width) // 2, y))
    pen.text((x + 4, y + 347), record["label"], fill="#183f45", font=label_font)
board.save(ROOT / "comparison.png", optimize=True)
board.thumbnail((1600, 1600))
board.save(ROOT / "comparison-preview.webp", quality=88)
(ROOT / "models-manifest.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

options = "".join(f'<option value="{r["id"]}">{html.escape(r["label"])}</option>' for r in records)
supplement_cards = []
for identifier, label in (("sgi-pictorial-atlas", "أطلس SGI المرسوم"), ("sgi-hybrid-illustration", "هجين SGI المستند إلى البانورامات")):
    source = ROOT / "supplement" / f"{identifier}.png"
    if source.is_file():
        with Image.open(source) as original:
            thumb = ImageOps.contain(original.convert("RGB"), (720, 480))
            thumb.save(THUMBS / f"{identifier}.webp", quality=88)
        supplement_cards.append(f'<figure><a href="supplement/{identifier}.png"><img src="review/{identifier}.webp" alt="{label}"></a><figcaption>{label}</figcaption></figure>')
supplement = ('<h2>البانورامات أساس الأسلوب، ثم الاتجاه الهجين</h2><p>المثالان الإضافيان يستندان إلى البانورامات كمرجع أساسي لهوية الرسم. يضيف الهجين تفاصيل واقعية انتقائية للخامات. تُحفظ ملاحظات خريطة العالم ضمن مسار الخرائط واشتراطات البيانات. <a href="07-reference-style-audit.md">الدراسة والتوضيح</a> · <a href="08-hybrid-profile.md">خصائص الهجين</a> · <a href="supplement/hybrid-details.png">قصاصات المواد</a></p><a href="supplement/hybrid-comparison.png"><img src="supplement/hybrid-comparison.webp" alt="مقارنة أطلس SGI وواقعية 60% والهجين على نفس الوادي"></a><div class="compare">' + "".join(supplement_cards) + '</div>') if supplement_cards else ''

extra_sources = [("supplement/sgi-pictorial-atlas.png", "SGI Pictorial Atlas"),
                 ("models/realism-60.png", "Adjustable Realism - 60%"),
                 ("supplement/sgi-hybrid-illustration.png", "SGI Hybrid Illustration")]
if all((ROOT / path).is_file() for path, _ in extra_sources):
    wide = Image.new("RGB", (2376, 648), "#f4f1e8")
    draw = ImageDraw.Draw(wide)
    draw.text((18, 12), "PANORAMIC FOUNDATION + SELECTIVE NATURALISTIC DETAIL", font=title_font, fill="#183f45")
    for col, (path, label) in enumerate(extra_sources):
        x = 18 + col * 786
        draw.text((x, 72), label, font=label_font, fill="#183f45")
        with Image.open(ROOT / path) as source:
            tile = source.convert("RGB").resize((768, 512), Image.Resampling.LANCZOS)
        wide.paste(tile, (x, 110))
    wide.save(ROOT / "supplement/hybrid-comparison.png", optimize=True)
    wide.thumbnail((1800, 1800))
    wide.save(ROOT / "supplement/hybrid-comparison.webp", quality=89)
    crop_specs = [("Sandstone", (850, 340, 1310, 510)),
                  ("Water", (380, 830, 740, 1010)),
                  ("Foliage", (740, 510, 1040, 640))]
    detail_board = Image.new("RGB", (2232, 1060), "#f4f1e8")
    draw = ImageDraw.Draw(detail_board)
    for col, (path, label) in enumerate(extra_sources):
        x = 18 + col * 738
        draw.text((x, 15), label, font=label_font, fill="#183f45")
        with Image.open(ROOT / path) as source:
            for row, (material, box) in enumerate(crop_specs):
                y = 60 + row * 328
                draw.text((x, y), material, font=small_font, fill="#183f45")
                tile = ImageOps.contain(source.convert("RGB").crop(box), (720, 280))
                detail_board.paste(tile, (x, y + 30))
    detail_board.save(ROOT / "supplement/hybrid-details.png", optimize=True)
    (ROOT / "supplement/comparison-crops.json").write_text(json.dumps(dict(
        source_size=[1536, 1024], crop_coordinates="left, top, right, bottom in original pixels",
        crops=[dict(material=label, box=list(box)) for label, box in crop_specs]), indent=2) + "\n", encoding="utf-8")
cards = "".join(
    f'<a class="card" href="{r["file"]}" data-model="{r["id"]}">'
    f'<img src="review/{r["id"]}.webp" width="720" height="480" loading="lazy" alt="{html.escape(r["label"])}">'
    f'<strong>{html.escape(r["label"])}</strong><span>{r["width"]} × {r["height"]}</span></a>'
    for r in records
)
page = """<!doctype html>
<html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>تجربة الأساليب ودرجات الواقعية · SGI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f5f2e9;color:#193b43;font:17px/1.8 Inter,"Segoe UI",sans-serif}
main{max-width:1450px;margin:auto;padding:32px 24px}h1{font-size:clamp(27px,4vw,44px);line-height:1.3}
h2{font-size:26px;margin-top:38px}a{color:#0d6472}p{max-width:1000px}nav{display:flex;flex-wrap:wrap;gap:18px}
img{display:block;width:100%;height:auto}figure{margin:0}label{display:block}select,button{font:inherit;padding:9px 15px;border:1px solid #849b9c;border-radius:5px;background:#fffdf7;color:inherit}
.compare{display:grid;grid-template-columns:1fr 1fr;gap:20px;direction:ltr}.compare img{margin-top:12px}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;direction:ltr}.card{background:#fffdf7;border:1px solid #c6d1ce;border-radius:7px;overflow:hidden;text-decoration:none}.card strong,.card span{display:block;padding:0 14px}.card strong{margin-top:8px}.card span{font-size:14px;margin-bottom:11px}
dialog{max-width:96vw;max-height:96vh;padding:16px;border:1px solid #8c9b96;background:#f5f2e9}dialog:modal{overscroll-behavior:contain}dialog::backdrop{background:#132b33df;overflow:hidden;overscroll-behavior:contain}
dialog h2{margin:0 0 8px;font-size:22px}a:focus-visible,button:focus-visible,select:focus-visible{outline:3px solid #0d6472;outline-offset:4px}
dialog img{max-height:80vh;object-fit:contain}dialog button{margin-bottom:10px}.note{padding:14px 18px;background:#e5ece5;border-right:3px solid #557b65}
@media(max-width:760px){.cards,.compare{grid-template-columns:1fr}main{padding:20px 14px}nav{gap:10px 20px}}
</style>
<main><h1>تجربة الأساليب والتحكم في الواقعية</h1>
<p class="note">المشهد نفسه في 12 معالجة بصرية. التدرج واضح في المستويات الأولى، والدرجات العليا متقاربة. عُرضت النسخة المصححة من 90% مع الاحتفاظ بالمحاولة الأولى. راجع تقريري العلم والتدرج قبل اتخاذ قرار الدمج.</p>
<nav><a href="01-comparison-and-plan.md">المقارنة مع المهارة الحالية</a><a href="02-style-profiles.md">خصائص المستويات</a><a href="04-science-review.md">التقييم العلمي</a><a href="05-visual-progression.md">تقييم التدرج</a><a href="06-integration-plan.md">خطة الدمج</a><a href="prompts.json">الأوامر المستخدمة</a></nav>
<h2>لوحة المقارنة</h2><a href="comparison.png"><img src="comparison-preview.webp" alt="لوحة تضم الأساليب الاثني عشر وأسماءها"></a>
<h2>قارن نسختين</h2><p>اختر صورتين متجاورتين أو مختلفتين. استخدم الصور الأصلية لمراجعة التفاصيل الدقيقة.</p>
<div class="compare"><figure><label for="left">First image</label><select id="left">OPTIONS</select><img id="left-image" alt="First selected model"></figure>
<figure><label for="right">Second image</label><select id="right">OPTIONS</select><img id="right-image" alt="Second selected model"></figure></div>
<h2>النماذج منفردة</h2><p>اضغط على أي نموذج لفتحه بالحجم الأصلي.</p><div class="cards">CARDS</div>
SUPPLEMENT
<dialog id="viewer" aria-labelledby="viewer-title"><h2 id="viewer-title"></h2><button id="close" autofocus>إغلاق</button><img id="large" alt=""></dialog>
</main><script>
const records=RECORDS;const byId=new Map(records.map(r=>[r.id,r]));
for(const side of ['left','right']){const select=document.getElementById(side),image=document.getElementById(side+'-image');
select.value=side==='left'?'realism-10':'realism-100';const update=()=>{const r=byId.get(select.value);image.src=r.file;image.alt=r.label;};select.addEventListener('change',update);update();}
const viewer=document.getElementById('viewer'),large=document.getElementById('large');
document.querySelectorAll('[data-model]').forEach(link=>link.addEventListener('click',event=>{if(!viewer.showModal)return;event.preventDefault();const r=byId.get(link.dataset.model);large.src=r.file;large.alt=r.label;document.getElementById('viewer-title').textContent=r.label;viewer.showModal();}));
document.getElementById('close').addEventListener('click',()=>viewer.close());
</script></html>"""
page = page.replace("OPTIONS", options).replace("CARDS", cards).replace("SUPPLEMENT", supplement).replace("RECORDS", json.dumps(records, ensure_ascii=False))
(ROOT / "index.html").write_text(page, encoding="utf-8")
print(f"{len(records)} originals read back. Comparison and viewer created.")
