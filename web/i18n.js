(() => {
  "use strict";

  // Arabic lives in the HTML for a complete, readable no-JavaScript default.
  // Translations are local content; language changes never request a service.
  const translations = {
  "مهارة للرسم الجغرافي العلمي: إنشاء مشهد جديد، تعديل المحتوى، أو تغيير كاميرا المشهد نفسه. تعريف وأدلة استخدام بالعربية والإنجليزية.": "A scientific geography illustration skill: create a new scene, edit content, or change the camera of the same scene. An introduction and guides in Arabic and English.",
  "الرسم الجغرافي العلمي | Scientific Geomorphology Illustration": "Scientific Geography | Scientific Geomorphology Illustration",
  "انتقل إلى المحتوى": "Skip to content",
  "الرسم الجغرافي العلمي — البداية": "Scientific Geography — home",
  "الرسم الجغرافي العلمي": "Scientific Geography",
  "التنقل الرئيسي": "Main navigation",
  "معرض الأعمال": "Gallery",
  "نوع المهمة": "Your task",
  "استخدم المهارة": "Use the skill",
  "حيث يلتقي العلم بالرسم": "Where science meets illustration",
  "فكرتك،": "Your idea,",
  "في صورة": "clearly",
  "علمية.": "illustrated.",
  "أنشئ مشهدًا جديدًا، أو عدّل محتواه، أو غيّر الكاميرا لترى المشهد نفسه من زاوية أخرى. كل عملية تبدأ بفهم طلبك، وتحافظ على منطق المكان.": "Create a new scene, edit its content, or change the camera to see the same scene from another angle. Each task starts with your intent and respects the logic of the place.",
  "اختر نوع مهمتك": "Choose your task",
  "استكشف الأعمال": "Explore the work",
  "لمحة عن المهارة": "The skill at a glance",
  "٣": "3",
  "عمليات مستقلة": "distinct operations",
  "٤": "4",
  "طرق للإدخال": "input routes",
  "اختيارك في العرض": "your presentation choice",
  "من منتجات المهارة": "Made with the skill",
  "معاينة خريطة العالم للبيئات الطبيعية": "Preview the natural environments world map",
  "خريطة مصورة للعالم تجمع البيئات الطبيعية وتضاريس القارات": "An illustrated world map showing natural environments and continental relief",
  "خريطة العالم للبيئات الطبيعية": "Natural environments world map",
  "رسمٌ يشرح العلاقات، ويترك مساحةً لاختيارك.": "Illustrations that explain connections and leave room for your choices.",
  "تابع الرحلة": "Discover the idea",
  "اقرأ عن فكرة المهارة": "Read about the skill's approach",
  "المطلوب أولًا": "Intent comes first",
  "ثلاث مهام.": "Three tasks.",
  "ولكلٍّ منطقها.": "Three clear scopes.",
  "نوع المهمة يحدد ما يتغير وما يبقى. بعده نختار طريقة الإدخال المناسبة، دون خلط الإنشاء بتغيير الكاميرا.": "The operation defines what changes and what stays. Then choose the right input route, keeping new composition separate from a camera edit.",
  "أنشئ مشهدًا جديدًا": "Create a new scene",
  "نؤلف توزيع العناصر وفق فكرتك وقيودك، من الوصف أو بمساعدة بيانات ومراجع. أنت تحدد ما تريد أن تحكيه الصورة.": "Compose a scene around your idea and constraints, using words, data or references. You choose the story the illustration tells.",
  "نقطة البداية": "The starting point",
  "فكرتك ومتطلبات المشهد": "Your idea and scene requirements",
  "عدّل محتوى مشهدك": "Edit your scene's content",
  "الصورة المختارة أصل التحرير. يتغير الجزء المطلوب، وتبقى بقية العناصر والمنظور والمقاس ضمن حدود التعديل.": "The selected image is the edit target. Change the requested content while retaining the rest of the scene, its view and the agreed canvas.",
  "ما يتغير": "What changes",
  "المحتوى الذي طلبت تعديله": "Only the content you request",
  "غيّر الكاميرا فقط": "Change the camera only",
  "نستخدم الصورة المرفوعة أو المولدة سابقًا لرؤية المشهد نفسه من الموضع والارتفاع والزاوية المطلوبة، مع ثبات مواقع العناصر وعلاقاتها.": "Use an uploaded or previously generated image to view the same scene from the requested position, height and angle, preserving entity locations and relationships.",
  "ما يبقى ثابتًا": "What stays",
  "هوية المشهد ومحتواه وعلاقاته": "The scene's identity, content and relationships",
  "استلام صورة لا يحدد المهمة وحده؛ قد تكون أصل التحرير أو مجرد مرجع. تغيير الكاميرا لا يجيز تأليف مشهد بديل.": "An image alone does not define the task: it may be the edit target or a reference. Changing the camera does not authorize a replacement composition.",
  "نفس المشهد، رؤية أخرى": "Same scene, another view",
  "تتغيّر الكاميرا.": "The camera moves.",
  "ويبقى المكان.": "The place remains.",
  "تُفهم اللقطة من توزيع المشهد وموضع الكاميرا، وتُراجع العلاقات والمنظور في الناتج الفعلي.": "Define the shot through the scene layout and camera position, then review the actual output for coherent relationships and perspective.",
  "دليل تغيير المنظور": "Viewpoint workflow",
  "مرجع مكاني واضح": "A clear spatial reference",
  "أين البحر واليابس والظواهر بالنسبة لبعضها؟ نرث توزيع المشهد الموجود، ونحسم الاتجاهات الناقصة إذا أثرت في الطلب.": "Where are the sea, land and features relative to one another? Inherit the existing layout and resolve missing orientation only when it affects the request.",
  "موضع وارتفاع واتجاه نظر": "Position, height and gaze",
  "تُوضع الكاميرا داخل المرجع نفسه. يتغير منظور المشهد كله بصورة متسقة، بدل تحريك الظواهر منفردة أو تثبيت مواقعها القديمة على الشاشة.": "Place the camera in that same frame. The whole scene follows a coherent view, rather than moving features independently or locking their old screen positions.",
  "حجب طبيعي وظهور مقصود": "Natural occlusion, deliberate visibility",
  "قد يحجب جبل ما وراءه. وإذا اشترطت ظهور جزء معين، نراجع اتجاهه وما يحجبه وإمكان قراءته، دون نقل التضاريس لإظهاره.": "A mountain may hide what is behind it. If a particular part must be visible, assess its facing, blockers and readability without moving terrain to expose it.",
  "مثال للتوضيح": "An illustrative example",
  "إذا كان البحر جنوب اليابس وفق مرجعك، فالكاميرا في البحر جنوب الساحل تنظر شمالًا نحو اليابس. وجود البحر أسفل الصورة وحده لا يثبت تنفيذ هذا الاتجاه.": "If your reference places the sea south of the land, a camera offshore south of the coast looks north toward land. Water at the bottom of the picture alone does not prove that view.",
  "ابدأ بما لديك": "Start with what you have",
  "أربعة أبواب.": "Four ways in.",
  "والنتيجة": "One",
  "لغتك البصرية.": "visual language.",
  "نوع العملية شيء، والمدخلات شيء آخر. ابدأ بما لديك: خريطة، بيانات، حدود منطقة، أو وصف بالكلمات.": "The operation and the inputs are separate choices. Start with a map, data, an area boundary, or an idea in words.",
  "لديّ صورة أو خريطة": "I have an image or map",
  "ارسم على أساسٍ موجود.": "Draw on an existing base.",
  "خريطة عادية أو مسندة جغرافيًا؛ تُضاف الظواهر المطلوبة مع احترام الأبعاد والمنظور والعناصر المحمية.": "An ordinary or georeferenced map: add the requested features while respecting its dimensions, viewpoint and protected elements.",
  "المدخل: PNG / JPEG / خريطة ممسوحة": "Input: PNG / JPEG / scanned map",
  "لديّ خريطة وبيانات مساعدة": "I have a map and data guides",
  "دع البيانات تُرشد الرسم.": "Let data guide the drawing.",
  "مسار وادٍ أو نهر، حدود ظاهرة أو نموذج ارتفاع؛ ترشد المواضع والتضاريس وتتحول إلى صورة بأسلوب توضيحي.": "A wadi or river path, feature boundary or elevation model can guide placement and relief in an illustrated result.",
  "المدخل: خريطة + طبقات / DEM اختياري": "Input: map + layers / optional DEM",
  "لديّ حدود منطقة": "I have an area boundary",
  "من المنطقة إلى مشهد.": "From an area to a scene.",
  "حدود دراسة أو ملفات GIS دون صورة؛ تُبنى منها لوحة جديدة، مع الاستفادة من التضاريس المتاحة والبحث المناسب.": "Use a study boundary or GIS files without an image to inform a new illustration, with available terrain and relevant research.",
  "المدخل: حدود / Shapefile / بيانات منطقة": "Input: boundary / Shapefile / area data",
  "لديّ فكرة فقط": "I have an idea",
  "الكلمات تكفي للبداية.": "Words are enough to begin.",
  "صف بيئة أو ظاهرة أو قصة؛ يمكن إنشاء رسم ثنائي الأبعاد أو مشهد يبدو ثلاثي الأبعاد دون ملفات بيانات.": "Describe an environment, feature or story. Create a 2D illustration or a scene with visual depth without mandatory data files.",
  "المدخل: وصفك، ومراجع اختيارية": "Input: your description, optional references",
  "اقرأ دليل اختيار المسار": "Read the input-route guide",
  "الفكرة وراء التفاصيل": "The thinking behind the detail",
  "صورة جميلة.": "A beautiful image.",
  "ومنطقٌ يربط كل جزء.": "Connections that make sense.",
  "للنهر مسار، وللرواسب حركة، وللنبات بيئة، وللمنشأة البشرية موقع وخدمات. تبدأ المهارة بفهم هذه الروابط، ثم تترجمها إلى لغة بصرية مقروءة.": "Rivers follow paths, sediment moves, vegetation has a setting, and human activities need suitable sites and services. The skill considers these connections before translating them into readable illustrations.",
  "الفكرة تقود الصورة": "Your idea leads",
  "موضوعك هو نقطة البداية. الأمثلة تُلهم الألوان والتكوين، ولا تحصر ما يمكنك طلبه.": "Your subject is the starting point. Examples can inspire color and composition without limiting what you can request.",
  "خريطتك لها الأولوية": "Your map takes priority",
  "أبعاد اللوحة ومنظورها ونصوصها وعناصرها المحمية تبقى مرجعًا للتعديل المطلوب.": "The sheet's dimensions, view, text and protected features remain the reference for the requested edit.",
  "العلم حاضر في الرسم": "Science informs the drawing",
  "بحثٌ عند الحاجة، وعلاقات مكانية وسببية تراعي الماء والتضاريس والمناخ والإنسان.": "Research when needed, with spatial and causal relationships connecting water, terrain, climate and people.",
  "أرضٌ واحدة، حكاياتٌ كثيرة": "One Earth, many stories",
  "أطلس من": "An atlas of",
  "الإمكانات.": "possibilities.",
  "٢٠ صورة من منتجات المهارة؛ من باطن الأرض إلى الغلاف الجوي، ومن البيئات الطبيعية إلى أثر الإنسان.": "20 examples made with the skill, from beneath the ground to the atmosphere, and from natural environments to human activity.",
  "تصفية المعرض حسب الموضوع": "Filter the gallery by subject",
  "الكل": "All",
  "٢٠": "20",
  "البيئات الطبيعية": "Natural environments",
  "الإنسان والبيئة": "People and environments",
  "خرائط وبانوراما": "Maps and panoramas",
  "ابحث في المعرض": "Search the gallery",
  "ابحث عن بيئة أو ظاهرة…": "Search for an environment or feature…",
  "عرض ٢٠ من ٢٠ عملًا": "Showing 20 of 20 works",
  "اختر أي صورة لفتح معاينتها. يتاح البحث والتكبير داخل الصفحة عند تفعيل JavaScript.": "Choose an image to open it. In-page search and previews are available when JavaScript is enabled.",
  "رسم توضيحي لبيئة بركانية وامتدادها تحت السطح": "An illustration of a volcanic environment above and below the surface",
  "البيئة البركانية": "Volcanic environment",
  "تضاريس بركانية وعلاقات فوق السطح وتحته.": "Volcanic landforms and connections above and below ground.",
  "رسم توضيحي للتضاريس والبنيات التكتونية": "An illustration of tectonic landforms and structures",
  "البيئة التكتونية": "Tectonic environment",
  "طيات وصدوع وبنية الأرض في تكوين مقروء.": "Folds, faults and Earth structure in a readable composition.",
  "رسم لجبال وأودية وتدرج مظاهر البيئة مع الارتفاع": "Mountains, valleys and environmental changes with elevation",
  "البيئة الجبلية": "Mountain environment",
  "قمم وأودية وانتقالات بيئية عبر الارتفاع.": "Peaks, valleys and environmental transitions across elevation.",
  "رسم لمظاهر ساحلية عند التقاء اليابس بالبحر": "Coastal features where land meets the sea",
  "البيئة الساحلية": "Coastal environment",
  "خط الساحل ومظاهره عند التقاء اليابس والماء.": "The shoreline and its features at the meeting of land and water.",
  "رسم لبيئة كارستية وكهوف ومياه تحت السطح": "A karst environment with caves and groundwater",
  "البيئة الكارستية": "Karst environment",
  "قصة الماء والصخر بين السطح والكهوف.": "The story of water and rock between the surface and caves.",
  "رسم للسافانا والسهول العشبية والبحيرات والمستنقعات": "Savanna, grasslands, lakes and wetlands",
  "بيئة السافانا والسهول العشبية والبحيرات والمستنقعات": "Savanna, grasslands, lakes and wetlands",
  "تدرجات الغطاء النباتي وبيئات المياه الضحلة.": "Transitions in vegetation and shallow-water environments.",
  "رسم لبيئة صحراوية متنوعة المظاهر والتضاريس": "A desert landscape with varied landforms and features",
  "بيئة الصحراء": "Desert environment",
  "رمال وصخور وأودية في مشهد صحراوي مترابط.": "Sand, rock and wadis in a connected desert scene.",
  "رسم لغطاء غابي ومجاري مياه مترابطة": "Forest cover and connected waterways",
  "بيئة الغابات": "Forest environment",
  "غطاء نباتي كثيف تتخلله مسارات الماء.": "Dense vegetation interwoven with the paths of water.",
  "رسم لظواهر الغلاف الجوي والسحب والأمطار": "Atmospheric phenomena, clouds and rainfall",
  "بيئة الغلاف الجوي": "Atmospheric environment",
  "ظواهر الطقس والسماء في مشهد تعليمي.": "Weather and sky phenomena in an educational scene.",
  "رسم لبيئة مائية وظواهر عند السطح وتحته": "A water environment showing surface and subsurface features",
  "بيئة المياه": "Water environment",
  "السطح والعمق وحركة الماء في لوحة واحدة.": "Surface, depth and water movement in one illustration.",
  "رسم يكشف تضاريس قاع المحيط": "An illustration revealing ocean-floor landforms",
  "بيئة قاع المحيط": "Ocean-floor environment",
  "عالم التضاريس الممتد تحت سطح البحر.": "The world of terrain beneath the sea surface.",
  "لوحة تجمع ظواهر من بيئات طبيعية متعددة": "A composition of features from several natural environments",
  "تجميع بعض ظاهرات البيئات": "A collection of environmental features",
  "مظاهر متعددة تجمعها لغة بصرية واحدة.": "Different features united by a shared visual language.",
  "رسم لأنشطة الإنسان والبنية الأساسية في البحار والمحيطات": "Human activities and infrastructure in seas and oceans",
  "تفاعل البشر مع البحار والمحيطات": "People, seas and oceans",
  "أنشطة بحرية ومسارات خدمات فوق الماء وتحته.": "Marine activity and service networks above and below water.",
  "رسم لتفاعل الإنسان مع بيئة جليدية": "Human activity in a glacial environment",
  "تفاعل البشر مع البيئة الجليدية": "People and glacial environments",
  "الحضور البشري في بيئات البرودة والجليد.": "Human presence in cold and glacial settings.",
  "رسم لأنشطة بشرية وعمران على الساحل": "Human activities and settlement along the coast",
  "تفاعل البشر مع الساحل": "People and coasts",
  "موانئ وعمران وأنشطة على حافة اليابس.": "Ports, settlements and activities at the edge of the land.",
  "رسم لعلاقة الإنسان بالطاقة والماء في البيئة الصحراوية": "Human relationships with energy and water in the desert",
  "تفاعل البشر مع الصحراء": "People and deserts",
  "الطاقة والمياه والاستقرار في بيئة جافة.": "Energy, water and settlement in an arid environment.",
  "رسم لتجاور الغابات والزراعة والمنشآت البشرية": "Forests, agriculture and human infrastructure together",
  "تفاعل البشر مع الغابات": "People and forests",
  "حياة وأنشطة بشرية ضمن المشهد الغابي.": "Human life and activity within a forest landscape.",
  "خريطة مصورة للعالم توضح بيئاته الطبيعية": "An illustrated world map of natural environments",
  "المشهد البيئي على امتداد خريطة العالم.": "Environmental landscapes across the world map.",
  "بانوراما عريضة تجمع الجبال والغابات والصحارى والسواحل وقاع المحيط": "A wide panorama linking mountains, forests, deserts, coasts and the ocean floor",
  "نظرة عامة للبيئات": "An overview of environments",
  "رحلة بصرية متصلة من القمم إلى أعماق المحيط.": "A connected visual journey from peaks to ocean depths.",
  "لوحة توضيحية تجمع مشاهد من حضارات قديمة وعلاقتها بالمكان": "Scenes from ancient civilizations and their relationships with place",
  "الحضارات القديمة": "Ancient civilizations",
  "عمارة وتراث ومشاهد ثقافية تستحضر المكان.": "Architecture, heritage and cultural landscapes rooted in place.",
  "لم نجد عملًا بهذه الكلمات.": "No works match those words.",
  "جرّب «ماء» أو «صحراء» أو اختر عرض الكل.": "Try “water” or “desert”, or show all works.",
  "إعادة ضبط المعرض": "Reset the gallery",
  "هذه أمثلة من المنتجات، وليست قائمة بالموضوعات المتاحة. يمكن أن يبدأ رسمك بفكرة جديدة تمامًا. تُراجع التفاصيل العلمية لكل طلب على حدة.": "These are examples, not a list of available subjects. Your illustration can start with an entirely new idea. Scientific details are reviewed for each request.",
  "بيانات المجموعة": "Collection metadata",
  "تفاصيل صغيرة، فرقٌ كبير": "Small choices, meaningful differences",
  "أنت تختار": "You choose",
  "كيف ترى المشهد.": "how to see the scene.",
  "طريقة العرض، زاوية النظر، المقاس، وحدود المكان: اختيارات مستقلة تُحسم بما يخدم فكرتك.": "Presentation, viewpoint, canvas and geographic scope are separate choices resolved around your idea.",
  "دليل الكاميرا والتغطية": "Camera and framing guide",
  "ثنائي الأبعاد أم عمق بصري؟": "2D or visual depth?",
  "رسم مسطح أو علوي أو قطاع علمي، أو مشهد يبدو ثلاثي الأبعاد بالأحجام والتراكب. كلاهما ممكن من الوصف أو بمساعدة البيانات.": "A flat, top-down or sectional drawing, or a scene with volume and overlap. Either can start from words or optional data.",
  "اختر زاويتك واتساع اللقطة.": "Choose the angle and framing.",
  "مستوى العين، منظر مرتفع مائل، أو رأسي من أعلى؛ ولقطة قريبة أو متوسطة أو واسعة. لا تُفرض زاوية ٤٥° على كل مشهد.": "Eye-level, elevated oblique or straight-down; close, medium or wide. A 45° view is not imposed on every scene.",
  "المنطقة المحددة تظلّ هي المنطقة.": "Your boundary stays your boundary.",
  "الابتعاد بالكاميرا لا يوسّع حدود المنطقة. وتحتفظ الصورة القائمة بمنظورها في تعديل المحتوى، إلا إذا طلبت تغيير الكاميرا صراحةً.": "Moving the camera back does not enlarge the area. A content edit retains the existing image's view unless you explicitly request a camera change.",
  "مقاسٌ يناسب وجهتك.": "A canvas for your purpose.",
  "ورق قياسي أو عرض × ارتفاع مخصص، مع الاتجاه ودقة الطباعة عند الحاجة. في التعديل، أبعاد صورتك الأصلية هي المرجع.": "Standard paper or custom width and height, with orientation and print density when needed. Existing-image edits inherit the source dimensions.",
  "أدوات تخدم الفكرة": "Tools that serve the idea",
  "ما الذي تعمل به المهارة؟": "What does the skill work with?",
  "تعليمات ومراجع وفحوص تنظّم عمل الوكيل، وتستفيد من الأدوات المتاحة في بيئة تشغيلك.": "Instructions, references and checks organize the agent's work using tools available in your environment.",
  "الرسم والتحرير": "Drawing and editing",
  "توجيه أداة الصور المتاحة لإنشاء اللوحات أو تعديل الأجزاء المطلوبة بأسلوب علمي مصوّر وواضح.": "Guide an available image tool to create illustrations or edit requested areas in a clear scientific illustration style.",
  "دليل الأسلوب": "Style guide",
  "البحث وفهم الظواهر": "Research and understanding",
  "الرجوع إلى مصادر علمية عند الحاجة لفهم التكوّن والشكل والتوزيع وعلاقات السبب والنتيجة.": "Consult scientific sources when needed to understand formation, form, distribution and cause-and-effect relationships.",
  "المصادر العلمية": "Scientific sources",
  "بيانات جغرافية اختيارية": "Optional geographic data",
  "طبقاتك المحلية وDEM تساعد في تحديد المسارات والمواضع والتضاريس، حين تضيف فائدة للمهمة.": "Your local layers and DEM can guide paths, locations and relief when they add value to the task.",
  "البيانات والتضاريس": "Data and terrain",
  "فحصٌ قبل التسليم": "Review before delivery",
  "مراجعة الأسلوب والمنطق العلمي والنطاق والأبعاد، مع سكربتات لفحص المقاس ومناطق الخريطة المحمية.": "Check style, scientific logic, scope and dimensions, with helpers for canvas size and protected map regions.",
  "قائمة مراجعة الجودة": "Quality checklist",
  "هذه حزمة تعليمات ومراجع تحتاج إلى أداة رسم أو تحرير متاحة في جلسة الوكيل. يُراجع الناتج الفعلي؛ التعليمات وحدها لا تضمن دقة الكاميرا أو حفظ كل التفاصيل. النموذج ثلاثي الأبعاد القابل للتحرير طلب مستقل.": "This instruction and reference package needs an available drawing or image-editing tool in the agent session. Review the actual output: instructions alone do not guarantee camera accuracy or complete detail preservation. An editable 3D model is a separate deliverable.",
  "الفكرة القادمة قد تكون فكرتك": "The next idea could be yours",
  "أضف المهارة.": "Add the skill.",
  "وابدأ الحوار.": "Start the conversation.",
  "احتفظ بالمجلد كاملًا مع المراجع والصور والسكربتات، وضعه في مجلد المهارات الخاص بمشروعك أو حسابك. ثم استدعِ المهارة باسمها داخل جلسة Codex.": "Keep the folder intact with its references, images and helpers, and place it in your project's or account's skills directory. Invoke the skill by name in your Codex session.",
  "المستودع على GitHub": "Repository on GitHub",
  "الوصول إلى المستودع الخاص يتطلب حسابًا مخوّلًا.": "Access to the private repository requires an authorized account.",
  "التعريف بالعربية والإنجليزية": "Overview in Arabic and English",
  "دليل الاستخدام بالعربية": "Arabic usage guide",
  "ملف المهارة": "Skill instructions",
  "01 / بداية بسيطة": "01 / A simple start",
  "المجلد كاملًا. والطلب واضحًا.": "The whole folder. A clear request.",
  "أضف مجلد المهارة ومراجعه إلى مهارات مشروعك أو حسابك.": "Add the skill folder and its references to your project's or account's skills.",
  "استدعِ المهارة وحدد: إنشاء، تعديل محتوى، أم تغيير كاميرا فقط.": "Invoke the skill and specify: create, edit content, or change the camera only.",
  "أرفق أصل التحرير للمشهد القائم، وناقش التفاصيل الناقصة فقط.": "Provide the edit target for an existing scene and discuss only missing details.",
  "اقرأ التعريف ودليل البداية": "Read the overview and getting-started guide",
  "02 / طلبٌ تبدأ منه": "02 / A starting request",
  "نسخ الطلب": "Copy request",
  "اختر طلب البداية": "Choose a starting request",
  "إنشاء مشهد جديد": "Create a new scene",
  "تعديل محتوى موجود": "Edit existing content",
  "تغيير الكاميرا فقط": "Change the camera only",
  "استخدم الصورة المرفقة أصلًا للتحرير. أريد تغيير الكاميرا فقط إلى [الموضع والارتفاع والزاوية]. احتفظ بنفس المشهد والعناصر ومواقعها وعلاقاتها والمقاس والأسلوب، واسمح بالحجب الطبيعي. أحتاج ظهور [الجزء المطلوب، إن وُجد]. ناقش معي فقط تفاصيل الكاميرا غير المحسومة.": "Use the attached image as the edit target. Change the camera only to [position, height and angle]. Preserve the same scene, entity locations and relationships, canvas and style; allow natural occlusion. I need [required visible part, if any] to be shown. Ask only about unresolved camera details.",
  "اختر نوع المهمة، ثم عدّل ما بين الأقواس.": "Choose the operation, then customize the brackets.",
  "صاحب المهارة": "Skill creator",
  "شعار أحمد إبراهيم": "Ahmad Ibrahim's logo",
  "من فكرةٍ إلى أثرٍ بصري": "From an idea to a visual impression",
  "أحمد إبراهيم": "Ahmad Ibrahim",
  "صاحب مهارة الرسم الجغرافي والجيومورفولوجي العلمي.": "Creator of the scientific geography and geomorphology illustration skill.",
  "العلم أوضح حين نراه.": "Science is clearer when we can see it.",
  "إلى البداية": "Back to top",
  "إغلاق": "Close",
  "إغلاق المعاينة": "Close preview",
  "فتح الصورة": "Open image",
  "الصورة السابقة": "Previous image",
  "الصورة التالية": "Next image",
  "استخدم السهمين للتنقل وEsc للإغلاق.": "Use the arrow keys to browse and Esc to close."
};
  const normalise = (value) => String(value).replace(/\s+/g, " ").trim();
  const reverse = new Map(Object.entries(translations).map(([ar, en]) => [normalise(en), ar]));
  const textRecords = [];
  const attributeRecords = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("script, style, noscript, #language-toggle")) continue;
    const original = node.nodeValue;
    const translated = translations[normalise(original)];
    if (translated !== undefined) textRecords.push({ node, original, translated });
  }
  document.querySelectorAll("*").forEach((element) => {
    if (element.id === "language-toggle") return;
    ["alt", "aria-label", "placeholder", "title", "content"].forEach((attribute) => {
      const original = element.getAttribute(attribute);
      if (original === null) return;
      const translated = translations[normalise(original)];
      if (translated !== undefined) attributeRecords.push({ element, attribute, original, translated });
    });
  });

  const toggle = document.getElementById("language-toggle");
  const readmeLinks = Array.from(document.querySelectorAll('a[href="README.md"]'));
  let language = "ar";

  function text(value, requestedLanguage = language) {
    const key = normalise(value);
    if (requestedLanguage === "en") return translations[key] ?? value;
    return reverse.get(key) ?? value;
  }

  function setLanguage(next, updateAddress = false) {
    language = next === "en" ? "en" : "ar";
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    textRecords.forEach((record) => {
      if (!record.node.isConnected) return;
      const leading = record.original.match(/^\s*/)[0];
      const trailing = record.original.match(/\s*$/)[0];
      record.node.nodeValue = language === "ar"
        ? record.original
        : leading + record.translated + trailing;
    });
    attributeRecords.forEach((record) => record.element.setAttribute(
      record.attribute, language === "ar" ? record.original : record.translated,
    ));
    readmeLinks.forEach((link) => { link.href = language === "en" ? "README.md#english" : "README.md"; });
    if (toggle) {
      toggle.textContent = language === "ar" ? "English ⇄" : "العربية ⇄";
      toggle.lang = language === "ar" ? "en" : "ar";
      toggle.dir = language === "ar" ? "ltr" : "rtl";
      toggle.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
      toggle.hidden = false;
    }
    if (updateAddress) {
      try {
        const address = new URL(window.location.href);
        if (language === "en") address.searchParams.set("lang", "en");
        else address.searchParams.delete("lang");
        window.history.replaceState(null, "", address);
      } catch { /* The language switch still works when URL rewriting is unavailable. */ }
    }
    document.dispatchEvent(new CustomEvent("site:languagechange", { detail: { language } }));
  }

  window.SGI = Object.freeze({ get language() { return language; }, text });
  toggle?.addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar", true));
  // An explicit English URL is supported; ordinary visits always start in Arabic.
  const initial = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "ar";
  setLanguage(initial);
})();
