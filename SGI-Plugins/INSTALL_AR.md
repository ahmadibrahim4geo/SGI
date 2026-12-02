# تثبيت حزم SGI وإدارتها

المهارة تعمل في محادثة الوكيل. صفحات الدليل داخل الحزم تشرح البوصلة والكاميرا وأساليب الرسم والتمثيل، وتظل قدرات الرسم وقراءة GIS مرتبطة بأدوات المنصة. راجع [الدليل الإنجليزي](README.md) لخطوات المنصات و[تقرير القبول](https://github.com/ahmadibrahim4geo/SGI/blob/main/reports/PLUGIN_ACCEPTANCE_0.15.0.md) للاختبارات المنفذة.

## التنزيل من GitHub

استخدم حساب GitHub مصرحًا له بالوصول إلى المستودع الخاص.

```sh
git clone -c core.longpaths=true --filter=blob:none --sparse --branch main https://github.com/ahmadibrahim4geo/SGI.git SGI
cd SGI
git sparse-checkout set .agents/plugins .claude-plugin .cursor-plugin .github/plugin SGI-Plugins
```

لـ OpenAI فقط يكفي `git sparse-checkout set .agents/plugins SGI-Plugins`. يحفظ أمر التنزيل خيار المسارات الطويلة في هذه النسخة من المستودع لتعمل التحديثات اللاحقة. حزم ZIP متاحة أيضًا في `sgi-build` ضمن [آخر تشغيل ناجح على فرع main في GitHub Actions](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml).

إذا ظهر `Filename too long` عند إضافة مصدر GitHub من Codex على Windows، فعّل الخيار للجلسة من PowerShell جديد ثم أعد أمر التثبيت.

```powershell
$env:GIT_CONFIG_COUNT = '1'
$env:GIT_CONFIG_KEY_0 = 'core.longpaths'
$env:GIT_CONFIG_VALUE_0 = 'true'
```

| المنصة | التثبيت | التحديث والإزالة |
| --- | --- | --- |
| ChatGPT Desktop | افتح نسخة المشروع، ثم **Plugins Directory → SGI → Scientific Geomorphology Illustration → Install**. | حدّث نسخة Git وأعد تحميل البرنامج أو البلجن. من **Manage** أزل البلجن عند الحاجة. |
| ChatGPT لمساحة عمل | من **Admin Console → Plugins → Add → Import marketplace** أدخل المصدر `https://github.com/ahmadibrahim4geo/SGI`، واترك **Path** فارغًا، وأدخل `main` في **Branch, tag, or commit**. | اختَر **Sync now** بعد التحديث أو عطّل البلجن من إدارة مساحة العمل. يتطلب حساب مشرف وصلاحية GitHub. |
| Codex | أدخل **Source** بقيمة `https://github.com/ahmadibrahim4geo/SGI.git`، و**Git ref** بقيمة `main`، و**Sparse paths** بقيمتي `.agents/plugins` و`SGI-Plugins`. اختر **SGI** وثبّت `scientific-geomorphology-illustration`. | `codex plugin marketplace upgrade sgi-local-plugins`. للإزالة `codex plugin remove scientific-geomorphology-illustration@sgi-local-plugins`. |
| Claude Code | `claude plugin marketplace add ahmadibrahim4geo/SGI` ثم `claude plugin install scientific-geomorphology-illustration@sgi-local-plugins`. للتجربة المحلية `claude --plugin-dir ./SGI-Plugins/claude-code`. | حدّث مصدر الـ Marketplace ثم البلجن بأمر `claude plugin update`. للإزالة استخدم `claude plugin uninstall` مع الاسم المؤهل نفسه. |
| Cursor | في **Customize → From GitHub Repository** استورد `https://github.com/ahmadibrahim4geo/SGI` واختر `sgi-cursor`. محليًا انسخ `SGI-Plugins/cursor` إلى `~/.cursor/plugins/local/scientific-geomorphology-illustration/` وأعد التحميل. | حدّث أو أزل البلجن من **Customize**. للتثبيت اليدوي استبدل مجلد البلجن المحدد أو أزله ثم أعد التحميل. |
| Google Antigravity | `agy plugin install ./SGI-Plugins/antigravity`. يمكن للـ IDE اكتشاف النسخة المحلية تحت `.agents/plugins/scientific-geomorphology-illustration/` في المشروع. | حدّث نسخة Git وثبّت الحزمة المحدثة بعد إزالة القديمة بأمر `agy plugin uninstall scientific-geomorphology-illustration`. |
| Gemini CLI | `gemini extensions install ./SGI-Plugins/gemini-cli` بعد تنزيل المستودع. | حدّث نسخة Git ثم أزل الإصدار القديم وأعد تثبيته. للإزالة `gemini extensions uninstall scientific-geomorphology-illustration`. |
| GitHub Copilot CLI | `copilot plugin marketplace add ahmadibrahim4geo/SGI` ثم `copilot plugin install scientific-geomorphology-illustration@sgi-copilot`، أو ثبّت `./SGI-Plugins/github-copilot` مباشرة. | حدّث الـ Marketplace بـ `copilot plugin marketplace update sgi-copilot` ثم البلجن بـ `copilot plugin update scientific-geomorphology-illustration`. للإزالة استخدم `copilot plugin uninstall scientific-geomorphology-illustration`. |
| VS Code | في واجهة Copilot افتح **Agent Customizations → Browse → Configure Marketplaces** وأضف رابط المستودع أو URI النسخة المحلية، ثم اختر `sgi-copilot`. تقدر تستخدم نفس البلجن المثبّت بواسطة Copilot CLI. | استخدم **Update** أو **Uninstall** من صفحة البلجن في **Agent Customizations**. |

بعد التثبيت افتح محادثة جديدة واطلب مهارة `scientific-geomorphology-illustration` أو اخترها من قائمة المهارات إذا ظهرت. جرّب مسقطًا لوادٍ جاف يمر عبر فتحة طريق، واطلب بقاء الجبال عند المنبع، واتصال المجرى، وأبعادًا محددة، ورسمًا بلا نصوص. راجع النتيجة الفعلية حسب شروطك.
