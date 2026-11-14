# التشغيل المحلي والفحوص · Local development

[التعريف بالعربية](README.md) · [English overview](README.md#english)

الصفحة التعريفية ثابتة، بملفات HTML وCSS وJavaScript وأصول المعرض المحلية، دون مرحلة بناء. العربية هي البداية؛ يتيح زر اللغة الإنجليزية، أو الرابط index.html?lang=en.

The showcase is a static site with local assets and no build step. Arabic is the default; use the language control or index.html?lang=en for English.

## المعاينة المحلية · Local preview

من جذر مجلد المهارة / From the skill directory:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

افتح [المعاينة المحلية](http://127.0.0.1:8000). وجود الصفحة في المستودع لا يعني نشرها أو تفعيل GitHub Pages تلقائيًا.

Open the local preview above. Keeping the page in a repository does not publish it or enable GitHub Pages.

## الفحوص · Checks

تحتاج فحوص الصور إلى Python وPillow / Image checks require Python and Pillow:

```sh
python -B scripts/validate_skill.py
python -B -m unittest discover -s tests -v
node --check web/i18n.js
node --check web/site.js
```

هذه الفحوص تتحقق من الحزمة وأدواتها. تُراجع الترجمة والاتجاه والتفاعل والتجاوب في المتصفح؛ أما دقة الرسوم والعلاقات العلمية فتحتاج إلى فحص الناتج الفعلي.

These checks cover package integrity and helpers. Review languages, direction, interaction and responsive layouts in a browser. Scientific fidelity and camera accuracy require actual rendered-image assessment.

## الترجمة · Translation

النص العربي موجود في HTML كي تظل الصفحة مقروءة دون JavaScript. يتضمن web/i18n.js المقابل الإنجليزي للنصوص والعناوين وخصائص الإتاحة. عند تعديل نص عربي، حدّث ترجمته هناك أيضًا. نصوص الطلبات والرسائل المتغيرة موجودة في web/site.js باللغتين.

Arabic lives in the HTML as a readable no-JavaScript default. The local dictionary in web/i18n.js supplies English text and accessibility attributes. Keep it in sync when changing Arabic copy. Dynamic requests and feedback are defined in both languages in web/site.js.

## الأصول الكبيرة · Large assets

تُحفظ خريطة العالم الأصلية باستخدام Git LFS. بعد الاستنساخ / The full-resolution world map uses Git LFS. After cloning:

```sh
git lfs install
git lfs pull
```

قد يختلف تضمين أصول LFS عند تنزيل ZIP. راجع [توثيق GitHub للملفات الكبيرة](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage).

LFS asset inclusion in ZIP downloads can vary. Consult the linked GitHub documentation.
