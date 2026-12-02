#!/usr/bin/env python3
"""Build compact style assets and the main index's static style section."""
from pathlib import Path
from PIL import Image, ImageOps
import argparse
import hashlib
import html
import json
import re

ROOT = Path(__file__).resolve().parents[1]


def build(index_only=False):
    folder = ROOT / "references/styles"
    registry = json.loads((folder / "registry.json").read_text(encoding="utf-8"))
    for name in ("examples", "thumbs"):
        (folder / name).mkdir(exist_ok=True)
    cards = []
    options = []
    family_order = {profile["id"]: index for index, profile in enumerate(registry["profiles"])}
    for item in sorted(registry["examples"], key=lambda entry: (family_order[entry["style_id"]], entry.get("realism_level") or 0)):
        identifier = item["id"]
        source = ROOT / item["source_png"]
        item["image"] = f"references/styles/examples/{identifier}.webp"
        item["thumbnail"] = f"references/styles/thumbs/{identifier}.webp"
        if source.is_file() and not index_only:
            source_digest = hashlib.sha256(source.read_bytes()).hexdigest()
            if item.get("source_png_sha256", source_digest) != source_digest:
                raise ValueError(f"Source changed: {identifier}")
            item["source_png_sha256"] = source_digest
            with Image.open(source) as original:
                image = original.convert("RGB")
                item["width"], item["height"] = image.size
                image.save(ROOT / item["image"], quality=92, method=6)
                ImageOps.contain(image, (640, 427)).save(ROOT / item["thumbnail"], quality=86, method=6)
        elif not (ROOT / item["image"]).is_file():
            raise ValueError(f"Missing source and compact image: {identifier}")
        item["sha256"] = hashlib.sha256((ROOT / item["image"]).read_bytes()).hexdigest()
        title, description = html.escape(item["title_ar"]), html.escape(item["description_ar"])
        options.append(f'<option value="{identifier}">{title}</option>')
        cards.append(f'''<article class="style-card" data-style-id="{identifier}" data-style-family="{item['style_id']}">
          <a href="{item['image']}" data-style-open aria-labelledby="style-title-{identifier}"><img src="{item['thumbnail']}" width="640" height="427" loading="lazy" decoding="async" alt="{title}"></a>
          <div class="card-body"><span class="card-category">دراسة أسلوب الرسم</span><h3 id="style-title-{identifier}">{title}</h3><span class="generator-credit">أُنتجت باستخدام ChatGPT</span><p>{description}</p></div></article>''')
    if not index_only:
        trial = ROOT / "experiments/style-realism-2026-11-26"
        for source, target in [("comparison-preview.webp", "comparison.webp"), ("supplement/hybrid-comparison.webp", "hybrid-comparison.webp")]:
            if (trial / source).is_file():
                (folder / target).write_bytes((trial / source).read_bytes())
        (folder / "registry.json").write_text(json.dumps(registry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    select_options = "".join(options)
    families = "".join(f'<option value="{profile["id"]}">{html.escape(profile["name_ar"])}</option>'
                       for profile in registry["profiles"])
    section = '''<!-- style-system:start -->
    <section class="section-space style-section" id="styles" aria-labelledby="styles-title"><div class="shell">
      <div class="section-heading"><div><p class="eyebrow">نظام أساليب الرسم والتحكم في الواقعية</p><h2 id="styles-title">وادٍ واحد. <em>كل أساليب الرسم.</em></h2></div><p class="section-summary">قارن أساليب الرسم على الوادي نفسه ومن الكادر نفسه.</p></div>
      <div class="style-intro"><div><h3>هوية بانورامية وخامات طبيعية أدق</h3><p>يحتفظ الهجين بالتجسيم المرسوم وألوان المواد الغنية، ويضيف تفاصيل انتقائية للصخر والماء والنبات. تنقل المراجع تقنية الرسم، ويتبع الموضوع والكاميرا طلبك.</p><p><strong>الاختيار الافتراضي للواقعية: 60%.</strong> بداية متوازنة لوضوح الظواهر العلمية. تُحترم النسبة الصريحة، وتظل 100% رسمًا توضيحيًا.</p></div><div><h3>ابنِ البيئة حول هدفك</h3><p>يستوضح الوكيل الظاهرة والمقاس والعرض والألوان وأولوية التفاصيل. تُدرس البيئات كنظم مترابطة وتُفحص التأثيرات الطبيعية للظواهر المجاورة.</p><p>تحتفظ الخرائط باشتراطات بيانات GIS والإسقاط والحدود وحماية العناصر.</p></div></div>
      <a href="references/styles/hybrid-comparison.webp"><img class="style-board" src="references/styles/hybrid-comparison.webp" width="1800" height="491" loading="lazy" alt="مقارنة الأطلس البانورامي والواقعية 60% والهجين على الوادي نفسه"></a>
      <details class="style-evidence"><summary>ما أظهره الاختبار البصري</summary><p>قارنت التجربة الأصلية أربعة عشر نموذجًا. تتميز درجات الواقعية الأولى وتتقارب الدرجات العليا. طُبّقت الأساليب التسعة المضافة على الوادي المرجعي أيضًا.</p><p>تصف النسب خصائص التوجيه الفني وليست إعدادات معايرة لأداة الصور. تُراجع الصحة العلمية بمعزل عن الواقعية البصرية.</p><a href="references/styles/trial-review.md">اقرأ نتائج التجربة وسجل المصادر</a> · <a href="references/illustration-style-system.md">تعليمات الأسلوب</a></details>
      <h3>قارن معالجتين</h3><div class="style-comparison">
        <figure><label for="style-left">المعالجة الأولى</label><select id="style-left">OPTIONS</select><a id="style-left-link" href="references/styles/examples/sgi-pictorial-atlas.webp"><img id="style-left-image" src="references/styles/examples/sgi-pictorial-atlas.webp" width="1536" height="1024" loading="lazy" alt="أطلس SGI البانورامي"></a></figure>
        <figure><label for="style-right">المعالجة الثانية</label><select id="style-right">OPTIONS</select><a id="style-right-link" href="references/styles/examples/sgi-hybrid-illustration.webp"><img id="style-right-image" src="references/styles/examples/sgi-hybrid-illustration.webp" width="1536" height="1024" loading="lazy" alt="رسم SGI الهجين"></a></figure></div>
      <h3>أمثلة الأساليب على الوادي</h3><label for="style-filter">تصفّح اتجاهًا للرسم</label><select id="style-filter"><option value="all">كل الأساليب</option>FAMILY_OPTIONS</select><p id="style-count" role="status">MODEL_COUNT نموذجًا للأساليب</p>
      <div class="style-grid">CARDS</div><p><a href="references/styles/comparison.webp">افتح لوحة مقارنة النماذج الاثني عشر</a> · <a href="references/adaptive-drawing-dialogue.md">كيف يفهم الوكيل الرسم المطلوب</a> · <a href="references/styles/registry.json">الأساليب والخصائص البصرية لكل درجة</a></p>
    </div></section>
    <dialog id="style-dialog" class="style-dialog" aria-labelledby="style-dialog-title" aria-describedby="style-dialog-description"><form method="dialog"><button class="dialog-close" autofocus>إغلاق المعاينة</button></form><h2 id="style-dialog-title"></h2><img id="style-dialog-image" width="1536" height="1024" alt=""><p id="style-dialog-description"></p><p class="generator-credit">أُنتجت باستخدام ChatGPT</p><a id="style-dialog-original">فتح الصورة</a></dialog>
    <!-- style-system:end -->'''.replace("FAMILY_OPTIONS", families).replace("OPTIONS", select_options).replace(
        "MODEL_COUNT", str(len(cards)).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))).replace("CARDS", "\n".join(cards))
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    if "<!-- style-system:start -->" in page:
        page = re.sub(r"<!-- style-system:start -->.*?<!-- style-system:end -->", lambda _: section, page, flags=re.DOTALL)
    else:
        marker = '    <section class="gallery-section section-space" id="gallery"'
        if marker not in page:
            raise ValueError("Gallery insertion point missing")
        page = page.replace(marker, section + "\n\n" + marker, 1)
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print(f"Built {len(cards)} style cards and compact image pairs.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--index-only", action="store_true", help="keep the existing compact images and build only the page")
    build(parser.parse_args().index_only)
