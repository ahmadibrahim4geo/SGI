# التشغيل المحلي والفحوص · Local development

[English README](README.md) · [الدليل العربي](README_AR.md)

The showcase is a static site with local assets and no build step. English is the default in the HTML and README. Use the language toggle or `index.html?lang=ar` for Arabic. The theme switch follows the system or the selected light/dark setting.

## Plugin build

```sh
python -B scripts/build_plugin.py
python -B scripts/build_plugin.py --check
```

The [plugin guide](SGI-Plugins/README.md) describes the generated folder, archives and host loading steps. Edit canonical sources and rebuild. The builder verifies the previous generated files before replacement and records archive hashes. The current SGI icon and logo are copied byte-for-byte into the plugin.

## المعاينة المحلية · Local preview

من جذر مجلد المهارة / From the skill directory:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

افتح [المعاينة المحلية](http://127.0.0.1:8000). وجود الصفحة في المستودع لا يعني نشرها أو تفعيل GitHub Pages تلقائيًا.

Open the local preview above. Keeping the page in a repository does not publish it or enable GitHub Pages.

## الفحوص · Checks

The [drawing atlas](references/atlas/README.md) contains both prebuilt plates and commands that can regenerate a terrain guide or a modeled river cutoff. Optional computational checks use Rasterio, Matplotlib and NumPy. The mesh check additionally uses PyVista. MeanderPy 0.2.0 additionally needs h5py at import. Static atlas plates ship with the lightweight ZIP.

تحتاج فحوص الحزمة الكاملة إلى Python وPillow، ويحتاج فاحص البطاقات إلى PyYAML. / Full package checks use Python and Pillow. The card validator also uses PyYAML.

```sh
python -B scripts/validate_skill.py
python -B scripts/validate_scientific_registry.py
python -B -m unittest discover -s tests -v
node --check web/i18n.js
node --check web/site.js
```

هذه الفحوص تتحقق من الحزمة وأدواتها. تُراجع الترجمة والاتجاه والتفاعل والتجاوب في المتصفح؛ أما دقة الرسوم والعلاقات العلمية فتحتاج إلى فحص الناتج الفعلي.

These checks cover package integrity and helpers. Review languages, direction, interaction and responsive layouts in a browser. Scientific fidelity and camera accuracy require actual rendered-image assessment.

## الحزمة الخفيفة · Lightweight package

الوضع الافتراضي `full-assets` يفحص النسخ الأصلية والمعاينات وأصول المعرض. ينشئ الأمر التالي ملفًا محليًا جديدًا بمعرض نصي، ويضم مراجع المهارة وشعاراتها. بعد فك الضغط، اختر `lightweight` صراحةً عند الفحص.

The default `full-assets` profile checks the example originals, previews and gallery derivatives. Build a new ZIP locally to keep the written resources, branding and a text-only gallery. Extract it and select `lightweight` explicitly when checking the extracted folder.

أنشئ مجلد `dist/` إن لزم. الحزمة فيه للتوزيع الاختياري وتستثنيها قواعد Git. / Create `dist/` if needed. It keeps the optional distribution archive outside Git tracking.

```sh
python -B scripts/build_lightweight.py dist/scientific-geomorphology-illustration-lightweight.zip
python -B scripts/validate_skill.py --root path/to/extracted/package --assets lightweight
python -B scripts/validate_scientific_registry.py --root path/to/extracted/package
```

## مراجعة تحديث GitHub · Review a GitHub update

المستودع المحلي مرتبط بمستودع GitHub قائم. قبل الرفع، تحقّق من وجهة الفرع وراجِع التغييرات الجديدة، بما فيها الملفات غير المتتبعة. شغّل الفحوص أعلاه على ملفات التحديث المقصودة. راجع صور وتقارير التجارب قبل إدراجها، وأدرج `reports/SOURCE_CHANGELOG.md` مع تحديث مكتبة المصادر لأن الحزمة تعتمد عليه. [شرح GitHub الرسمي](https://github.blog/developer-skills/github/beginners-guide-to-github-uploading-files-and-folders-to-github/)

This checkout already tracks a GitHub repository. Before pushing, confirm the destination branch, review the changes including untracked files, and run the checks above on the intended update. Review experimental images and reports before including them. Include `reports/SOURCE_CHANGELOG.md` with scientific library changes because the package depends on it. [GitHub's push guide](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)

```sh
git status --short --branch
git diff --check
git diff --cached --name-status
git lfs status
```

## الترجمة · Translation

English lives in the HTML as a readable no-JavaScript default. The local dictionary in web/i18n.js contains the Arabic/English pairs for text and accessibility attributes. Keep both values in sync when editing copy. Dynamic requests and feedback are defined in both languages in web/site.js.

## الأصول الكبيرة · Large assets

تُحفظ خريطة العالم الأصلية باستخدام Git LFS. بعد الاستنساخ / The full-resolution world map uses Git LFS. After cloning:

```sh
git lfs install
git lfs pull
```

قد يختلف تضمين أصول LFS عند تنزيل ZIP. راجع [توثيق GitHub للملفات الكبيرة](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage).

LFS asset inclusion in ZIP downloads can vary. Consult the linked GitHub documentation.
