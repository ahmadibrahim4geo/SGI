/* SGI browser sources: 41003919dec4bef585fbffc78e9be078f40c06d3dfbe08e36556c90545076129 */
(function(){
'use strict';
globalThis.SGI_STYLE_CATALOG={"schema_version":"1.0","system":"Illustration Style & Realism Control System","version":"0.9.0","integration_authorized_on":"2026-11-26","defaults":{"style_id":"sgi-hybrid-illustration","realism_level":60,"realism_default_rationale":"Balanced naturalistic detail and scientific readability demonstrated in the valley trial; editorial default, not a measured optimum."},"profiles":[{"id":"sgi-pictorial-atlas","name_en":"SGI Panoramic Atlas","name_ar":"أطلس SGI البانورامي","aliases":["panoramic","panorama","SGI Pictorial Atlas","panoramic atlas","بانورامي","بانوراما","أسلوب البيئات","اطلس بانورامي"],"traits":["rich material-specific colors","drawn volumetric rock planes","fine deliberate edges","readable water and foliage"],"review":"panoramic foundation selected by the author; one fixed-valley transfer sample"},{"id":"sgi-hybrid-illustration","name_en":"SGI Hybrid Illustration","name_ar":"رسم SGI الهجين","aliases":["hybrid","SGI hybrid","hybrid illustration","هجين","الهجين","النمط الهجين","هجين بانورامي"],"traits":["panoramic color and painted volume","selective naturalistic material weathering","water depth and modest reflections","fine vegetation inside stable footprints","quiet supporting ground"],"review":"author approved integration after viewing the valley hybrid; cross-environment transfer not yet tested"},{"id":"classic-cartoon","name_en":"Classic Cartoon","name_ar":"الكرتون الكلاسيكي","aliases":["cartoon","classic cartoon","classic","كرتون","كرتوني","كرتون كلاسيكي","الكرتون الكلاسيك","كرتوني كلاسيكي"],"traits":["simplified scientifically correct silhouettes","intentional clear contours","broad material fills","economical shadows"],"review":"one valley sample visually reviewed"},{"id":"japanese-anime","name_en":"Japanese Anime","name_ar":"الأنمي الياباني","aliases":["anime","japanese anime","japanese","أنمي","انمي","الأنمي الياباني","النظام الياباني","الانمي الياباني"],"traits":["painted environmental backgrounds","grouped foliage and material colors","controlled cel-like shadow boundaries","atmospheric depth","no automatic characters or decorative fantasy"],"review":"one valley sample reviewed; visual separation from other drawn styles was modest"},{"id":"cartoon-3d","name_en":"3D Cartoon","name_ar":"الكرتون ثلاثي الأبعاد","aliases":["cartoon 3d","3d cartoon","cartoon_3d","pixar-like","كرتون ثلاثي الابعاد","كرتون ثري دي"],"traits":["rounded volumes","smooth materials","warm directional lighting","clear depth"],"use_en":"Engaging three-dimensional-looking educational landscapes","use_ar":"المشاهد التعليمية ذات العمق البصري","generation_prompt":"Use rounded forms, smooth illustrated materials and coherent directional lighting for volumetric cartoon scenery. Use only general visual traits of any reference supplied. Avoid unrelated characters and preserve the scientific feature relationships. An editable model requires a separate actual 3D workflow.","preview":{"colors":["#ffcf84","#afcf7e","#55a36f","#aa907b","#efd8b8"],"water":"#46b8d8","deep":"#27678c","forest":"#2e8961","ink":"#34584d","sky":"#d9f4eb","shade":1.35,"technique":"rounded"}},{"id":"adjustable-realism","name_en":"Adjustable Realism","name_ar":"الواقعية المتدرجة","aliases":["realism","realistic","adjustable realism","realistic system","naturalistic","رياليستيك","رياليستيكي","ريالستيك","رياليزم","واقعي","واقعية","الواقعية","النظام الرياليستيك","الواقعية المتدرجة"],"traits":["deliberate scientific illustration","progressive line and material treatment","scientific and scene constraints independent of visual naturalism"],"review":"ten profiles available; upper-level spacing and monotonicity remain partial"},{"id":"flat-vector","name_en":"Flat Vector Illustration","name_ar":"الرسم المتجهي المسطح","aliases":["flat vector","flat_vector","رسم متجهي مسطح","فيكتور مسطح"],"traits":["flat fills","clear silhouettes","selective boundaries","little shadow"],"use_en":"Atlases and process diagrams","use_ar":"الأطالس ومخططات العمليات","generation_prompt":"Simplify to clean closed silhouettes and discrete flat fills. Use a few crisp boundaries and little shadow. Maintain drainage and relative form. Deliver editable vectors only when using an actual vector pipeline.","preview":{"colors":["#f0d492","#acd18d","#62a38c","#738789","#d6ddd4"],"water":"#76bed4","deep":"#326484","forest":"#378366","ink":"#254852","sky":"#e2f0f0","shade":0.24,"banded":true,"technique":"flat"}},{"id":"low-poly","name_en":"Low Poly Style","name_ar":"الرسم منخفض المضلعات","aliases":["low poly","low_poly","منخفض المضلعات"],"traits":["large geometric facets","readable volumes","simple lighting"],"use_en":"Educational relief and basins","use_ar":"التضاريس التعليمية والأحواض","generation_prompt":"Build the view from coarse readable planar facets while preserving ridges, valley positions and coast. Use one directional light and minimal texture. Preserve the diagnostic shape rather than increasing polygon detail.","preview":{"colors":["#d5b47f","#a4bb78","#627e58","#9e7a63","#d8c3a1"],"water":"#439db7","deep":"#294f77","forest":"#496849","ink":"#35433a","sky":"#dbe4dc","shade":1.55,"banded":true,"technique":"facets"}},{"id":"watercolor","name_en":"Watercolor Style","name_ar":"الرسم بالألوان المائية","aliases":["watercolour","watercolor style","ألوان مائية","الالوان المائيه"],"traits":["translucent washes","soft transitions","paper grain","retained diagnostic edges"],"use_en":"Natural environments and illustrated atlases","use_ar":"البيئات الطبيعية والأطالس المصوّرة","generation_prompt":"Use layered transparent washes, soft transitions and subtle paper granulation. Keep shorelines, stream junctions and diagnostic edges legible. Do not move features to suit watercolor bleeding.","preview":{"colors":["#efe3b9","#c2d2a0","#8cae9b","#a2a0a0","#e6dbd8"],"water":"#87bfc9","deep":"#537e94","forest":"#688e78","ink":"#556b68","sky":"#f8f4eb","shade":0.64,"technique":"wash"}},{"id":"pen-and-ink","name_en":"Pen and Ink Illustration","name_ar":"الرسم بالقلم والحبر","aliases":["pen and ink","pen_and_ink","ink drawing","القلم والحبر","حبر"],"traits":["fine contours","directional hatching and stippling","monochrome print contrast"],"use_en":"Print and scientific plates","use_ar":"الطباعة واللوحات العلمية","generation_prompt":"Use fine monochrome edge lines, directional hatching and sparse stipple. Let stroke direction follow landforms. Separate water and land by tone and line structure. Keep fine marks distinct at delivery size.","preview":{"colors":["#e9e7e0","#d6d4ce","#b8bab3","#9b9c96","#dedbd5"],"water":"#cbd5d7","deep":"#45535a","forest":"#727970","ink":"#2e3233","sky":"#fbf9f2","shade":0.61,"technique":"ink"}},{"id":"colored-pencil","name_en":"Colored Pencil Illustration","name_ar":"الرسم بالأقلام الملونة","aliases":["colored pencil","coloured pencil","colored_pencil","اقلام ملونة","اقلام الوان"],"traits":["tactile directional strokes","muted layered hues","selective linework"],"use_en":"Landform and rock texture plates","use_ar":"لوحات الأشكال الأرضية وخامات الصخور","generation_prompt":"Lay down directional colored-pencil strokes and restrained layered hues. Use contour marks to describe relief rather than decorative noise. Hold stream outlines and strata boundaries fixed.","preview":{"colors":["#e2c398","#c1c58d","#889675","#a0887c","#d9c3ab"],"water":"#91b8c4","deep":"#536f86","forest":"#638465","ink":"#665447","sky":"#f5eedb","shade":0.78,"technique":"pencil"}},{"id":"clay-render","name_en":"Clay Render Style","name_ar":"أسلوب المجسّمات الطينية","aliases":["clay render","clay_render","clay","مجسم طيني","مجسمات طينية"],"traits":["matte rounded volumes","soft diffuse shadows","sculpted material"],"use_en":"Simplified erosion and deposition","use_ar":"شرح النحت والترسيب في كتل مبسطة","generation_prompt":"Treat the landforms as matte sculpted clay with soft broad light and contact shadows. Keep volumes rounded where the science allows. Preserve ridge order, channels and relative relief.","preview":{"colors":["#edc7a2","#d3b49a","#b29383","#a47e70","#eed6c0"],"water":"#a09eb9","deep":"#625b82","forest":"#8e7768","ink":"#553e50","sky":"#f1e2d1","shade":1.04,"technique":"clay"}},{"id":"paper-cut","name_en":"Paper Cut Style","name_ar":"الورق متعدد الطبقات","aliases":["أسلوب الورق متعدد الطبقات","paper cut","paper_cut","layered paper","ورق مقصوص","ورق متعدد الطبقات"],"traits":["discrete stepped sheets","crisp cut edges","light offset shadows"],"use_en":"Elevation bands and educational sections","use_ar":"مستويات الارتفاع والقطاعات التعليمية","generation_prompt":"Build the surface from discrete cut-paper sheets with clear edges and shallow offset shadows. Use steps to communicate elevation classes if applicable. Treat any layer gap as graphic separation and distinguish elevation bands from actual geological strata.","preview":{"colors":["#f1ce96","#c5d8a1","#7cab8b","#66817c","#bbc8b3"],"water":"#72bbbd","deep":"#35727e","forest":"#4c8b68","ink":"#365550","sky":"#f5f1e5","shade":0.7,"banded":true,"technique":"paper"}},{"id":"physiographic","name_en":"Physiographic Illustration","name_ar":"الرسم الجغرافي والفيزيوجرافي","aliases":["physiographic illustration","geographic illustration","فيزيوجرافي","الرسم الفيزيوجرافي"],"traits":["diagnostic landform silhouettes","relief markings","clear drainage and terrain symbols"],"use_en":"Landform maps and geomorphology atlases","use_ar":"خرائط الأشكال الأرضية وأطالس الجيومورفولوجيا","generation_prompt":"Use physiographic relief linework, consistent lighting and clear drainage symbols to distinguish landforms. Prioritize map topology and characteristic morphologies. Honor the source projection and extent when a map is supplied.","preview":{"colors":["#dec58c","#bdc393","#799476","#897f69","#d5cbb5"],"water":"#6ba6ae","deep":"#325968","forest":"#4e6851","ink":"#394b3d","sky":"#ece9d9","shade":1.3,"technique":"relief-ink"}}],"levels":[{"level":10,"intended_traits":{"terrain":"Flat masses and diagnostic silhouettes","rock_texture":"Flat bedding bands","light_shadow":"Two main tones","color_gradients":"Broad material fills","depth_perspective":"Overlap and relative size","water_soil_plants":"Simple channel, soil and canopy shapes","outline":"Strong deliberate outlines","abstraction":"Very high","microdetail":"Omitted","naturalism":"Minimal naturalistic cues"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":20,"intended_traits":{"terrain":"Few modeled slope planes","rock_texture":"Large material divisions","light_shadow":"Short grouped shadows","color_gradients":"Limited intermediate colors","depth_perspective":"Basic volume with fixed camera","water_soil_plants":"Large water and foliage groups","outline":"Clear outlines","abstraction":"High","microdetail":"Rare large marks","naturalism":"Simple drawn volume"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":30,"intended_traits":{"terrain":"Smooth major slope transitions","rock_texture":"Large facets and sparse joints","light_shadow":"Soft broad light transitions","color_gradients":"Material gradients","depth_perspective":"Clear foreground and distance","water_soil_plants":"Broad canopy and water gradients","outline":"Visible selective contours","abstraction":"Moderately high","microdetail":"Sparse pebbles and plant marks","naturalism":"Drawn atlas volume"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":40,"intended_traits":{"terrain":"Additional relief and eroded edges","rock_texture":"Readable joints and bedding variation","light_shadow":"Modeled cast and form shadows","color_gradients":"Controlled nuanced material tones","depth_perspective":"Atmospheric separation","water_soil_plants":"Simple reflections and canopy subgroups","outline":"Finer broken contours","abstraction":"Moderate","microdetail":"Limited grain and small branches","naturalism":"Moderately naturalistic painting"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":50,"intended_traits":{"terrain":"Secondary slope features","rock_texture":"Selective weathering and fractures","light_shadow":"Wider tonal modeling","color_gradients":"Richer local variations","depth_perspective":"Layered spatial depth","water_soil_plants":"More leaf groups and bank material","outline":"Colored selective edges","abstraction":"Moderate to low","microdetail":"Selective material detail","naturalism":"Balanced scientific painting"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":60,"intended_traits":{"terrain":"Legible secondary relief","rock_texture":"Weathering inside stable outcrop shapes","light_shadow":"Coherent soft and hard shadows","color_gradients":"Natural material gradients","depth_perspective":"Believable fixed-view depth","water_soil_plants":"Small branches, gravel and varied water shading","outline":"Fine painted edges","abstraction":"Low, retained for readability","microdetail":"Controlled material detail","naturalism":"Readable naturalistic illustration"},"ordering_status":"visible_lower_range_in_valley_trial"},{"level":70,"intended_traits":{"terrain":"Finer local relief","rock_texture":"Fine cracks and roughness","light_shadow":"More nuanced light transitions","color_gradients":"Subtle material variations","depth_perspective":"Detailed planes with quieter distance","water_soil_plants":"Finer foliage and water texture","outline":"Edges mainly defined by tone","abstraction":"Low","microdetail":"Fine but selective","naturalism":"Detailed authored naturalism"},"ordering_status":"PARTIAL"},{"level":80,"intended_traits":{"terrain":"Small erosional cues","rock_texture":"Detailed weathering variation","light_shadow":"Subtle shadow structure","color_gradients":"Fine local color variation","depth_perspective":"Consistent detail falloff","water_soil_plants":"Richer reflections and leaf clusters","outline":"Mostly tonal edges","abstraction":"Very low at focal features","microdetail":"Dense focal detail","naturalism":"High naturalistic illustration"},"ordering_status":"PARTIAL"},{"level":90,"intended_traits":{"terrain":"Finely modeled terrain surfaces","rock_texture":"Rich irregular weathering","light_shadow":"Refined interreflection and shadow cues","color_gradients":"Rich restrained variation","depth_perspective":"Highly modeled fixed-view depth","water_soil_plants":"Detailed leaves and complex water treatment","outline":"Delicate diagnostic edges","abstraction":"Selective only","microdetail":"Very fine controlled detail","naturalism":"High naturalism, near neighboring upper levels"},"ordering_status":"PARTIAL"},{"level":100,"intended_traits":{"terrain":"Highest requested illustrative terrain detail","rock_texture":"Finely authored geological texture","light_shadow":"Highly resolved illustrative lighting","color_gradients":"Subtle natural color variation","depth_perspective":"Rich fixed-view depth cues","water_soil_plants":"Very detailed illustrative materials","outline":"Minimal supportive edges","abstraction":"Only where science/readability needs it","microdetail":"Highest selective illustrative detail","naturalism":"Natural-history painting; no automatic photography"},"ordering_status":"PARTIAL"}],"examples":[{"id":"sgi-pictorial-atlas","style_id":"sgi-pictorial-atlas","realism_level":null,"title_en":"SGI Panoramic Atlas","title_ar":"أطلس SGI البانورامي","description_en":"Rich atlas colors, crisp drawn facets and readable natural materials.","source_png":"experiments/style-realism-2026-11-26/supplement/sgi-pictorial-atlas.png","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"one_valley_self_review","image":"references/styles/examples/sgi-pictorial-atlas.webp","thumbnail":"references/styles/thumbs/sgi-pictorial-atlas.webp","source_png_sha256":"9e1de339df7c05086500b90d10bbd21e8774fcc0ad9009b5f41a4b94a95aa358","width":1536,"height":1024,"sha256":"52774bb23bcb24fe1061523dae9d06d2dffaa6ae37bebea53f18ba1cabcfca09","description_ar":"ألوان أطلس غنية وأوجه مرسومة واضحة وخامات طبيعية مقروءة."},{"id":"sgi-hybrid-illustration","style_id":"sgi-hybrid-illustration","realism_level":null,"title_en":"SGI Hybrid Illustration","title_ar":"رسم SGI الهجين","description_en":"Panoramic identity enriched with selective naturalistic rock, water and foliage detail.","source_png":"experiments/style-realism-2026-11-26/supplement/sgi-hybrid-illustration.png","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"one_valley_self_review","image":"references/styles/examples/sgi-hybrid-illustration.webp","thumbnail":"references/styles/thumbs/sgi-hybrid-illustration.webp","source_png_sha256":"834b870bd1d2ff39b57951c6188c3237c9cfce72cf0b0bb1a43f6e05f7535aed","width":1536,"height":1024,"sha256":"2b67f8d7e80896c3c6f47c1e7692f598bb01e2368673cba721b20e40f88920cf","description_ar":"هوية بانورامية مع تفاصيل طبيعية انتقائية للصخر والماء والنبات."},{"id":"classic-cartoon","style_id":"classic-cartoon","realism_level":null,"title_en":"Classic Cartoon","title_ar":"الكرتون الكلاسيكي","description_en":"Clear contours, simplified forms and economical shadows.","source_png":"experiments/style-realism-2026-11-26/models/classic-cartoon.png","source_png_sha256":"d84a54f05b4a696cfd850860940a78cc7df06b6ed05fd0e4166a634776836146","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/classic-cartoon.webp","thumbnail":"references/styles/thumbs/classic-cartoon.webp","width":1536,"height":1024,"sha256":"429a71e9bb32820c3f333f696845758dd79dd29f8727c89f67974d5d2287d576","description_ar":"حدود واضحة وأشكال مبسطة وظلال مختصرة."},{"id":"japanese-anime","style_id":"japanese-anime","realism_level":null,"title_en":"Japanese Anime","title_ar":"الأنمي الياباني","description_en":"Grouped colors and painted environmental depth; the initial style difference is modest.","source_png":"experiments/style-realism-2026-11-26/models/japanese-anime.png","source_png_sha256":"6250fb42f55c2e2c5770018a67cc8ac7d7d180ca720def73a446bd549c07a20b","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/japanese-anime.webp","thumbnail":"references/styles/thumbs/japanese-anime.webp","width":1536,"height":1024,"sha256":"322a50ec7f1f6168d6347b01574cdb91f71889c378ecf939148df3722096567f","description_ar":"كتل لونية وعمق مرسوم للبيئة، مع فارق أسلوبي محدود في التجربة الأولى."},{"id":"cartoon-3d","style_id":"cartoon-3d","realism_level":null,"title_en":"3D Cartoon","title_ar":"الكرتون ثلاثي الأبعاد","description_en":"Rounded illustrated volumes, modeled crowns and contact shadows.","description_ar":"أحجام مستديرة وتيجان مجسمة وظلال تماس.","width":1536,"height":1024,"image":"references/styles/examples/cartoon-3d.webp","thumbnail":"references/styles/thumbs/cartoon-3d.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/cartoon-3d.png","source_png_sha256":"e79c5d30244e7cd13129e5f93300e606e402407b131568b98f32932525df86c1","sha256":"6b6d336cc21f1f0b78daae9ea77e7c4aa704c583f85134a069a274f402b18778"},{"id":"realism-10","style_id":"adjustable-realism","realism_level":10,"title_en":"Adjustable Realism - 10%","title_ar":"الواقعية المتدرجة — 10%","description_en":"Deliberate scientific illustration with flat bedding bands.","source_png":"experiments/style-realism-2026-11-26/models/realism-10.png","source_png_sha256":"2366fa2032f322edb2d47a7bf87ee8e8c5d4f7d11edf3a3b3de4d4bde52a1d04","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-10.webp","thumbnail":"references/styles/thumbs/realism-10.webp","width":1536,"height":1024,"sha256":"3cb27395fb347e4ed0294329d5aacdac638c6d4a0ba8da9ff56b318997d5fb08","description_ar":"رسم علمي توضيحي مع أحزمة طبقية مسطحة."},{"id":"realism-20","style_id":"adjustable-realism","realism_level":20,"title_en":"Adjustable Realism - 20%","title_ar":"الواقعية المتدرجة — 20%","description_en":"Deliberate scientific illustration with large material divisions.","source_png":"experiments/style-realism-2026-11-26/models/realism-20.png","source_png_sha256":"47224eb080d4b9018b806d915aa8f1bc14490a21caa0faef35bb506091a90e2b","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-20.webp","thumbnail":"references/styles/thumbs/realism-20.webp","width":1536,"height":1024,"sha256":"9b713e50f40734f2b42cf72c93fa97fd12484353b39c45d3e0d85cdac3392c0d","description_ar":"رسم علمي توضيحي مع تقسيمات كبيرة للمواد."},{"id":"realism-30","style_id":"adjustable-realism","realism_level":30,"title_en":"Adjustable Realism - 30%","title_ar":"الواقعية المتدرجة — 30%","description_en":"Deliberate scientific illustration with large facets and sparse joints.","source_png":"experiments/style-realism-2026-11-26/models/realism-30.png","source_png_sha256":"77d5d4aa65a69de82cf6fb6c3290826080d22df33bacdd3acec9980788b2498f","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-30.webp","thumbnail":"references/styles/thumbs/realism-30.webp","width":1536,"height":1024,"sha256":"1cd6c010d6e1ea332303ddc3ce50768b8c86a2d8e39d664e917f3c7af6868887","description_ar":"رسم علمي توضيحي مع أوجه كبيرة وفواصل قليلة."},{"id":"realism-40","style_id":"adjustable-realism","realism_level":40,"title_en":"Adjustable Realism - 40%","title_ar":"الواقعية المتدرجة — 40%","description_en":"Deliberate scientific illustration with readable joints and bedding variation.","source_png":"experiments/style-realism-2026-11-26/models/realism-40.png","source_png_sha256":"1689b7a59da99c3d81ee9fc8fef3892b7248b6c38c1ae77d77330e54ebd495a5","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-40.webp","thumbnail":"references/styles/thumbs/realism-40.webp","width":1536,"height":1024,"sha256":"30d336ee0c4081a3338d9b4404c3a9aa80ce77bf019ca8c6e38308f925a70503","description_ar":"رسم علمي توضيحي مع فواصل مقروءة وتفاوت في الطبقات."},{"id":"realism-50","style_id":"adjustable-realism","realism_level":50,"title_en":"Adjustable Realism - 50%","title_ar":"الواقعية المتدرجة — 50%","description_en":"Deliberate scientific illustration with selective weathering and fractures.","source_png":"experiments/style-realism-2026-11-26/models/realism-50.png","source_png_sha256":"247f2c27f65c3656bc7592c2c5894f468f12b853462e7ed9698cc19fb8a0a41a","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-50.webp","thumbnail":"references/styles/thumbs/realism-50.webp","width":1536,"height":1024,"sha256":"79ec8723b5d789d3004aa621133e968d5ad69a52bdffce59187ac7768ccc3b0b","description_ar":"رسم علمي توضيحي مع تجوية وتشققات انتقائية."},{"id":"realism-60","style_id":"adjustable-realism","realism_level":60,"title_en":"Adjustable Realism - 60%","title_ar":"الواقعية المتدرجة — 60%","description_en":"Deliberate scientific illustration with weathering inside stable outcrop shapes.","source_png":"experiments/style-realism-2026-11-26/models/realism-60.png","source_png_sha256":"febb699211a5c494ae9acc950c0e41d9d3f0a03e595136b798ada3536995c59a","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"self_review","image":"references/styles/examples/realism-60.webp","thumbnail":"references/styles/thumbs/realism-60.webp","width":1536,"height":1024,"sha256":"11cdb7fe3ca272ddfd3639590f719e82f362de601cf6da9d05ba81f509245717","description_ar":"رسم علمي توضيحي مع تجوية داخل أشكال الانكشافات المثبتة."},{"id":"realism-70","style_id":"adjustable-realism","realism_level":70,"title_en":"Adjustable Realism - 70%","title_ar":"الواقعية المتدرجة — 70%","description_en":"Deliberate scientific illustration with fine cracks and roughness.","source_png":"experiments/style-realism-2026-11-26/models/realism-70.png","source_png_sha256":"3dea807d6899f6010da65e1c407b414b31eec9b36057ce952fcee4f65bcafe24","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"upper_spacing_partial","image":"references/styles/examples/realism-70.webp","thumbnail":"references/styles/thumbs/realism-70.webp","width":1536,"height":1024,"sha256":"4e35891c1caf7b978f2d62e7e8f6cbb61ee2414dd71f07541abb04b7a3ef25ca","description_ar":"رسم علمي توضيحي مع شقوق وخشونة دقيقة."},{"id":"realism-80","style_id":"adjustable-realism","realism_level":80,"title_en":"Adjustable Realism - 80%","title_ar":"الواقعية المتدرجة — 80%","description_en":"Deliberate scientific illustration with detailed weathering variation.","source_png":"experiments/style-realism-2026-11-26/models/realism-80.png","source_png_sha256":"d855bc254dcdff6ba93dd1667daaffe0cc58f0a1bc7462584255f71330cf3096","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"upper_spacing_partial","image":"references/styles/examples/realism-80.webp","thumbnail":"references/styles/thumbs/realism-80.webp","width":1536,"height":1024,"sha256":"42bba66664da2f5fb048b7c205545358d8c098cf1407dd590fe30a0bc04062ca","description_ar":"رسم علمي توضيحي مع تفاوت تفصيلي في التجوية."},{"id":"realism-90","style_id":"adjustable-realism","realism_level":90,"title_en":"Adjustable Realism - 90%","title_ar":"الواقعية المتدرجة — 90%","description_en":"Deliberate scientific illustration with rich irregular weathering.","source_png":"experiments/style-realism-2026-11-26/models/realism-90.png","source_png_sha256":"72ab6b3bba9ded3844acb6dd26879be66709278ab89e5897386c67d914897c8a","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"upper_spacing_partial","image":"references/styles/examples/realism-90.webp","thumbnail":"references/styles/thumbs/realism-90.webp","width":1536,"height":1024,"sha256":"6fcf0462d5f230c2549868e4db002edbc914e55e5ceb181181285b9f83637e54","description_ar":"رسم علمي توضيحي مع تجوية غنية غير منتظمة."},{"id":"realism-100","style_id":"adjustable-realism","realism_level":100,"title_en":"Adjustable Realism - 100%","title_ar":"الواقعية المتدرجة — 100%","description_en":"Deliberate scientific illustration with finely authored geological texture.","source_png":"experiments/style-realism-2026-11-26/models/realism-100.png","source_png_sha256":"96774587ae00aecd1d5519370ec974513b99c93a17c43cc6724dbf65bb96ab5e","generator":"ChatGPT","tool":"image_gen","model_id":"not_exposed","science_status":"scene_scale_self_review; exact_geometry_partial","visual_review":"upper_spacing_partial","image":"references/styles/examples/realism-100.webp","thumbnail":"references/styles/thumbs/realism-100.webp","width":1536,"height":1024,"sha256":"3f0a76ae4d3dbdf4a2dec5db35be556c6bd69dd09fc2cb2b151ed84a33514ce1","description_ar":"رسم علمي توضيحي مع خامة جيولوجية دقيقة مرسومة."},{"id":"flat-vector","style_id":"flat-vector","realism_level":null,"title_en":"Flat Vector Illustration","title_ar":"الرسم المتجهي المسطح","description_en":"Closed paths, flat colors and crisp riverbank outlines.","description_ar":"مسارات مغلقة وألوان مسطحة وحدود واضحة للضفاف.","width":1536,"height":1024,"image":"references/styles/examples/flat-vector.webp","thumbnail":"references/styles/thumbs/flat-vector.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/flat-vector.png","source_png_sha256":"09b26d53cea803827ba165efc7525a0331651052b08c61472cb1beb0ee5fbbca","sha256":"00a34827d808343d42d059895484cc9e5b2ee36749a8c1ee0403fbdac9a0755c"},{"id":"low-poly","style_id":"low-poly","realism_level":null,"title_en":"Low Poly Style","title_ar":"الرسم منخفض المضلعات","description_en":"Large triangular relief facets with clearly separated lit and shaded planes.","description_ar":"أوجه مثلثة كبيرة تفصل السفوح المضيئة عن المظللة.","width":1536,"height":1024,"image":"references/styles/examples/low-poly.webp","thumbnail":"references/styles/thumbs/low-poly.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/low-poly.png","source_png_sha256":"aab76fef1c946d94229528416dbdfb53b6f51bbdb7e9e53bb113f73acb126089","sha256":"47e36d369c0b9a54862ccfc62f36b580607bf2ef1d409cf33874796e931b0a6c"},{"id":"watercolor","style_id":"watercolor","realism_level":null,"title_en":"Watercolor Style","title_ar":"الرسم بالألوان المائية","description_en":"Layered pigment washes keep banks and bedding lines legible.","description_ar":"طبقات من الألوان المائية مع وضوح الضفاف وحدود الطبقات الصخرية.","width":1536,"height":1024,"image":"references/styles/examples/watercolor.webp","thumbnail":"references/styles/thumbs/watercolor.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/watercolor.png","source_png_sha256":"6463ab7fa9a833a4e595bcb909b2a2e205d6e832486f49bc54a177396a14dcb5","sha256":"0e451d34ba8e13a68c4cf11c780c5f16147aaee486d185a47fcf56e5df2dc97c"},{"id":"pen-and-ink","style_id":"pen-and-ink","realism_level":null,"title_en":"Pen and Ink Illustration","title_ar":"الرسم بالقلم والحبر","description_en":"Monochrome contours, directional hatching and stippled deposits.","description_ar":"حدود أحادية اللون وتهشير اتجاهي وتنقيط للرواسب.","width":1536,"height":1024,"image":"references/styles/examples/pen-and-ink.webp","thumbnail":"references/styles/thumbs/pen-and-ink.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/pen-and-ink.png","source_png_sha256":"92afdd694e562ce388f2af5a68d748398498c5c8890a32c0b2b181a40c638fcc","sha256":"80065480178153a2dfa302425ee83e18b48c64c2089a949d53df0c2d9e829592"},{"id":"colored-pencil","style_id":"colored-pencil","realism_level":null,"title_en":"Colored Pencil Illustration","title_ar":"الرسم بالأقلام الملونة","description_en":"Visible strokes and layered colored-pencil shading.","description_ar":"خطوط أقلام ملونة ظاهرة وتظليل متدرّج بالطبقات.","width":1536,"height":1024,"image":"references/styles/examples/colored-pencil.webp","thumbnail":"references/styles/thumbs/colored-pencil.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/colored-pencil.png","source_png_sha256":"430f8408a4c444dc7be21ae35ee3f8f7b8745899a4259268377a8544ee2591f5","sha256":"406a58cc7236023acb2ae687e1e38cb352f8ded620137949acf6633b7ba02ebe"},{"id":"clay-render","style_id":"clay-render","realism_level":null,"title_en":"Clay Render Style","title_ar":"أسلوب المجسّمات الطينية","description_en":"Matte sculpted surfaces and soft shadows over the same relief.","description_ar":"سطوح طينية مطفأة وظلال ناعمة على التضاريس نفسها.","width":1536,"height":1024,"image":"references/styles/examples/clay-render.webp","thumbnail":"references/styles/thumbs/clay-render.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/clay-render.png","source_png_sha256":"51cd64eba5573ca7244ed407b1fbdb23ef8105935be8272e38849b696c382dd2","sha256":"085b45e57d5ee16cdc9757d84711af3abf57fc0267541f01cfbf77cb5c72cddc"},{"id":"paper-cut","style_id":"paper-cut","realism_level":null,"title_en":"Paper Cut Style","title_ar":"الورق متعدد الطبقات","description_en":"Cut-paper surfaces with layered edges and shallow offset shadows.","description_ar":"سطوح ورقية مقصوصة بحواف متراكبة وظلال قصيرة.","width":1536,"height":1024,"image":"references/styles/examples/paper-cut.webp","thumbnail":"references/styles/thumbs/paper-cut.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/paper-cut.png","source_png_sha256":"9d691083cf54d5cdcf0d4023c27a720287d187d2ef23229e2e3fba7444471cfb","sha256":"be2dfbde802577a56f578b3dd5462e5b4bb146497a7b76b90038138059432b30"},{"id":"physiographic","style_id":"physiographic","realism_level":null,"title_en":"Physiographic Illustration","title_ar":"الرسم الجغرافي والفيزيوجرافي","description_en":"Relief hachures explain slopes, ridge breaks and drainage.","description_ar":"خطوط فيزيوجرافية تبيّن السفوح وتكسّرات الحواف والتصريف.","width":1536,"height":1024,"image":"references/styles/examples/physiographic.webp","thumbnail":"references/styles/thumbs/physiographic.webp","source":"OpenAI ImageGen, fixed-view edit of the SGI Classic Cartoon valley plate","geometry_source":"references/styles/examples/classic-cartoon.webp","source_png":"dist/valley-style-revision/sources/physiographic.png","source_png_sha256":"54d0cb88aa8cae18782fd04908dc59d3fde657c452982cf9940783794b35da07","sha256":"c2337796f3ec6de8b937a9a52fac777be5c9456f024d2a2c796b612d4162ac5b"}],"limits":["Percentages are descriptive prompt profiles, not calibrated renderer settings.","Upper realism levels are visually close; strict monotonicity remains partial.","Exact geometric retention remains partial.","Anime separation is modest in the first valley sample.","Hybrid transfer beyond one valley has not been tested."],"map_policy":"Maps retain their separate data, projection, extent and preservation contracts; panoramic examples supply visual techniques only."};
const VALLEY_ANCHORS={"source":"references/styles/examples/japanese-anime.webp","source_sha256":"322a50ec7f1f6168d6347b01574cdb91f71889c378ecf939148df3722096567f","canvas_px":[1536,1024],"frame":"Conceptual north declared by the user. The source camera looks upstream from the south. Elevations and depths are inferred from one illustration.","source_camera":{"position":[0,-2500,1050],"pitch_down_deg":16,"focal_px":1120},"river_upstream_to_downstream_px":[[470,369],[495,389],[489,412],[524,429],[590,448],[590,471],[519,497],[420,520],[326,549],[303,570],[320,600],[383,620],[501,635],[666,647],[828,659],[958,685],[1039,716],[1050,745],[1017,776],[928,807],[800,839],[690,874],[592,922],[555,967],[516,1017]],"landmarks":[{"id":"P1","kind":"peak","pixel":[293,143],"depth_n":5500},{"id":"P2","kind":"peak","pixel":[769,99],"depth_n":6150},{"id":"P3","kind":"peak","pixel":[1250,151],"depth_n":5200},{"id":"H","kind":"headwater","pixel":[470,369],"river_index":0},{"id":"B1","kind":"bend","pixel":[303,570],"river_index":9,"bar_side":"east"},{"id":"B2","kind":"bend","pixel":[1050,745],"river_index":17,"bar_side":"west"},{"id":"D","kind":"downstream","pixel":[516,1017],"river_index":24},{"id":"O1","kind":"outcrop","pixel":[1050,458],"cap_pixel":[1040,350],"face_bands":5},{"id":"O2","kind":"outcrop","pixel":[1377,477],"cap_pixel":[1380,396],"face_bands":5},{"id":"T1","kind":"trees","pixel":[172,548],"count":5},{"id":"T2","kind":"trees","pixel":[318,475],"count":3},{"id":"T3","kind":"trees","pixel":[925,630],"count":7},{"id":"T4","kind":"trees","pixel":[170,823],"count":5},{"id":"R","kind":"boulder","pixel":[1245,887]}]};
// The portable contract stores intent independently of preview state and review.
const CONSTRAINT_OPERATORS = ['eq','range','include','exclude','relation','preserve'];
const CONSTRAINT_STRENGTHS = ['hard','soft','delegated','default'];
const CONSTRAINT_ORIGINS = ['user-explicit','user-confirmed','inherited','delegated','default','inferred','demo-only','source-lock'];
const CONSTRAINT_SCOPES = ['scene','view','artifact','execution'];
const CONSTRAINT_METHODS = ['file-measurement','pixel-mask','geometry','visual-review','scientific-review','tool-call'];
const GATES = ['execution','science','spatial','visual','delivery'];
const VERIFY_STATES = ['VERIFIED','PARTIAL','FAILED','BLOCKED','NOT RUN','NOT APPLICABLE'];
const contractPath = /^(?!(?:.*\.)?(?:__proto__|prototype|constructor)(?:\.|$))[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)*$/;
const idPattern = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/;
const equivalent = (left,right) => {
  if (left===right) return true;
  if (!left || !right || typeof left!=='object' || typeof right!=='object' || Array.isArray(left)!==Array.isArray(right)) return false;
  return Object.keys(left).length===Object.keys(right).length &&
    Object.keys(left).every(key=>Object.hasOwn(right,key)&&equivalent(left[key],right[key]));
};
const items = value => Array.isArray(value)?value:[value];
const contains = (values,value) => items(values).some(item=>equivalent(item,value));
const verifyValue = (constraint,observed) => {
  const {operator,value} = constraint;
  switch (operator) {
    case 'eq': return equivalent(value,observed);
    case 'range': return Number.isFinite(observed)&&observed>=value[0]&&observed<=value[1];
    case 'include': return items(value).every(item=>contains(observed,item));
    case 'exclude': return items(value).every(item=>!contains(observed,item));
    default: return equivalent(value,observed);
  }
};
const fileFields=['width_px','height_px','format','dpi','icc_sha256'];
const positivePixel = value=>Number.isSafeInteger(value)&&value>0;
const isDigest = value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const gateForMethod = method=>({
  'file-measurement':'delivery','pixel-mask':'execution',geometry:'spatial','visual-review':'visual',
  'scientific-review':'science','tool-call':'execution',
})[method];
function validateConstraints(constraints) {
  if (!Array.isArray(constraints)) throw Error('Invalid constraint list');
  const ids=new Set();
  for (const c of constraints) {
    if (!c || typeof c.id!=='string'||!idPattern.test(c.id) || /^(gate\.|view\.|lock\.)/.test(c.id) || ids.has(c.id) ||
        typeof c.path!=='string'||!contractPath.test(c.path) ||
        !CONSTRAINT_OPERATORS.includes(c.operator) || !CONSTRAINT_STRENGTHS.includes(c.strength) ||
        !CONSTRAINT_ORIGINS.includes(c.origin) || !CONSTRAINT_SCOPES.includes(c.scope) ||
        !CONSTRAINT_METHODS.includes(c.verification) || !Object.hasOwn(c,'value') ||
        !['active','unresolved','superseded'].includes(c.resolution) || typeof c.user_reference!=='string' ||
        (c.unit!==undefined&&typeof c.unit!=='string') ||
        (c.inherited_from!==undefined&&(!Number.isSafeInteger(c.inherited_from)||c.inherited_from<1)) ||
        (c.replaces!==undefined&&!idPattern.test(c.replaces??'')) ||
        (c.resolution==='superseded'&&!idPattern.test(c.superseded_by??''))) throw Error('Invalid constraint');
    if (c.resolution!=='superseded'&&c.operator==='range'&&(!Array.isArray(c.value)||c.value.length!==2||!c.value.every(Number.isFinite)||c.value[0]>c.value[1]))
      throw Error('Invalid constraint range');
    const property=c.path.split('.')[1];
    if (c.verification==='file-measurement'&&(!c.path.startsWith('output.')||!fileFields.includes(property)||c.path!==`output.${property}`))
      throw Error('Unknown file measurement');
    if (c.resolution==='active'&&c.operator==='eq') {
      if (['output.width_px','output.height_px'].includes(c.path)&&!positivePixel(c.value)) throw Error('Invalid requested pixels');
      if (c.path==='output.format'&&(typeof c.value!=='string'||!/^[a-z0-9-]+$/.test(c.value))) throw Error('Invalid requested file format');
      if (c.path==='output.dpi'&&(!Number.isFinite(c.value)||c.value<=0)) throw Error('Invalid requested DPI');
      if (c.path==='output.icc_sha256'&&!isDigest(c.value)) throw Error('Invalid requested profile digest');
    }
    ids.add(c.id);
  }
  for (const c of constraints) {
    if (c.replaces && !constraints.some(old=>old.id===c.replaces&&old.path===c.path&&old.superseded_by===c.id))
      throw Error('Invalid constraint replacement');
    if (c.resolution==='superseded'&&!constraints.some(next=>next.id===c.superseded_by&&next.replaces===c.id))
      throw Error('Invalid superseded constraint');
  }
}
const bindingConstraints = constraints => constraints.filter(c=>c.strength==='hard'&&c.resolution!=='superseded');
function makeConstraint(path,value,options={}) {
  const scope=path.startsWith('camera.')?'view':path.startsWith('output.')?'artifact':path.startsWith('execution.')?'execution':'scene';
  const method=scope==='artifact'&&fileFields.includes(path.slice(7))?'file-measurement':scope==='execution'?'tool-call':
    scope==='view'&&typeof value==='number'?'geometry':'visual-review';
  return {id:path,path,value,operator:'eq',strength:'hard',origin:'user-explicit',scope,
    resolution:'active',verification:method,user_reference:'',...options};
}
function constraintConflicts(constraints) {
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const conflicts=[];
  const conflict=(a,b,reason)=>conflicts.push({constraint_ids:[a.id,b.id],reason});
  for (const [index,a] of hard.entries()) for (const b of hard.slice(index+1)) {
    if (a.path===b.path) {
      const operators=[a.operator,b.operator];
      const fixed=operators.includes('eq')?(a.operator==='eq'?a:b):null;
      const other=fixed===a?b:a;
      const inclusive=operators.includes('include')?(a.operator==='include'?a:b):null;
      const exclusive=a.operator==='exclude'?a:b;
      if ((fixed && ['eq','range','include','exclude','preserve'].includes(other.operator)&&!verifyValue(other,fixed.value))||
          (a.operator==='range'&&b.operator==='range'&&(a.value[1]<b.value[0]||b.value[1]<a.value[0]))||
          (inclusive&&operators.includes('exclude')&&items(inclusive.value).some(item=>contains(exclusive.value,item))))
        conflict(a,b,`Incompatible requirements for ${a.path}.`);
    }
    const [first,second]=[a,b].sort((x,y)=>x.path.localeCompare(y.path));
    if(first.path==='text.enabled'&&first.operator==='eq'&&first.value===false&&second.path==='text.labels'&&
        (second.operator==='include'||(second.operator==='eq'&&second.value!==false)))
      conflict(first,second,'New labels conflict with the instruction to omit writing.');
    if(first.operator!=='eq'||second.operator!=='eq') continue;
    if(first.path==='representation.type'&&first.value==='annotated-panorama'&&
        ['text.enabled','text.labels'].includes(second.path)&&second.value===false)
      conflict(first,second,'Annotated panorama requires an agreed annotation policy.');
    if(first.path==='camera.pitch_down_deg'&&second.path==='camera.pitch_mode'&&second.value==='aim_point')
      conflict(first,second,'A manual pitch and automatic aim cannot both control tilt.');
  }
  return conflicts;
}

function validateScience(graph) {
  if (graph==null) return;
  if (!Array.isArray(graph.entities)||!Array.isArray(graph.relations)) throw Error('Invalid scientific scene graph');
  const ids=new Set();
  for(const entity of graph.entities) {
    if (!entity||!idPattern.test(entity.id??'')||ids.has(entity.id)||typeof entity.kind!=='string'||!entity.kind.trim()||
        !['primary','supporting','optional','forbidden'].includes(entity.role)||
        !['observed','supported','inferred','conceptual','unknown'].includes(entity.certainty))
      throw Error('Invalid scientific entity');
    ids.add(entity.id);
  }
  for(const edge of graph.relations) {
    if (!edge||!ids.has(edge.from)||!ids.has(edge.to)||edge.from===edge.to||typeof edge.type!=='string'||!edge.type.trim()||
        !['required','optional','forbidden'].includes(edge.visibility)||
        (edge.method!==undefined&&!['geometry','scientific-review'].includes(edge.method))||
        (edge.validity!==undefined&&!['supported','contradicted','unknown'].includes(edge.validity)))
      throw Error('Invalid scientific relation');
  }
}

function scienceIssues(graph,constraints) {
  if (!graph) return [];
  const entities=new Map(graph.entities.map(item=>[item.id,item]));
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const required=item=>item.role==='primary'||item.visibility==='required'||
    hard.some(c=>c.path==='content.visible'&&c.operator==='include'&&contains(c.value,item.id));
  const issues=[];
  for(const edge of graph.relations) {
    const from=entities.get(edge.from),to=entities.get(edge.to);
    const relevant=hard.filter(c=>c.path.startsWith('content.')&&[edge.from,edge.to].some(id=>contains(c.value,id)));
    if(edge.validity==='contradicted'||
       (edge.type==='incompatible-with'&&required(from)&&required(to)&&edge.validity==='supported')||
       (edge.type==='occluded-by'&&edge.method==='geometry'&&edge.validity==='supported'&&required(from))||
       (edge.type==='requires'&&required(from)&&to.role==='forbidden')) {
      issues.push({constraint_ids:relevant.map(c=>c.id),reason:`${edge.from} ${edge.type} ${edge.to}${edge.condition?` (${edge.condition})`:''}.`});
    }
  }
  return issues;
}

function reviseConstraints(constraints,updates,revision){
  const working=structuredClone(constraints);
  for (const change of updates) {
    const old=working.find(c=>c.id===change.replaces);
    if (change.replaces&&(!old||old.resolution==='superseded'||old.path!==change.path||old.origin==='source-lock'||
        !['user-explicit','user-confirmed'].includes(change.origin))) throw Error('An explicit change must name the active, replaceable constraint');
    const next = {...makeConstraint(change.path,change.value),...change};
    if(!change.id || next.id===old?.id) next.id=`${next.path}.${revision+1}.${working.length}`;
    if (old) { old.resolution='superseded'; old.superseded_by=next.id; }
    working.push(next);
  }
  for (const c of working.slice(0,constraints.length)) if(c.resolution!=='superseded') c.inherited_from??=revision;
  validateConstraints(working);
  return working;
}


// Conversation and studio share IDs and an explicit contract for the drawing surface.
const HYBRID_STYLE = 'sgi-hybrid-illustration';
const ASSET_ROLES = ['protected-map','edit-image','study-area','vector-guide','elevation-guide','style-reference','edit-mask','rendition'];
const SCENE_VERSION = '2.0.0';
const OPERATIONS = ['new-scene','content-edit','style-only','camera-only','compound-edit'];
const INPUT_ROUTES = ['existing-map','map-guides','aoi-to-scene','free-scene'];
const EDIT_SCOPES = ['content','style','camera','output'];
const DELIVERABLES = ['still-image','geo-image','editable-model'];
const SCOPES_BY_OPERATION = {'new-scene':[], 'content-edit':['content'], 'style-only':['style'],
  'camera-only':['camera'], 'compound-edit':EDIT_SCOPES};
const MAP_LOCKS = ['dimensions','scale','projection','extent','frame','title','legend','labels','outside-mask'];
const IMAGE_LOCKS = ['dimensions','framing','viewpoint','landmarks','spatial-relationships'];
const assetId = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/.test(value);
const makeRequest = (operation='new-scene') => ({
  operation, task:'draw', input_route:null, deliverable:'still-image', edit_scopes:[],
  assets:[], target_asset_id:null, original_asset_id:null, labels:null, spatial_scope:'open', output_transform:null,
  constraints:[], user_request:'', science:null, mask_review:null, candidate:null, art:null, legacy_art:null
});
const targetAsset = scene => scene.request?.assets.find(asset => asset.id === scene.request.target_asset_id);
const isProtected = scene => targetAsset(scene)?.role==='protected-map'||scene.request?.operation==='protected-map';
const sameView = scene => isProtected(scene)||scene.request?.operation==='style-only';
const currentArt = scene => scene.request?.art?.revision === scene.dialogue.revision
  ? scene.request.assets.find(asset => asset.id === scene.request.art.asset_id) : null;
const routeFor = (request, protectedMap) => protectedMap ?
  (request.assets.some(asset=>['vector-guide','elevation-guide','study-area'].includes(asset.role))?'map-guides':'existing-map') :
  (request.assets.some(asset=>asset.role==='study-area')?'aoi-to-scene':'free-scene');

function migrateRequest(scene, legacyVersion) {
  const input=scene.request;
  if(!input||!legacyVersion) return;
  const protectedMap=isProtected(scene);
  const operation=input.operation==='protected-map'?'content-edit':input.operation;
  const next={...makeRequest(operation),...input,operation};
  next.input_route??=routeFor(next,protectedMap);
  if(next.original_asset_id===null) {
    const originals=next.assets.filter(asset=>['edit-image','protected-map'].includes(asset.role));
    if(originals.length===1) next.original_asset_id=originals[0].id;
  }
  next.original_asset_id??=next.target_asset_id;
  next.edit_scopes=SCOPES_BY_OPERATION[operation]??[];
  // v1 saved metadata does not establish artifact verification.
  next.legacy_art=next.art;
  next.art=null;
  const legacy=(path,value)=>{
    if(!next.constraints.some(c=>c.path===path)) next.constraints.push(
      makeConstraint(path,value,{origin:'inherited',user_reference:'Legacy recorded choice'}));
  };
  if(scene.brief.subject) legacy('scene.subject',scene.brief.subject);
  if(scene.brief.purpose) legacy('scene.purpose',scene.brief.purpose);
  if(next.labels!==null) legacy('text.labels',next.labels);
  for(const key of ['width_px','height_px','format']) {
    if (scene.brief[key]!=null) legacy('output.'+key,scene.brief[key]);
  }
  if(scene.style.style_id!==HYBRID_STYLE||operation==='style-only') legacy('style.id',scene.style.style_id);
  if(scene.style.realism_percent!=null) legacy('style.realism_percent',scene.style.realism_percent);
  if(scene.representation.type!=='panorama') legacy('representation.type',scene.representation.type);
  for(const key of scene.camera_choices??[]) if (scene.camera[key]!=null)
    legacy('camera.'+key,scene.camera[key]);
  scene.request=next;
}

function validateRequest(scene) {
  const request = scene.request;
  if (!request) return scene;
  if (!assetId(scene.project_id) || !OPERATIONS.includes(request.operation) ||
      !['open','bounded'].includes(request.spatial_scope) ||
      !(request.labels === null || typeof request.labels === 'boolean') ||
      !Array.isArray(request.assets) || request.assets.length > 100) throw Error('Invalid drawing request');
  const ids = new Set();
  for (const asset of request.assets) {
    if (!assetId(asset?.id) || ids.has(asset.id) || !ASSET_ROLES.includes(asset.role) ||
        typeof asset.name !== 'string' || !asset.name.trim() || asset.name.length > 260) throw Error('Invalid scene asset');
    for (const key of ['width_px','height_px']) {
      if (asset[key] !== undefined && (!Number.isSafeInteger(asset[key]) || asset[key]<1)) throw Error('Invalid asset dimensions');
    }
    if ((asset.width_px === undefined) !== (asset.height_px === undefined)) throw Error('Asset dimensions must come as a pair');
    if (asset.sha256 !== undefined && (typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256))) throw Error('Invalid asset digest');
    if (asset.crs !== undefined && (typeof asset.crs !== 'string' || asset.crs.length>1024)) throw Error('Invalid asset CRS');
    if (asset.extent !== undefined && (!Array.isArray(asset.extent) || asset.extent.length!==4 || !asset.extent.every(Number.isFinite) ||
        asset.extent[0]>asset.extent[2] || asset.extent[1]>asset.extent[3])) throw Error('Invalid asset extent');
    if(asset.gis_format!==undefined&&(!['GeoTIFF','Shapefile ZIP','GeoPackage','GeoJSON','File Geodatabase','Shapefile'].includes(asset.gis_format)||
        !['study-area','vector-guide','elevation-guide'].includes(asset.role)||
        !['attached','inspected','previewed'].includes(asset.gis_status)))throw Error('Invalid GIS asset');
    if (asset.scale !== undefined && (!(typeof asset.scale === 'string' && asset.scale.length<=80) && !(Number.isFinite(asset.scale)&&asset.scale>0))) throw Error('Invalid asset scale');
    ids.add(asset.id);
  }
  const target = targetAsset(scene);
  if (request.target_asset_id !== null && !target) throw Error('Unknown drawing target');
  if (!['draw','review','research','development'].includes(request.task)||
      !INPUT_ROUTES.includes(request.input_route)||!DELIVERABLES.includes(request.deliverable)||
      !Array.isArray(request.edit_scopes)||new Set(request.edit_scopes).size!==request.edit_scopes.length||
      request.edit_scopes.some(scope=>!SCOPES_BY_OPERATION[request.operation].includes(scope))||
      (request.operation==='compound-edit'&&request.edit_scopes.length===0)||
      (request.operation!=='compound-edit'&&request.edit_scopes.length!==SCOPES_BY_OPERATION[request.operation].length)||
      typeof request.user_request!=='string'||
      ![null,'rescale','crop','recompose','stretch'].includes(request.output_transform)) throw Error('Invalid request routing');
  const map=isProtected(scene);
  if ((request.operation==='new-scene'&&target)||
      (target&&!['protected-map','edit-image','rendition'].includes(target.role))||
      (request.original_asset_id!==null&&!ids.has(request.original_asset_id))||
      (['existing-map','map-guides'].includes(request.input_route)!==map)||
      (map&&request.spatial_scope!=='bounded')) throw Error('Drawing operation and target role disagree');
  validateConstraints(request.constraints);
  validateScience(request.science);
  const review=request.mask_review;
  if(review!==null&&(!assetId(review?.mask_asset_id)||!assetId(review.source_asset_id)||
      !isDigest(review.source_sha256)||!isDigest(review.mask_sha256)||review.registered!==true||
      !Number.isSafeInteger(review.revision)||review.revision<1||typeof review.authorization!=='string'||
      !review.authorization.trim()||typeof review.observation!=='string'||!review.observation.trim()))
    throw Error('Invalid mask review record');
  for(const key of ['art','candidate','legacy_art']) {
    const entry=request[key];
    if(entry!==null&&(!request.assets.some(asset=>asset.id===entry?.asset_id&&asset.role==='rendition')||
        !Number.isSafeInteger(entry?.revision)||entry.revision<1||entry.revision>scene.dialogue.revision))
      throw Error('Invalid artistic rendition');
  }
  const accepted=request.assets.find(asset=>asset.id===request.art?.asset_id);
  if (accepted) {
    const proof=accepted.acceptance;
    if(proof?.status!=='accepted'||proof.project_id!==scene.project_id||proof.artifact_id!==accepted.id||
       proof.revision!==request.art.revision||proof.artifact_sha256!==accepted.sha256||!isDigest(accepted.sha256)||
       proof.measurement?.sha256!==accepted.sha256||proof.measurement.width_px!==accepted.width_px||
       proof.measurement.height_px!==accepted.height_px||proof.measurement.format!==accepted.format||
       !Array.isArray(proof.criteria)||proof.criteria.some(check=>check.status!=='VERIFIED')||
       GATES.some(gate=>proof.gates?.[gate]!=='VERIFIED'||!proof.criteria.some(check=>check.gate===gate))||
       (request.art.revision===scene.dialogue.revision&&(proof.source_asset_id!==request.target_asset_id||
         bindingConstraints(effectiveConstraints(scene)).some(c=>!proof.criteria.some(check=>
           check.criterion_id===c.id&&check.method===c.verification)))))
      throw Error('Invalid accepted rendition evidence');
  }

  return scene;
}

function screenPixels(tier, orientation) {
  if (!['landscape','portrait'].includes(orientation)) throw Error('Choose landscape or portrait for a screen preset');
  const presets = {'2K':[2560,1440], '4K':[3840,2160], 'DCI 2K':[2048,1080], 'DCI 4K':[4096,2160]};
  const size = presets[tier];
  if (!Array.isArray(size)) throw Error('Unknown screen preset');
  const [width_px,height_px] = orientation==='portrait' ? [...size].reverse() : size;
  return {width_px,height_px};
}

function effectiveConstraints(scene) {
  const target=targetAsset(scene), map=isProtected(scene), request=scene.request;
  const constraints=[...request.constraints];
  const lock=(path,value,options={}) => constraints.push(makeConstraint(path,value,
    {id:'lock.'+path,origin:'source-lock',user_reference:target?.id??'',...options}));
  if(target?.width_px&&(map||!request.output_transform||!request.edit_scopes.includes('output'))) {
    lock('output.width_px',target.width_px);
    lock('output.height_px',target.height_px);
  }
  if(map) {
    lock('representation.type','plan-view');
    lock('output.format','png');
    lock('scope.spatial','bounded');
    lock('source.protected_pixels',0,{verification:'pixel-mask'});
  }
  if(!map&&request.assets.some(asset=>asset.role==='study-area')) lock('scope.spatial','bounded');
  if(request.deliverable==='geo-image'&&target?.crs){
    lock('output.crs',target.crs,{verification:'geometry'});
    if(target.geo_transform) lock('output.geo_transform',target.geo_transform,{verification:'geometry'});
  }
  return constraints;
}

function plannedOutput(scene) {
  const choices = effectiveConstraints(scene).filter(c=>c.resolution==='active'&&c.operator==='eq'&&c.path.startsWith('output.'));
  const keys = [...new Set([...Object.keys(scene.brief).filter(k=>['width_px','height_px','format'].includes(k)),...choices.map(c=>c.path.slice(7))])];
  return Object.fromEntries(keys.map(key=>[key,choices.find(c=>c.path==='output.'+key&&c.strength==='hard')?.value??
    choices.find(c=>c.path==='output.'+key)?.value??scene.brief[key]]));
}

function maskReviewIssue(scene) {
  const {mask_review:review,assets}=scene.request;
  const mask=assets.find(asset=>asset.id===review?.mask_asset_id&&asset.role==='edit-mask');
  const source=targetAsset(scene);
  if (!mask || !source?.sha256 || !mask.sha256 || review.source_asset_id!==source.id ||
      review.source_sha256!==source.sha256||review.mask_sha256!==mask.sha256 ||
      review.revision!==scene.dialogue.revision || review.registered!==true ||
      typeof review.authorization!=='string'||!review.authorization.trim()||
      typeof review.observation!=='string'||!review.observation.trim()||
      mask.width_px!==source.width_px||mask.height_px!==source.height_px||!source.width_px)
    return 'Review and register the authorized mask against the measured, hashed source for this revision.';
  return null;
}

function requestReadiness(scene) {
  const request=scene.request, constraints=effectiveConstraints(scene);
  if(request.task!=='draw') return {status:'READY',reasons:[],render:false,question:null};
  const conflicts=[...constraintConflicts(constraints),...scienceIssues(request.science,constraints)];
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const issue=(reason,...paths)=>({reason,constraint_ids:hard.filter(c=>paths.includes(c.path)).map(c=>c.id)});
  const camera=Object.fromEntries(hard.filter(c=>c.path.startsWith('camera.')&&c.operator==='eq').map(c=>[c.path.slice(7),c.value]));
  if(isProtected(scene)&&request.edit_scopes.includes('camera')) conflicts.push(issue('A protected map retains its view. Use a separate authorized derivative.'));
  if(isProtected(scene)&&request.output_transform) conflicts.push(issue('The protected map master cannot be resized, cropped or stretched.'));
  for(const [key,minimum,maximum] of [['height_agl_m',0,Infinity],['horizontal_distance_m',0,Infinity],
    ['view_range_m',0,Infinity],['pitch_down_deg',-90,90],['horizontal_fov_deg',0,180],
    ['left_offset_deg',0,180],['right_offset_deg',0,180]]) {
    const value=camera[key];
    if(value!==undefined&&(!Number.isFinite(value)||value<minimum||value>maximum||
      ((key.includes('fov')||key==='view_range_m')&&(value===minimum||value===maximum))))
      conflicts.push(issue(`Physically invalid camera value for ${key}.`,'camera.'+key));
  }
  if(scene.representation.type==='plan-view'&&Number.isFinite(camera.pitch_down_deg)&&camera.pitch_down_deg!==90)
    conflicts.push(issue('An oblique tilt cannot define an orthographic plan view.','representation.type','camera.pitch_down_deg'));
  const scope=hard.find(c=>c.path==='scope.spatial'&&c.operator==='eq');
  if(scope&&scope.value!==request.spatial_scope) conflicts.push(issue('The requested spatial scope disagrees with the scene boundary.','scope.spatial'));
  const stateValues={
    'scene.subject':scene.brief.subject,'scene.purpose':scene.brief.purpose,'text.labels':request.labels,
    'style.id':scene.style.style_id,'style.realism_percent':scene.style.realism_percent,
    'representation.type':scene.representation.type,
  };
  for(const [path,value] of Object.entries(stateValues)) {
    if(hard.some(c=>c.path===path&&c.operator==='eq'&&c.value!==value))
      conflicts.push(issue(`Stored scene settings disagree with the binding value for ${path}.`,path));
  }
  if(camera.fov_mode==='symmetric'&&camera.left_offset_deg!==undefined&&camera.right_offset_deg!==undefined&&camera.left_offset_deg!==camera.right_offset_deg)
    conflicts.push(issue('Symmetric FOV conflicts with unequal side angles.','camera.fov_mode','camera.left_offset_deg','camera.right_offset_deg'));
  if([camera.horizontal_fov_deg,camera.left_offset_deg,camera.right_offset_deg].every(Number.isFinite)&&
      Math.abs(camera.horizontal_fov_deg-camera.left_offset_deg-camera.right_offset_deg)>1e-8)
    conflicts.push(issue('Horizontal FOV differs from the two side angles.','camera.horizontal_fov_deg','camera.left_offset_deg','camera.right_offset_deg'));
  if(camera.observer_bearing_from_aim_deg!==undefined&&camera.azimuth_deg!==undefined&&
      (camera.observer_bearing_from_aim_deg+180)%360!==camera.azimuth_deg&&camera.anchor_mode==='target_locked')
    conflicts.push(issue('Observer bearing, gaze and target lock require consistent horizontal directions.','camera.observer_bearing_from_aim_deg','camera.azimuth_deg','camera.anchor_mode'));
  if(camera.pitch_mode==='manual'&&camera.require_centered_aim===true&&
      [camera.pitch_down_deg,camera.horizontal_distance_m,camera.camera_elevation_m,camera.aim_elevation_m].every(Number.isFinite)&&
      Math.abs(Math.atan2(camera.camera_elevation_m-camera.aim_elevation_m,camera.horizontal_distance_m)*180/Math.PI-camera.pitch_down_deg)>0.01)
    conflicts.push(issue('Manual tilt misses the required exact aim point.','camera.pitch_down_deg','camera.require_centered_aim'));
  if(conflicts.length) return {status:'CONFLICT',reasons:conflicts,render:false,question:null};
  const reasons=bindingConstraints(constraints).filter(c=>c.resolution==='unresolved')
    .map(c=>({constraint_ids:[c.id],reason:c.user_reference||`Resolve ${c.path}.`}));
  const target=targetAsset(scene), output=plannedOutput(scene);
  if(request.operation!=='new-scene'&&!target) reasons.push(issue('Choose the image or map to edit.'));
  if(!scene.brief.subject.trim()&&!target&&!hard.some(c=>c.path==='scene.subject'&&c.value))
    reasons.push(issue('Specify the drawing subject.','scene.subject'));
  if(!output.width_px||!output.height_px) reasons.push(issue('Resolve the final width and height.','output.width_px','output.height_px'));
  if(isProtected(scene)) {
    const maskIssue=maskReviewIssue(scene);
    if(maskIssue) reasons.push(issue(maskIssue,'source.protected_pixels'));
  }
  if(reasons.length) return {status:'NEEDS_INPUT',reasons,render:false,question:reasons.map(item=>item.reason).join(' ')};
  return {status:'READY',reasons:[],render:true,question:null};
}

function drawingRequest(scene) {
  const request=scene.request;
  if (!request) return null;
  const target=targetAsset(scene), map=isProtected(scene);
  const locks=map?MAP_LOCKS:request.operation==='style-only'?IMAGE_LOCKS:
    request.operation==='camera-only'?['dimensions','landmarks','spatial-relationships','style','representation','scene-content']:
    request.operation==='content-edit'?['dimensions','viewpoint','unmodified-content']:[];
  return {
    project_id:scene.project_id,revision:scene.dialogue.revision,parent_revision:scene.dialogue.parent_revision??null,
    operation:request.operation,draw_task:request.task,input_route:request.input_route,edit_scopes:request.edit_scopes,
    target:target??null,target_role:target?.role??'none',original_asset_id:request.original_asset_id,
    preservation_policy:map?'authorized-mask':request.operation==='camera-only'?'scene-geometry':target?'inherited-locks':'open-new-scene',
    assets:request.assets.filter(asset=>asset.role!=='rendition'||asset.id===target?.id),
    labels:request.labels,spatial_scope:request.spatial_scope,locks,constraints:effectiveConstraints(scene),
    user_request:request.user_request,delta:scene.dialogue.delta??null,science:request.science,
    deliverable:request.deliverable,output_transform:request.output_transform,
    approximate_hidden_geometry:request.edit_scopes.includes('camera')&&!scene.terrain,
    requires_reviewed_mask:map,mask_review:request.mask_review,readiness:requestReadiness(scene)
  };
}


const LIMIT = 8500;
const ISLAND_REVISION = 5;
const MIN_VIEW_RANGE = 10;
const MAX_VIEW_RANGE = 12000;
const SCENE_STAGES = ['scene', 'style', 'review'];
const REPRESENTATIONS = ['scientific-2d','panorama','plan-view','block-diagram','cutaway','process-sequence','shaded-relief','annotated-panorama'];
const usesCamera=type=>['panorama','annotated-panorama','scientific-2d'].includes(type);
const CAMERA_PREFERENCE_FIELDS=['azimuth_deg','horizontal_distance_m','height_agl_m','pitch_mode','pitch_down_deg',
  'left_offset_deg','right_offset_deg','view_range_m','anchor_mode','fov_mode','east_m','north_m','locked_aim'];
const DEFAULT = Object.freeze({
  schema_version: SCENE_VERSION, project_id: 'synthetic-island-demo',
  scene_type: 'synthetic', terrain_seed: 73182, terrain_revision: ISLAND_REVISION,
  dialogue: {mode: 'guided', stage: 'scene', revision: 1},
  target: {id: 'river-valley', east_m: 500, north_m: -300},
  camera: {anchor_mode: 'target_locked', east_m: null, north_m: null,
    azimuth_deg: 35, left_offset_deg: 38, right_offset_deg: 38,
    fov_mode: 'symmetric', horizontal_distance_m: 8120, view_range_m: 11400,
    height_agl_m: 4700, pitch_down_deg: 31, pitch_mode: 'manual'},
  layers: {hillshade: true, contours: false, rivers: true, fov: true, forest: true, bathymetry: false, landforms:true, waves:true, weather:true},
  style: {style_id: HYBRID_STYLE, realism_percent: null},
  representation: {type: 'panorama', companion: null, transect_bearing_deg: 0, vertical_exaggeration: 1, cut_depth_m: 450, illumination_deg:315},
  brief: {subject: '', purpose: '', width_px: null, height_px: null, format: 'png'},
  approval: {status: 'draft', revision: null}
});

const normalize = angle => ((angle % 360) + 360) % 360;
const OBSERVER_SIDES = Object.freeze({
  north:0, northeast:45, east:90, southeast:135, south:180, southwest:225, west:270, northwest:315,
});
function viewpointDirections(gaze) {
  return {observer_bearing_from_aim_deg:normalize(gaze+180), gaze_bearing_deg:normalize(gaze),
    screen_left_bearing_deg:normalize(gaze-90), screen_right_bearing_deg:normalize(gaze+90)};
}
const shortestTurn = (from, to) => normalize(to - from + 180) - 180;
const radians = degrees => degrees * Math.PI / 180;
const bearing = (east, north) => normalize(Math.atan2(east, north) * 180 / Math.PI);
const vector = (azimuth, distance) => ({east_m: Math.sin(radians(azimuth)) * distance,
  north_m: Math.cos(radians(azimuth)) * distance});
const clone = value => JSON.parse(JSON.stringify(value));
function freshScene(projectId) {
  const state = clone(DEFAULT);
  state.project_id = projectId;
  state.request = {...makeRequest(),input_route:'free-scene'};
  state.target = {id:'custom',east_m:0,north_m:0};
  state.camera = {...state.camera, azimuth_deg:0, left_offset_deg:30, right_offset_deg:30,
    horizontal_distance_m:1000, view_range_m:2500, height_agl_m:350, pitch_down_deg:20};
  return state;
}
const viewRange = state => state.camera.view_range_m ??
  (state.terrain?Math.round(state.terrain.span_m*.21):(state.terrain_revision??1)<4?3570:DEFAULT.camera.view_range_m);

function validate(state) {
  if (!state || state.schema_version !== SCENE_VERSION || !['synthetic','data-guided'].includes(state.scene_type)) throw Error('Unsupported scene specification');
  if (state.scene_type==='synthetic' && state.terrain_seed!==73182) throw Error('Unknown synthetic terrain');
  if (state.reference_model!==undefined && (state.reference_model!=='reference-valley'||state.scene_type!=='synthetic'||sameView(state))) throw Error('Invalid illustrative reference model');
  if (state.terrain_revision!==undefined && ![1,2,3,4,ISLAND_REVISION].includes(state.terrain_revision)) throw Error('Unknown terrain revision');
  if(state.camera_choices!==undefined&&(!Array.isArray(state.camera_choices)||state.camera_choices.some(key=>!CAMERA_PREFERENCE_FIELDS.includes(key))))
    throw Error('Invalid camera choices');
  const bound = state.scene_type==='data-guided' ? state.terrain?.span_m/2 : LIMIT;
  if (!Number.isFinite(bound) || bound<=0 || bound>LIMIT) throw Error('Invalid terrain extent');
  const c = state.camera, t = state.target;
  if (!c || !t || !['target_locked', 'camera_locked'].includes(c.anchor_mode) || !['symmetric', 'independent'].includes(c.fov_mode)) throw Error('Invalid camera mode');
  for (const [key, value] of Object.entries({azimuth: c.azimuth_deg, left: c.left_offset_deg, right: c.right_offset_deg,
    distance: c.horizontal_distance_m, range: viewRange(state), height: c.height_agl_m, pitch: c.pitch_down_deg,
    target_east: t.east_m, target_north: t.north_m})) if (!Number.isFinite(value)) throw Error(`Invalid ${key}`);
  if (c.left_offset_deg < 5 || c.left_offset_deg > 75 || c.right_offset_deg < 5 || c.right_offset_deg > 75 ||
      c.azimuth_deg < 0 || c.azimuth_deg >= 360 || !['manual','aim_point'].includes(c.pitch_mode) ||
      viewRange(state) < MIN_VIEW_RANGE || viewRange(state) > MAX_VIEW_RANGE ||
      c.horizontal_distance_m < 10 || c.horizontal_distance_m > 12000 || c.height_agl_m < 0 || c.height_agl_m > 5000 ||
      c.pitch_down_deg < -45 || c.pitch_down_deg > 90) throw Error('Camera value outside supported range');
  if (c.anchor_mode === 'camera_locked' && (!Number.isFinite(c.east_m) || !Number.isFinite(c.north_m))) throw Error('Camera position is required');
  if (c.locked_aim && ![c.locked_aim.east_m,c.locked_aim.north_m].every(n => Number.isFinite(n) && Math.abs(n) <= bound)) throw Error('Invalid locked aim point');
  if (c.fov_mode === 'symmetric' && Math.abs(c.left_offset_deg - c.right_offset_deg) > 1e-8) throw Error('Symmetric FOV sides differ');
  if (Math.abs(t.east_m) > bound || Math.abs(t.north_m) > bound) throw Error('Target outside terrain');
  const {dialogue, layers, style, representation, approval, brief} = state;
  if (!['guided', 'quick', 'expert'].includes(dialogue?.mode) || !SCENE_STAGES.includes(dialogue.stage) || !Number.isSafeInteger(dialogue.revision) || dialogue.revision < 1) throw Error('Invalid dialogue state');
  if (typeof t.id !== 'string' || !['hillshade','contours','rivers','fov'].every(id => typeof layers?.[id] === 'boolean') ||
      !['landforms','waves','weather'].every(id=>layers[id]===undefined||typeof layers[id]==='boolean')) throw Error('Invalid target or layers');
  if (typeof style?.style_id !== 'string' || (style.style_id === 'adjustable-realism'
    ? !Number.isInteger(style.realism_percent) || style.realism_percent < 10 || style.realism_percent > 100 || style.realism_percent % 10 !== 0
    : style.realism_percent !== null)) throw Error('Invalid style or realism level');
  if (!REPRESENTATIONS.includes(representation?.type)) throw Error('Invalid scientific representation');
  if (representation.companion!=null && (representation.companion!=='plan-view' || representation.companion===representation.type)) throw Error('Invalid supporting representation');
  for (const [key,min,max] of [['transect_bearing_deg',0,359],['vertical_exaggeration',1,3],['cut_depth_m',100,1600],['illumination_deg',0,359]]) {
    const value=representation[key];
    if(value!==undefined && (!Number.isFinite(value)||value<min||value>max)) throw Error(`Invalid ${key}`);
  }
  if (!(approval?.status === 'draft' && approval.revision === null) &&
      !(approval?.status === 'approved' && approval.revision === dialogue.revision)) throw Error('Invalid approval revision');
  if (brief && (typeof brief.subject !== 'string' || typeof brief.purpose !== 'string' ||
      ![brief.width_px, brief.height_px].every(n => n === null || (Number.isSafeInteger(n) && n >= 1)) ||
      !['png', 'jpeg', 'webp'].includes(brief.format))) throw Error('Invalid illustration brief');
  return validateRequest(state);
}

function derive(state) {
  validate(state);
  const c = state.camera, v = vector(c.azimuth_deg, c.horizontal_distance_m);
  const anchor = c.locked_aim ?? state.target;
  const position = c.anchor_mode === 'target_locked'
    ? {east_m: anchor.east_m - v.east_m, north_m: anchor.north_m - v.north_m}
    : {east_m: c.east_m, north_m: c.north_m};
  const aim = c.anchor_mode === 'target_locked'
    ? {east_m: anchor.east_m, north_m: anchor.north_m}
    : {east_m: position.east_m + v.east_m, north_m: position.north_m + v.north_m};
  return {position, aim, left_azimuth_deg: normalize(c.azimuth_deg - c.left_offset_deg),
    right_azimuth_deg: normalize(c.azimuth_deg + c.right_offset_deg),
    horizontal_fov_deg: c.left_offset_deg + c.right_offset_deg, view_range_m: viewRange(state)};
}

function cameraGeometry(state, elevation, aimHeight=elevation) {
  const pose=derive(state);
  const sample=point=>elevation(point.east_m,point.north_m);
  const ground=sample(pose.position);
  const aimElevation=aimHeight(pose.aim.east_m,pose.aim.north_m);
  const cameraElevation=Number.isFinite(ground) ? ground+state.camera.height_agl_m : null;
  const targetDistance=Math.hypot(state.target.east_m-pose.position.east_m,state.target.north_m-pose.position.north_m);
  const aimPitch=Number.isFinite(aimElevation) && cameraElevation !== null
    ? Math.atan2(cameraElevation-aimElevation,state.camera.horizontal_distance_m)*180/Math.PI : null;
  return {...pose, ground_elevation_m:ground, camera_elevation_m:cameraElevation, aim_elevation_m:aimElevation,
    horizontal_distance_to_feature_m:targetDistance, computed_pitch_to_aim_deg:aimPitch,
    effective_pitch_down_deg:state.camera.pitch_mode==='aim_point' ? aimPitch : state.camera.pitch_down_deg};
}

function setAnchorMode(state, mode) {
  if (!['target_locked', 'camera_locked'].includes(mode)) throw Error('Invalid anchor mode');
  if (mode === state.camera.anchor_mode) return;
  const {position, aim} = derive(state);
  const bound=state.terrain?state.terrain.span_m/2:LIMIT;
  if (mode === 'target_locked' && (Math.abs(aim.east_m) > bound || Math.abs(aim.north_m) > bound)) throw Error('Aim point outside terrain');
  state.camera.anchor_mode = mode;
  state.camera.east_m = position.east_m;
  state.camera.north_m = position.north_m;
  state.camera.locked_aim = mode === 'target_locked' ? aim : null;
}

function setObserverSide(state, side) {
  if (!Object.hasOwn(OBSERVER_SIDES,side)) throw Error('Choose a compass side for the observer');
  setAnchorMode(state,'target_locked');
  state.camera.azimuth_deg=normalize(OBSERVER_SIDES[side]+180);
}

function setFovMode(state, mode) {
  if (!['symmetric', 'independent'].includes(mode)) throw Error('Invalid FOV mode');
  if (mode === 'symmetric') {
    const half = (state.camera.left_offset_deg + state.camera.right_offset_deg) / 2;
    state.camera.left_offset_deg = state.camera.right_offset_deg = half;
  }
  state.camera.fov_mode = mode;
}

function setCameraPoint(state, kind, east, north) {
  const c=state.camera;
  const pose=derive(state);
  const position=kind==='observer' ? {east_m:east,north_m:north} : pose.position;
  const aim=kind==='aim' ? {east_m:east,north_m:north} : pose.aim;
  const dx=aim.east_m-position.east_m,dy=aim.north_m-position.north_m;
  const distance=Math.hypot(dx,dy);
  if(distance<10||distance>12000) throw Error('Observer and aim distance outside supported range');
  c.east_m=position.east_m;c.north_m=position.north_m;
  c.horizontal_distance_m=distance;c.azimuth_deg=bearing(dx,dy);
  c.anchor_mode=kind==='observer'?'target_locked':'camera_locked';
  c.locked_aim=kind==='observer'?aim:null;
  if(kind==='aim')state.target={id:'custom',east_m:east,north_m:north};
}

function setAngle(state, handle, angle) {
  const c = state.camera;
  if (handle === 'A') c.azimuth_deg = normalize(angle);
  else if (handle === 'L' || handle === 'R') {
    const raw = handle === 'L' ? normalize(c.azimuth_deg - angle) : normalize(angle - c.azimuth_deg);
    const offset = Math.max(5, Math.min(75, raw > 180 ? 5 : raw));
    if (handle === 'L' || c.fov_mode === 'symmetric') c.left_offset_deg = offset;
    if (handle === 'R' || c.fov_mode === 'symmetric') c.right_offset_deg = offset;
  } else throw Error('Invalid handle');
  validate(state);
}

function mutate(state, fn) {
  const next = clone(state); fn(next);
  next.dialogue.revision = (state.dialogue?.revision || 0) + 1;
  next.dialogue.parent_revision=state.dialogue.revision;
  if(state.dialogue.delta&&next.dialogue.delta!==undefined) {
    next.dialogue.history=[...(state.dialogue.history??[]),{revision:state.dialogue.revision,...state.dialogue.delta}];
    if(JSON.stringify(state.dialogue.delta)===JSON.stringify(next.dialogue.delta)) delete next.dialogue.delta;
  }
  next.approval = {status: 'draft', revision: null};
  return validate(next);
}

function reopenDrawing(state, useLegacy=false) {
  const rendition=state.request?.art??(useLegacy?state.request?.legacy_art:null);
  if (!rendition) throw Error('No accepted drawing to reopen. Legacy drawings require an explicit selection.');
  if (isProtected(state)) throw Error('The protected sheet retains its existing view');
  if (!['panorama','annotated-panorama','scientific-2d'].includes(state.representation.type) && state.request.operation!=='style-only')
    throw Error('The saved representation must support viewpoint changes');
  const output=state.request.assets.find(asset=>asset.id===rendition.asset_id);
  return mutate(state,next=>{
    next.request.operation='camera-only';
    next.request.edit_scopes=['camera'];
    next.request.candidate=null;
    next.request.target_asset_id=output.id;
    next.request.original_asset_id??=output.id;
    next.brief.width_px=output.width_px;
    next.brief.height_px=output.height_px;
  });
}

function readScene(source, catalog) {
  const state = clone(source);
  if (!state) throw Error('Missing scene');
  const legacyVersion=state.schema_version==='1.0.0';
  if(legacyVersion) state.schema_version=SCENE_VERSION;
  // Earlier exports included staleable derived fields and separate camera/layer steps.
  delete state.derived_camera;
  delete state.studio_base_revision;
  delete state.render_intent;
  delete state.usage;
  if (['camera','layers'].includes(state.dialogue?.stage)) state.dialogue.stage = 'scene';
  state.brief ??= clone(DEFAULT.brief);
  state.terrain_revision ??= 1;
  state.representation={...DEFAULT.representation,...state.representation};
  const modeAliases={'normal-scene':'panorama','standard-illustration':'panorama','sequential-illustration':'process-sequence','cutaway-illustration':'cutaway',
    'cross-section':'cutaway','exploded-view':'block-diagram'};
  state.representation.type=modeAliases[state.representation.type]??state.representation.type;
  if(state.representation.companion==='cross-section')state.representation.companion=null;
  state.layers={...DEFAULT.layers,...state.layers};
  if (state.camera) state.camera.view_range_m ??= viewRange(state);
  migrateRequest(state,legacyVersion);
  validate(state);
  if(state.scene_type==='data-guided') validateTerrain(state.terrain);
  else delete state.terrain;
  if (!catalog.profiles.some(profile => profile.id === state.style.style_id)) throw Error('Unknown style');
  return state;
}

function validateTerrain(terrain){
  if(terrain?.schema!=='sgi-dem-grid-1' || !Number.isInteger(terrain.size) || terrain.size<3 || terrain.size>129 ||
      !Number.isFinite(terrain.span_m) || terrain.span_m<100 || terrain.span_m>17000 ||
      !Array.isArray(terrain.origin_m) || terrain.origin_m.length!==2 || !terrain.origin_m.every(Number.isFinite) ||
      typeof terrain.crs!=='string' || !terrain.crs || typeof terrain.source!=='string' ||
      !Array.isArray(terrain.elevations_m) || terrain.elevations_m.length!==terrain.size**2 ||
      terrain.elevations_m.some(value=>value!==null && !Number.isFinite(value)) ||
      !terrain.elevations_m.some(Number.isFinite)) throw Error('Invalid metric DEM grid');
  return terrain;
}

// A deliberately compressed fictional landscape in local metres. Sea level is z=0.
const mound=(e,n,x,y,a,b,h)=>h*Math.exp(-1.6*(((e-x)/a)**2+((n-y)/b)**2));
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const cap=(v,max=1)=>Math.max(0,Math.min(max,v));
const peaks=[
  [-2670,3090,1720,1900,2240],[-1300,3760,980,1120,1540],[-3520,2090,1220,1310,1250],
  [-1150,1430,1230,1350,1080],[-3500,-100,1250,1550,790],[1200,680,1500,1700,620],
];
const limestone=[[3040,-880,430,460,450],[3650,-1640,470,610,535],[2790,-1970,430,430,395],
  [4210,-590,480,490,340],[3350,-2510,530,470,285],[4000,-2070,320,390,335]];
const worldRiver=n=>320+270*Math.sin(n/880)+175*Math.sin(n/415);
const alpineBrook=n=>-2470+(3070-n)*.84+120*Math.sin(n/250);
const forestBrook=n=>-2730+(-205-n)*1.95+140*Math.sin(n/290);
const eastBrook=n=>1930+(n-120)*1.05+135*Math.sin(n/390);
const riverPaths=[
  {from:3600,to:-5420,e:worldRiver},
  {from:3070,to:550,e:alpineBrook},
  {from:1540,to:120,e:n=>worldRiver(120)+(eastBrook(n)-eastBrook(120))*1.45},
  {from:-205,to:-1410,e:n=>worldRiver(-1410)+(forestBrook(n)-forestBrook(-1410))},
  {from:-3570,to:-5460,e:n=>worldRiver(n)+(Math.min(1850,-3570-n))*.63},
  {from:-3870,to:-5420,e:n=>worldRiver(n)-(Math.min(1500,-3870-n))*.54},
];

function worldCoast(angle){
  return 5230+490*Math.sin(3*angle+.43)+295*Math.cos(5*angle-.68)+150*Math.sin(8*angle+.32)+72*Math.sin(17*angle);
}
const coastOffset=(e,n)=>worldCoast(Math.atan2(n,e))-Math.hypot(e,n);
const iceAxis=n=>-2660+(3150-n)*.56+115*Math.sin(n/290);
const volcanoRadius=(e,n)=>Math.hypot(e-2470,(n-2500)*1.06);
const karstBasin=(e,n)=>mound(e,n,3300,-1390,355,305,1);
const plateauDistance=(e,n)=>Math.hypot((e-1760)/890,(n+2010)/740);
const marshDistance=(e,n)=>Math.hypot((e-1840)/860,(n+3960)/620);
function islandTerrain(e,n,coastal=false){
  const inland=coastOffset(e,n);
  if(inland<0){
    const offshore=-inland;
    const shelfWidth=1170+350*Math.cos(Math.atan2(n,e)*2+.7);
    const slope=.59*cap(offshore-shelfWidth,1630);
    const basin=.19*Math.max(0,offshore-shelfWidth-1630);
    const canyon=mound(e,n,630+510*Math.sin((n+6380)/790),-6900,425,1880,790)*smooth(190,1450,offshore);
    const fan=mound(e,n,1180,-8020,1250,530,188);
    const seamount=mound(e,n,-2950,-7010,900,730,585);
    const ridge=mound(e,n,4430,-5860,1660,620,535);
    const stacks=mound(e,n,-5130,940,140,170,156)+mound(e,n,-5140,1330,165,155,139)+mound(e,n,-5320,1080,135,110,123);
    const bottom=.051*offshore+slope+basin+canyon;
    const reef=mound(e,n,4660,-3820,1050,620,1)*smooth(90,310,offshore);
    const reefRim=reef*(.32+.53*(.5+.5*Math.cos(e/190+n/260)));
    return -bottom*(1-reefRim)+Math.min(bottom*.91,fan+seamount+ridge)+stacks;
  }
  const foothill=26+154*smooth(0,2880,inland);
  const ranges=peaks.reduce((sum,[x,y,a,b,h])=>sum+mound(e,n,x,y,a,b,h),0);
  const r=volcanoRadius(e,n);
  const cone=1880*Math.exp(-((r/1450)**1.6))*(1+.064*Math.sin(Math.atan2(n-2500,e-2470)*9));
  const crater=820*Math.exp(-((r/257)**4));
  const rim=185*Math.exp(-(((r-305)/112)**2));
  const karst=limestone.reduce((sum,[x,y,a,b,h])=>sum+mound(e,n,x,y,a,b,h),0)-86*karstBasin(e,n);
  const desert=mound(e,n,-2370,-3410,1730,1090,1);
  const dunes=desert*88*(.52+.48*Math.sin((e+n*.52)/158+.6*Math.sin(n/435)))**2;
  const folds=(31*Math.sin(e/176+n/391)+35*Math.cos(n/235-e/370)+13*Math.sin(n/82-e/132)+
    19*Math.cos(e/228+n/114))*smooth(350,1520,ranges+cone);
  // The shore ramp varies with exposure.
  const shoreRamp=e<-2550&&n>160?smooth(0,360,inland)*.42+smooth(0,1640,inland)*.58:smooth(0,930,inland);
  let h=Math.max(.3,(foothill+ranges+cone-crater+rim+karst+dunes+folds)*shoreRamp);
  if(coastal){
    h+=(525-h)*.92*(1-smooth(.60,1.12,plateauDistance(e,n)));
    h+=(15-h)*.83*(1-smooth(.52,1.10,marshDistance(e,n)));
  }
  for(const route of riverPaths){
    if(n<route.to||n>route.from)continue;
    const main=route===riverPaths[0],delta=route.from<-3000;
    const width=main?410:delta?128:185;
    const bed=main?3+Math.max(0,n+5250)*.032:delta?2+Math.max(0,n+5260)*.010:25+Math.max(0,n+1700)*.066;
    const cut=Math.exp(-(((e-route.e(n))/width)**2))*smooth(route.from+125,route.from-650,n);
    h-=Math.max(0,h-bed)*cut;
  }
  const lake=Math.hypot((e+1755)/270,(n-1330)/190);
  if(lake<1.45)h=1240+(h-1240)*smooth(.7,1.45,lake);
  return Math.max(.3,h);
}

function worldCover(e,n,h){
  if(h<34||h>1510)return 0;
  const humid=mound(e,n,-2330,-680,1840,1720,1)+mound(e,n,1610,-820,1160,2130,.9)+mound(e,n,-130,2050,720,890,.75);
  const margin=smooth(28,115,h)*(1-smooth(1070,1510,h));
  return cap(humid*margin);
}

function worldMaterial(e,n,h,coastal=false){
  if(h<0){
    if(h>-84&&e>3150&&n<-2880)return 'reef';
    return h>-115?'shallows':null;
  }
  const inland=coastOffset(e,n);
  const r=volcanoRadius(e,n);
  if(inland<140&&n<-3000&&e<-870)return 'beach';
  if(h>1550&&e<400&&n>1920)return h>1900?'snow':'ice';
  if(e<0&&n>1100&&n<3550&&h>475&&Math.abs(e-iceAxis(n))<255+160*smooth(1190,2700,n))return 'ice';
  if(r<375&&h>790)return 'crater';
  if(r<1420&&h>310)return 'basalt';
  if(coastal&&plateauDistance(e,n)<.85)return 'plateau';
  if(coastal&&marshDistance(e,n)<.84)return 'marsh';
  if(n<-2240&&e<-1100&&e>-4250&&n>-4830)return 'dune';
  if(e>2440&&e<4660&&n>-2860&&n<-490)return 'limestone';
  if(n<-3400&&Math.abs(e-worldRiver(n))<1320)return 'delta';
  if(inland<335||inland<0){
    if(e<-2880&&n>110)return 'cliff';
    if(e>1200&&n>1900)return 'black-sand';
    return 'beach';
  }
  return null;
}

function worldChannels(coastal=false){
  return riverPaths.map(route=>Array.from({length:111},(_,i)=>{
    const north=route.from+(route.to-route.from)*i/110,east=route.e(north);
    return {east,north,height:islandTerrain(east,north,coastal)};
  }).filter(point=>point.height>=0));
}

const site=(id,en,ar,east_m,north_m,group,options={})=>({id,en,ar,east_m,north_m,group,...options});
const WORLD_GROUPS={
  interior:['الجبال والأودية والغابات','Mountains, valleys and forests'],
  volcano:['البركان والكارست','Volcanic and karst landscapes'],
  coast:['السهول والسواحل','Plains and coasts'],
  marine:['قاع البحر','Seafloor'],
  weather:['الطقس والبحر السطحي','Weather and surface ocean']
};
const WORLD_TARGETS=[
  site('river-valley','River valley','الوادي النهري',500,-300,'interior'),
  site('mountain-peak','Glaciated summit','قمة جبلية جليدية',-2630,3060,'interior',{focus:4100}),
  site('glacier','Glacier tongue and crevasses','لسان جليدي وشقوق',-2180,2260,'interior',{focus:2950}),
  site('alpine-lake','Glacial lake and moraine','بحيرة جليدية وحطام جليدي',-1780,1340,'interior',{focus:2250}),
  site('forest','Broadleaf forest and ravine','غابة عريضة الأوراق ووادٍ ضيق',-2440,-580,'interior',{focus:2590}),
  site('conifers','Highland conifer forest','غابة مخروطيات جبلية',-840,2180,'interior',{focus:3400}),
  site('volcano','Volcanic crater','فوهة البركان',2470,2500,'volcano',{focus:4400}),
  site('hot-springs','Hot springs and terraces','ينابيع حارة ومصاطب',3300,1210,'volcano',{focus:2130}),
  site('karst','Limestone towers and sinkhole','أبراج كارستية وحفرة إذابة',3300,-1390,'volcano',{focus:2880}),
  site('coastal-plain','Coastal plain and floodplain','سهل ساحلي وسهل فيضي',1390,-3120,'coast',{focus:3450}),
  site('wetland','Coastal wetland and palm groves','أرض رطبة ساحلية ونخيل',1660,-3900,'coast',{focus:2230}),
  site('dunes','Coastal dune field','حقل كثبان ساحلية',-2500,-3530,'coast',{focus:3010}),
  site('river-mouth','Delta and distributaries','دلتا وفروع المصب',480,-4770,'coast',{focus:3860}),
  site('rocky-coast','Sea cliffs and stacks','جروف ساحلية وأعمدة صخرية',-4820,1080,'coast',{focus:2480}),
  site('sandy-beach','Sandy beach and surf','شاطئ رملي وخط الأمواج',-1990,-4790,'coast',{focus:2450}),
  site('black-beach','Black volcanic beach','شاطئ بركاني أسود',4400,2760,'coast',{focus:3350}),
  site('shelf','Continental shelf','الرف القاري',2210,-5680,'marine',{marine:true,focus:5200}),
  site('submarine-canyon','Submarine canyon','وادٍ غاطس في قاع البحر',770,-7110,'marine',{marine:true,focus:4700}),
  site('shelf-break','Shelf break and continental slope','حافة الرف والمنحدر القاري',-1730,-6540,'marine',{marine:true,focus:4800}),
  site('seamount','Seamount','جبل بحري',-2950,-7010,'marine',{marine:true,focus:4100}),
  site('submerged-ridge','Submerged ridge','حيد غاطس',4430,-5860,'marine',{marine:true,focus:4600}),
  site('submarine-fan','Submarine depositional fan','مروحة ترسيب بحرية',1180,-8020,'marine',{marine:true,focus:4100}),
  site('reef','Shallow reef and lagoon','شعاب ضحلة وبحيرة شاطئية',4830,-3370,'weather',{height:0,focus:3760}),
  site('cyclone','Offshore cyclone','إعصار بحري دوّار',-6590,2460,'weather',{height:1120,focus:5350}),
  site('dust-devil','Dust devil above the dunes','زوبعة غبار فوق الكثبان',-2750,-3040,'weather',{lift:280,focus:2900}),
  site('ocean-surf','Open-water swell','أمواج البحر المفتوح',2190,-6350,'weather',{height:0,focus:3600})
];

function worldAimHeight(scene,e,n,sample){
  const landmark=WORLD_TARGETS.find(site=>site.id===scene.target.id&&Math.hypot(site.east_m-e,site.north_m-n)<.1);
  return landmark?.height??(worldCameraGround(scene,e,n,sample)+(landmark?.lift??0));
}

function worldCameraGround(scene,e,n,sample){
  const ground=sample(e,n);
  return scene.layers.bathymetry?ground:Math.max(0,ground);
}



const ridge = (x, y, cx, cy, sx, sy, height) => height * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2) * 1.7);
const riverEast = north => 420 + 300 * Math.sin(north / 780) + 120 * Math.sin(north / 260);
function legacyHeight(east, north) {
  const angle = Math.atan2(north, east);
  const radius = Math.hypot(east, north);
  const shore = 4700 + 450 * Math.sin(3 * angle + .5) + 280 * Math.cos(5 * angle - .8) + 180 * Math.sin(9 * angle);
  if (radius >= shore) return -30 - Math.min(170, (radius - shore) * .035);
  const taper = Math.min(1, (shore - radius) / 850);
  let h = 30 + 300 * Math.max(0, 1 - radius / shore);
  h += ridge(east, north, -1600, 1700, 1700, 2100, 1050);
  h += ridge(east, north, 900, 2400, 1300, 1600, 920);
  h += ridge(east, north, -2100, -900, 1700, 1200, 530);
  h += 90 * Math.sin(east / 460 + north / 710) * Math.sin(north / 500);
  const valley = Math.exp(-(((east - riverEast(north)) / 390) ** 2));
  h -= valley * Math.min(360, h * .74);
  return Math.max(2, h * taper);
}

const coastRadius=angle=>4850+600*Math.sin(3*angle+.7)+330*Math.cos(5*angle-.8)+190*Math.sin(9*angle);
const tributaries=[{from:2730,to:1060,east:north=>riverEast(north)-(north-1060)*1.05},
  {from:1930,to:360,east:north=>riverEast(north)+(north-360)*1.20}];
function heightAt(east,north,revision=ISLAND_REVISION){
  if(revision>=4)return islandTerrain(east,north,revision>=5);
  if(revision===1) return legacyHeight(east,north);
  const distance=Math.hypot(east,north),shore=coastRadius(Math.atan2(north,east)),inland=shore-distance;
  if(inland<0){
    const offshore=-inland;
    const canyonCenter=680+350*Math.sin((north+6160)/720);
    const canyon=ridge(east,north,revision===2?680:canyonCenter,-6160,revision===2?520:410,1850,revision===2?310:545)*Math.min(1,offshore/750);
    if(revision===2)return -(offshore*.07+Math.max(0,offshore-850)*.17+canyon);
    const shelf=.045*offshore,breakSlope=.34*Math.max(0,Math.min(1450,offshore-930));
    const deepBasin=.15*Math.max(0,offshore-2380);
    const seamount=ridge(east,north,-2200,-6500,1050,910,440)*Math.min(1,offshore/1100);
    const submergedRidge=ridge(east,north,3980,-5550,1580,660,300)*Math.min(1,offshore/1300);
    const sedimentFan=ridge(east,north,1140,-7590,1150,650,95)*Math.min(1,offshore/1900);
    const bottom=shelf+breakSlope+deepBasin+canyon;
    return -Math.max(.5,bottom-Math.min(bottom*.78,seamount+submergedRidge+sedimentFan));
  }
  const foothills=65+150*Math.min(1,inland/3000);
  const mountains=ridge(east,north,-1600,1900,1900,1950,1100)+ridge(east,north,1250,2500,1450,1620,900)+ridge(east,north,-2650,-800,1400,1150,430);
  const texture=29*Math.sin(east/430+north/340)*Math.cos(north/565);
  const land=Math.max(2,(foothills+mountains+texture)*Math.min(1,inland/950));
  const channel=Math.exp(-(((east-riverEast(north))/530)**2));
  const valleyFloor=2+Math.max(0,north+4450)*.032;
  let surface=land*(1-channel)+Math.min(land,valleyFloor)*channel;
  for(const route of tributaries){
    if(north<route.to||north>route.from)continue;
    const lateral=Math.exp(-(((east-route.east(north))/220)**2));
    const strength=Math.min(1,(route.from-north)/580)*lateral;
    const floor=valleyFloor+(north-route.to)*.15;
    surface-=Math.max(0,surface-floor)*strength;
  }
  return surface;
}

function forestCover(east,north,elevation){
  if(elevation<45 || elevation>800) return 0;
  return Math.min(1,ridge(east,north,-2050,-850,1560,1850,.95)+ridge(east,north,2180,-1200,1190,1870,.8)+ridge(east,north,680,2730,1350,1000,.48));
}

function islandWaterways(revision=ISLAND_REVISION){
  if(revision>=4)return worldChannels(revision>=5);
  const channel=(start,end,eastAt)=>Array.from({length:94},(_,index)=>{
    const north=start+(end-start)*index/93,east=eastAt(north);
    return {east,north,height:heightAt(east,north,revision)};
  }).filter(point=>point.height>=0);
  const main=channel(4300,-5300,riverEast);
  if(revision===1) return [main];
  return [main,...tributaries.map(route=>channel(route.from,route.to,route.east))];
}

const LEGACY_TARGETS = [
  {id:'river-valley', en:'River valley', ar:'الوادي النهري', east_m:500, north_m:-300},
  {id:'mountain-peak', en:'Mountain peak', ar:'القمة الجبلية', east_m:-1500, north_m:1700},
  {id:'coastal-plain', en:'Coastal plain', ar:'السهل الساحلي', east_m:2000, north_m:-2600},
  {id:'rocky-coast', en:'Rocky coast', ar:'الساحل الصخري', east_m:-3300, north_m:2500},
  {id:'river-mouth', en:'River mouth', ar:'مصب النهر', east_m:riverEast(-4640), north_m:-4640},
  {id:'forest', en:'Forest on the valley slopes', ar:'غابة على منحدرات الوادي', east_m:-1970, north_m:-1020},
  {id:'shelf', en:'Continental shelf', ar:'الرف القاري تحت البحر', east_m:2900, north_m:-5600},
  {id:'submarine-canyon', en:'Submarine canyon', ar:'وادٍ غاطس في قاع البحر', east_m:680, north_m:-6300, marine:true},
  {id:'shelf-break', en:'Shelf break and slope', ar:'حافة الرف والمنحدر القاري', east_m:2270, north_m:-6540, marine:true},
  {id:'seamount', en:'Seamount', ar:'جبل بحري', east_m:-2200, north_m:-6500, marine:true},
  {id:'submerged-ridge', en:'Submerged ridge', ar:'حيد غاطس', east_m:3980, north_m:-5550, marine:true},
  {id:'submarine-fan', en:'Submarine depositional fan', ar:'مروحة ترسيب بحرية', east_m:1140, north_m:-7590, marine:true}
];
const targetsFor=revision=>revision>=4?WORLD_TARGETS:LEGACY_TARGETS.slice(0,revision===1?5:revision===2?8:LEGACY_TARGETS.length);
function makeGrid(steps = 48,revision=ISLAND_REVISION) {
  return sampleGrid(steps,LIMIT,(east,north)=>heightAt(east,north,revision));
}

function sampleGrid(steps,limit,sample){
  const vertices = [];
  for (let y=0;y<=steps;y++) for (let x=0;x<=steps;x++) {
    const east = -limit + x * 2 * limit / steps, north = limit - y * 2 * limit / steps;
    vertices.push({east,north,height:sample(east,north)});
  }
  return {steps,vertices};
}

function terrainContours(surface,levels){
  const {steps,vertices}=surface;
  return levels.map(level=>{
    const segments=[];
    for(let row=0;row<steps;row++)for(let col=0;col<steps;col++){
      const i=row*(steps+1)+col,cell=[vertices[i],vertices[i+1],vertices[i+steps+2],vertices[i+steps+1]];
      if(cell.some(point=>point.height===null))continue;
      const intersections=[];
      for(let k=0;k<4;k++){
        const a=cell[k],b=cell[(k+1)%4];
        if((a.height>=level)===(b.height>=level))continue;
        const f=(level-a.height)/(b.height-a.height);
        intersections.push({east:a.east+f*(b.east-a.east),north:a.north+f*(b.north-a.north),height:level});
      }
      if(intersections.length===2)segments.push(intersections);
      if(intersections.length===4){
        const centerHigh=cell.reduce((sum,p)=>sum+p.height,0)/4>=level;
        const firstHigh=cell[0].height>=level;
        const pairs=centerHigh===firstHigh?[[0,1],[2,3]]:[[0,3],[1,2]];
        for(const [a,b] of pairs) segments.push([intersections[a],intersections[b]]);
      }
    }
    return {level,segments};
  });
}

function metricGrid(terrain){
  const steps=terrain.size-1;
  const vertices=terrain.elevations_m.map((height,index)=>({
    east:(index%terrain.size/steps-.5)*terrain.span_m,
    north:(.5-Math.floor(index/terrain.size)/steps)*terrain.span_m,
    height
  }));
  return {steps,vertices};
}

function metricHeight(terrain,east,north){
  const x=(east/terrain.span_m+.5)*(terrain.size-1);
  const y=(.5-north/terrain.span_m)*(terrain.size-1);
  if(x<0 || y<0 || x>terrain.size-1 || y>terrain.size-1) return null;
  const i=Math.min(terrain.size-2,Math.floor(x)),j=Math.min(terrain.size-2,Math.floor(y));
  const index=j*terrain.size+i;
  const values=[index,index+1,index+terrain.size,index+terrain.size+1].map(k=>terrain.elevations_m[k]);
  const u=x-i,v=y-j;
  const weights=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v];
  if(values.some((value,k)=>value===null && weights[k]>1e-10)) return null;
  return values.reduce((sum,value,k)=>sum+(value??0)*weights[k],0);
}

function mixColor(first, second, fraction, shade=0){
  const a=parseInt(first.slice(1),16),b=parseInt(second.slice(1),16);
  const value=shift=>Math.round(Math.min(255,Math.max(0,(((a>>shift)&255)*(1-fraction)+((b>>shift)&255)*fraction)*(1+shade))));
  return '#'+[16,8,0].map(shift=>value(shift).toString(16).padStart(2,'0')).join('');
}



const within=(value,min,max)=>Math.min(max,Math.max(min,value));
const noise=i=>{const q=Math.sin((i+.5)*127.1)*43758.5453;return q-Math.floor(q);};
const TAU=2*Math.PI;
const pigments={
  snow:['#f7f3e6',.83], ice:['#9acddd',.81], crater:['#554248',.75], basalt:['#6c514b',.75],
  dune:['#d6a76a',.79], limestone:['#c2baa2',.70], delta:['#9ea36b',.75], cliff:['#8d7966',.8],
  plateau:['#a68058',.67], marsh:['#6f946a',.75],
  beach:['#e7c38a',.83],'black-sand':['#4c5458',.90], shallows:['#6dc8be',.65], reef:['#70e0c5',.83],
  foam:['#e7f6f1',.90], wave:['#7fbdc6',.64], 'blue-ice':['#337d9f',.78], loam:['#92674f',.88],
  sandline:['#9c633c',.70], lava:['#ef6945',.87], vein:['#6c6150',.62], chalk:['#e7dbbb',.85],
  pool:['#279a96',.89], poolrim:['#eaddae',.84], shadow:['#263b40',.87], mist:['#e9f0eb',.88],
  storm:['#9cacb4',.81], dust:['#c6a87d',.86], smoke:['#958487',.80]
};
function islandTint(base,key,palette,shade=0){
  const [pigment,strength]=pigments[key];
  if(['ink','pencil'].includes(palette.technique)){
    const wash=mixColor(pigment,base,.52);
    return mixColor(base,wash,strength,shade);
  }
  const flat=palette.banded||palette.technique==='facets';
  return mixColor(base,pigment,flat?Math.min(1,strength+.13):strength,shade);
}

function makeIslandDetails(coastal=false){
  const paths=[], objects=[];
  const at=(east,north,lift=0)=>({east,north,height:islandTerrain(east,north,coastal)+lift});
  const sample=(count,make)=>Array.from({length:count},(_,i)=>make(i/(count-1),i));
  const line=(layer,color,width,points)=>paths.push({layer,color,width,points});
  const ellipse=(east,north,a,b,lift=3)=>sample(35,t=>at(east+a*Math.cos(t*TAU),north+b*Math.sin(t*TAU),lift));
  const shape=(kind,east,north,size,options={})=>objects.push({kind,...at(east,north,options.lift??0),size,...options});
  const sea=(east,north,height=1.5)=>({east,north,height});

  // Plant populations are seeded and anchored to the terrain. Species follow elevational zones.
  for(let i=0;i<5100;i++){
    const east=-5030+noise(i*4)*9690,north=-4320+noise(i*4+1)*8530;
    const h=islandTerrain(east,north,coastal), density=worldCover(east,north,h);
    if(density<.31||noise(i*4+2)>density*.7)continue;
    shape(h>630||north>1450?'pine':'broadleaf',east,north,13+noise(i*4+3)*24,{layer:'forest',phase:noise(i*7)});
  }
  for(let i=0;i<240;i++){
    const east=920+noise(i*3+4390)*1550,north=-3370-noise(i*3+4391)*1170;
    const height=islandTerrain(east,north,coastal);
    if(height<9||height>115)continue;
    shape(noise(i+5100)>.62?'palm':'reed',east,north,10+noise(i*3+4392)*16,{layer:'forest',phase:noise(i+3011)});
  }
  // Ice flow, moraines, and two water bodies.
  for(let i=0;i<15;i++){
    const n=1470+i*118,e=-2660+(3150-n)*.56+115*Math.sin(n/290),len=164+i*10;
    line('landforms',i%4===0?'snow':'blue-ice',i%4===0?17:9,sample(11,(t,j)=>at(e+(t-.5)*len,n-40*Math.sin(t*Math.PI)+(noise(i*31+j)-.5)*34,7)));
  }
  for(let i=0;i<4;i++)line('landforms','loam',13,sample(22,t=>at(-1760-220*Math.cos(t*Math.PI)+i*27,1210+275*Math.sin(t*Math.PI)-i*32)));
  objects.push({kind:'lake',...at(-1755,1330,12),size:245,ratio:.63,layer:'landforms',phase:.22});
  objects.push({kind:'lake',...at(3300,-1390,12),size:197,ratio:.74,layer:'landforms',phase:.61});
  shape('cave',3605,-1340,98,{layer:'landforms'});
  for(let i=0;i<15;i++){
    const e=2850+noise(i*3+717)*1160,n=-2390+noise(i*3+718)*1690;
    line('landforms','chalk',8,sample(11,t=>at(e+t*180,n+t*51+24*Math.sin(t*7),3)));
  }
  // Dune slip faces and secondary ridges.
  for(let i=0;i<10;i++){
    const e=-3530+i*260,n=-3430+(noise(i+600)-.5)*720;
    for(let j=0;j<2;j++)line('landforms',j?'sandline':'chalk',j?10:14,sample(20,t=>at(e+(t-.5)*290+t*t*180,n+(t-.5)*670-(t-.5)**2*470+j*52,4)));
  }
  for(let i=0;i<4;i++){
    line('landforms',i===0?'chalk':'loam',i===0?14:9,sample(28,t=>at(-4170-i*130+450*Math.sin(t*3.1),290+t*1740,6)));
  }
  for(let i=0;i<5;i++){
    const east=3215+i*48,north=1260-i*52;
    line('landforms','poolrim',15,ellipse(east,north,98-i*6,66-i*5,7));
    objects.push({kind:'spring',...at(east,north,8),size:82-i*5,ratio:.64,layer:'landforms',phase:i/5});
  }
  line('landforms','loam',49,sample(38,t=>at(2470+t*195,2180-t*1100,11)));
  line('landforms','lava',15,sample(38,t=>at(2470+t*195+42*Math.sin(t*7),2180-t*1100,14)));
  line('landforms','chalk',12,sample(61,t=>at(2470+321*Math.cos(t*TAU),2500+301*Math.sin(t*TAU),13)));
  for(let i=0;i<8;i++){
    const e=-110+i*134,n=-4370-(i%3)*185;
    line('landforms','pool',i%2?7:10,sample(17,t=>at(e+t*121,n+t*260+70*Math.sin(t*3.5),3)));
  }
  for(let i=0;i<4;i++){
    const e=1330+i*224,n=-3680-i*122;
    objects.push({kind:'lake',...at(e,n,10),size:142-i*10,ratio:.45,layer:'landforms',phase:i/4});
  }
  // Wave crests follow the coast before spreading into longer offshore swells.
  for(let i=0;i<37;i++)for(let row=0;row<3;row++){
    const start=i*TAU/37+noise(i+230)*.028;
    line('waves',row?'wave':'foam',row?13:20,sample(14,t=>{
      const a=start+t*(.068+noise(i+44)*.075);
      const r=worldCoast(a)+97+row*156+31*Math.sin(a*20);
      return sea(r*Math.cos(a),r*Math.sin(a));
    }));
  }
  for(let i=0;i<115;i++){
    const east=(noise(i*4+882)-.5)*16600,north=(noise(i*4+885)-.5)*16600;
    if(coastOffset(east,north)>-630)continue;
    const len=140+290*noise(i*4+884);
    line('waves',i%11===0?'foam':'wave',i%11===0?12:8,sample(7,t=>sea(east+t*len,north+len*.38*(t-.5)**2+t*49)));
  }
  // Volumes and spiral bands share fixed world coordinates, so the camera can orbit them.
  for(let i=0;i<18;i++){
    const e=-5920+noise(i*11+630)*11530,n=-1710+noise(i*11+632)*7750;
    const h=Math.max(islandTerrain(e,n,coastal)+260,1280)+110+noise(i*11+639)*720;
    if(Math.hypot(e-2470,n-2500)<1220)continue;
    objects.push({kind:'cloud',east:e,north:n,height:h+110,size:195+noise(i*11+635)*330,layer:'weather',phase:noise(i*11+633)});
  }
  for(let arm=0;arm<3;arm++){
    line('weather','storm',82,sample(48,t=>{
      const a=arm*TAU/3+t*6.7,r=300+t*1650;
      return sea(-6590+r*Math.cos(a),2460+r*Math.sin(a),1050+220*Math.sin(t*Math.PI));
    }));
    for(let i=0;i<22;i++){
      const t=i/22,a=arm*TAU/3+t*6.7,r=300+t*1650;
      objects.push({kind:'storm',east:-6590+r*Math.cos(a),north:2460+r*Math.sin(a),height:1050+220*Math.sin(t*Math.PI),
        size:82+102*t,layer:'weather',phase:noise(i+arm*71)});
    }
  }
  line('weather','dust',72,sample(95,t=>{
    const r=36+190*t,a=t*TAU*4.25;
    return at(-2750+r*Math.cos(a)+t*110,-3040+r*Math.sin(a),16+t*790);
  }));
  for(let i=0;i<12;i++){
    shape('dust',-2750+i*13,-3040+Math.sin(i)*52,53+i*13,{lift:22+i*64,layer:'weather',phase:noise(i)});
    shape('steam',3255+i*24,1210-i*14,34+i*2,{lift:42+22*(i%5),layer:'weather',phase:noise(i+70)});
    shape('smoke',2470+i*58,2500+i*15,113+i*15,{lift:140+i*61,layer:'weather',phase:noise(i+140)});
  }
  return {paths,objects};
}

function islandStroke(ctx,key,palette,opacity=1){
  const base=key==='wave'||key==='foam'?palette.water:palette.colors[1];
  ctx.globalAlpha=opacity;
  ctx.strokeStyle=islandTint(base,key,palette);
  ctx.lineCap='round';ctx.lineJoin='round';
}

function drawIslandObject(ctx,item,x,y,r,palette,overhead=false){
  const {kind,phase=0}=item;
  const leaf=kind==='pine'||kind==='broadleaf';
  if(r<.45||x<-r*4||x>ctx.canvas.width+r*4||y<-r*4||y>ctx.canvas.height+r*4)return;
  const oval=(cx,cy,rx,ry,color)=>{
    ctx.beginPath();ctx.ellipse(cx,cy,Math.max(.3,rx),Math.max(.3,ry),0,0,TAU);ctx.fillStyle=color;ctx.fill();
  };
  if(kind==='palm'||kind==='reed'){
    r=Math.min(r,23);
    if(r<1&&kind==='reed')return;
    const head=overhead?y:y-r*1.16;
    ctx.lineWidth=Math.max(.6,r*.13);ctx.strokeStyle=mixColor(palette.forest,'#b9ad66',.38+phase*.23);
    ctx.beginPath();
    if(!overhead&&kind==='palm'){ctx.moveTo(x,y);ctx.lineTo(x-r*.1,head);}
    for(let blade=0;blade<(kind==='palm'?6:4);blade++){
      const branch=blade/(kind==='palm'?5:3)-.5;
      ctx.moveTo(x,kind==='palm'?head:y);
      ctx.quadraticCurveTo(x+branch*r,head-r*.58,x+branch*r*2,head+(kind==='palm'?r*.27:-r*.64));
    }
    ctx.stroke();return;
  }
  if(leaf){
    const dark=mixColor(palette.forest,'#233b3b',.29+phase*.21);
    const light=mixColor(palette.forest,'#b3b878',.31+phase*.23);
    r=Math.min(r,31);
    if(!overhead){
      ctx.fillStyle=palette.ink;ctx.fillRect(x-r*.085,y-r*.6,Math.max(.65,r*.17),r*.69);
    }
    if(overhead||kind==='broadleaf'||['rounded','clay'].includes(palette.technique)){
      oval(x+r*.18,y-r*.11,r*.88,r*.64,dark);
      oval(x-r*.19,y-r*.52,r*.72,r*.62,light);
      if(r>3)oval(x+r*.29,y-r*.49,r*.5,r*.46,palette.forest);
    }else{
      for(let tier=0;tier<3;tier++){
        const base=y-r*(.22+tier*.34),width=r*(.8-tier*.17);
        ctx.beginPath();ctx.moveTo(x,base-r*.89);ctx.lineTo(x+width,base);ctx.lineTo(x-width,base);ctx.closePath();
        ctx.fillStyle=tier===2?light:dark;ctx.fill();
      }
    }
    return;
  }
  if(kind==='lake'||kind==='spring'){
    const aspect=overhead?item.ratio:item.ratio*.57;
    oval(x,y,r,r*aspect,islandTint(palette.water,'poolrim',palette));
    oval(x,y,r*.90,r*aspect*.84,islandTint(palette.water,'pool',palette));
    oval(x-r*.25,y-r*aspect*.25,r*.47,r*aspect*.36,islandTint(palette.water,'reef',palette));
    return;
  }
  if(kind==='cave'){
    oval(x,y,r,r*.7,islandTint(palette.colors[3],'chalk',palette));
    oval(x,y+r*.06,r*.79,r*.58,islandTint(palette.ink,'shadow',palette));
    return;
  }
  const key=kind==='storm'?'storm':kind==='dust'?'dust':kind==='smoke'?'smoke':'mist';
  const fog=islandTint(palette.sky,key,palette);
  const shadow=mixColor(fog,palette.deep,kind==='storm'?.54:.26);
  const glint=mixColor(fog,'#fffef5',kind==='dust'?.35:.71);
  ctx.globalAlpha=kind==='cloud'?.81:kind==='storm'?.67:kind==='dust'?.42:.43;
  for(let p=0;p<5;p++){
    const px=x+(p-2)*r*.31,py=y-Math.sin((p/5+phase)*Math.PI)*r*.32;
    const rise=r*(.17+noise(p+phase*12)*.15);
    oval(px,py+rise*.35,r*.40,rise*.74,shadow);
    oval(px-r*.04,py,r*.39,rise,fog);
    oval(px-r*.10,py-rise*.22,r*.29,rise*.78,glint);
  }
  ctx.globalAlpha=1;
}





const VALLEY_MODEL='reference-valley';
const VALLEY_PLATE_SOURCE={path:VALLEY_ANCHORS.source,sha256:VALLEY_ANCHORS.source_sha256};
const VALLEY_LIMIT=5200;
const NORTH_ORIGIN=2300;
const [plateWidth,plateHeight]=VALLEY_ANCHORS.canvas_px;
const plateFrame={x:3,y:73,w:plateWidth-6,h:plateHeight-76};
let valleyPlate=null;
const valleyNames={
  P1:['القمة الغربية','West summit'],P2:['القمة الوسطى','Central summit'],P3:['القمة الشرقية','East summit'],
  H:['المنبع','Headwater'],B1:['المنعطف الأول','First bend'],B2:['المنعطف الثاني','Second bend'],D:['مجرى المصب','Downstream'],
  O1:['المكشف الأول','First outcrop'],O2:['المكشف الثاني','Second outcrop'],
};
const valleyClamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
const squared=value=>value*value;

function plateRGB(pixels,x,y){
  const col=Math.min(pixels.width-1,Math.max(0,Math.round(x*pixels.width/plateWidth)));
  const row=Math.min(pixels.height-1,Math.max(0,Math.round(y*pixels.height/plateHeight)));
  const offset=(row*pixels.width+col)*4;
  return [pixels.data[offset],pixels.data[offset+1],pixels.data[offset+2]];
}
const rgbHex=channels=>'#'+channels.map(channel=>channel.toString(16).padStart(2,'0')).join('');
const colorNear=(pixels,x,y)=>rgbHex([[-2,0],[2,0],[0,-2],[0,2],[0,0]].map(([dx,dy])=>plateRGB(pixels,x+dx,y+dy))
  .reduce((rgb,point)=>rgb.map((channel,i)=>channel+point[i]),[0,0,0]).map(channel=>Math.round(channel/5)));

async function loadValleyPlate(url){
  const image=new Image();
  image.src=url;
  await image.decode();
  const canvas=document.createElement('canvas');
  canvas.width=Math.min(768,image.naturalWidth);
  canvas.height=Math.round(canvas.width*image.naturalHeight/image.naturalWidth);
  const context=canvas.getContext('2d',{willReadFrequently:true});
  context.drawImage(image,0,0,canvas.width,canvas.height);
  const pixels=context.getImageData(0,0,canvas.width,canvas.height);
  const sample=(x,y)=>colorNear(pixels,x,y);
  const sand=sample(674,720),bench=sample(1062,399),summit=sample(706,169);
  const base=mixColor(sand,sample(1193,420),.38),sourceSky=sample(1052,107),paper=sample(70,22);
  valleyPlate={image,pixels,palette:{colors:[sand,bench,summit,base,sample(889,719)],
    water:sample(1026,745),deep:sample(502,958),forest:sample(151,458),ink:sample(956,626),
    sky:mixColor(sourceSky,paper,.90),sourceSky,shade:1.05}};
}

const valleyImageReady=()=>Boolean(valleyPlate);
const valleyImagePalette=fallback=>valleyPlate?.palette??fallback;

function projectOntoPlate(east,north,height){
  const {position:[e,n,z],pitch_down_deg,focal_px}=VALLEY_ANCHORS.source_camera;
  const az=pitch_down_deg*Math.PI/180;
  const forward=north+NORTH_ORIGIN-n,up=height-z;
  const depth=forward*Math.cos(az)-up*Math.sin(az);
  if(depth<=0)return null;
  return {x:plateWidth/2+focal_px*(east-e)/depth,y:plateHeight/2-focal_px*(up*Math.cos(az)+forward*Math.sin(az))/depth};
}

function valleyPhotoArea(ctx,source,dest){
  const image=valleyPlate.image,sx=image.naturalWidth/plateWidth,sy=image.naturalHeight/plateHeight;
  ctx.drawImage(image,source.x*sx,source.y*sy,source.w*sx,source.h*sy,dest.x,dest.y,dest.w,dest.h);
}

function isSourceValleyView(scene,pose){
  const c=scene.camera;
  return valleyImageReady()&&c.azimuth_deg===0&&c.left_offset_deg===34&&c.right_offset_deg===34&&
    pose.position.east_m===0&&pose.position.north_m===-4800&&c.height_agl_m===1000&&pose.effective_pitch_down_deg===16&&
    scene.layers.rivers&&scene.layers.forest&&!scene.layers.contours;
}

function drawValleyPlate(ctx,w,h,{text,annotated=false,scientific=false}){
  const scale=Math.min(w/plateFrame.w,h/plateFrame.h),frame={x:(w-plateFrame.w*scale)/2,y:(h-plateFrame.h*scale)/2,w:plateFrame.w*scale,h:plateFrame.h*scale};
  const project=([x,y])=>({x:frame.x+(x-plateFrame.x)*scale,y:frame.y+(y-plateFrame.y)*scale});
  ctx.fillStyle='#ede6d6';ctx.fillRect(0,0,w,h);
  ctx.save();ctx.beginPath();ctx.rect(frame.x,frame.y,frame.w,frame.h);ctx.clip();
  if(scientific)ctx.filter='saturate(.81) contrast(1.08)';
  valleyPhotoArea(ctx,plateFrame,frame);
  ctx.filter='none';
  if(annotated||scientific){
    const tags=[['H',text('المنبع','Headwater'),[315,341]],['B1',text('المنعطف الأول','First bend'),[156,620]],
      ['B2',text('المنعطف الثاني','Second bend'),[1210,699]],['O1',text('المكشف الصخري','Outcrop'),[1065,304]]];
    ctx.lineWidth=Math.max(1,2.3*scale);ctx.strokeStyle='#fff5de';
    ctx.textBaseline='middle';ctx.textAlign='center';ctx.font=`650 ${Math.max(11,29*scale)}px system-ui`;
    for(const [id,name,destination] of tags){
      const anchor=project(VALLEY_LANDMARKS[id].pixel),box=project(destination);
      const badgeWidth=annotated?ctx.measureText(name).width+Math.max(9,16*scale):0;
      if(annotated)box.x=valleyClamp(box.x,frame.x+badgeWidth/2+3,frame.x+frame.w-badgeWidth/2-3);
      ctx.beginPath();ctx.moveTo(anchor.x,anchor.y);ctx.lineTo(box.x,box.y);ctx.stroke();
      ctx.beginPath();ctx.arc(anchor.x,anchor.y,Math.max(2,4.2*scale),0,2*Math.PI);ctx.fillStyle='#fff5de';ctx.fill();
      if(scientific)continue;
      const height=Math.max(17,40*scale);
      ctx.fillStyle='#143b42';ctx.fillRect(box.x-badgeWidth/2,box.y-height/2,badgeWidth,height);
      ctx.fillStyle='#fff';ctx.fillText(name,box.x,box.y);
    }
  }
  ctx.restore();
}

function drawValleyProfileContext(ctx,w,h){
  // Keep an unaltered strip of the plate above the separately sampled profile.
  const crop={x:plateFrame.x,y:279,w:plateFrame.w,h:355};
  const height=Math.min(h,w*crop.h/crop.w);
  valleyPhotoArea(ctx,crop,{x:0,y:0,w,h:height});
  return height;
}

// Same source camera and ground plane as scripts/render_valley_viewpoint.py.
function traceValleyPoint([x,y],depth){
  const [w,h]=VALLEY_ANCHORS.canvas_px;
  const {position:[e,n,z],pitch_down_deg,focal_px}=VALLEY_ANCHORS.source_camera;
  const pitch=pitch_down_deg*Math.PI/180, u=(x-w/2)/focal_px,v=(h/2-y)/focal_px;
  const northRay=Math.cos(pitch)+v*Math.sin(pitch),upRay=-Math.sin(pitch)+v*Math.cos(pitch);
  const scale=depth===undefined?(25+.006*n-z)/(upRay-.006*northRay):(depth-n)/northRay;
  return {east:e+u*scale,north:n+northRay*scale-NORTH_ORIGIN,height:z+upRay*scale};
}

const tracedRiver=VALLEY_ANCHORS.river_upstream_to_downstream_px.map(pixel=>traceValleyPoint(pixel));
const VALLEY_LANDMARKS=Object.fromEntries(VALLEY_ANCHORS.landmarks.map(anchor=>{
  const point=tracedRiver[anchor.river_index]??traceValleyPoint(anchor.pixel,anchor.depth_n);
  return [anchor.id,{...anchor,...point,cap:anchor.cap_pixel?traceValleyPoint(anchor.cap_pixel,point.north+NORTH_ORIGIN+100):null}];
}));
const VALLEY_TARGETS=Object.entries(valleyNames).map(([id,[ar,en]])=>{
  const {east,north,height,kind}=VALLEY_LANDMARKS[id];
  return {id,ar,en,east_m:east,north_m:north, ...(kind==='peak'?{height}:{})};
});

const valleySouth={left_offset_deg:34,right_offset_deg:34,horizontal_distance_m:4800,height_agl_m:1000,pitch_down_deg:16};
const valleyLateral={left_offset_deg:46,right_offset_deg:46,horizontal_distance_m:6350,height_agl_m:3850,pitch_down_deg:30};
const valleyNorth={left_offset_deg:42,right_offset_deg:42,horizontal_distance_m:7000,height_agl_m:4100,pitch_down_deg:31};
const valleyViews={south:valleySouth,north:valleyNorth,west:valleyLateral,east:valleyLateral};

function referenceValleyScene(scene,subject){
  scene.reference_model=VALLEY_MODEL;
  scene.brief.subject=subject;
  scene.target={id:'custom',east_m:0,north_m:0};
  scene.camera={...clone(DEFAULT.camera),...valleySouth,azimuth_deg:0};
  scene.representation.transect_bearing_deg=90;
  scene.representation.vertical_exaggeration=2;
  return scene;
}

function turnValleyObserver(scene,side){
  const c=scene.camera;
  const automatic=c.pitch_mode==='manual'&&c.fov_mode==='symmetric'&&
    Object.values(valleyViews).some(profile=>Object.entries(profile).every(([key,value])=>c[key]===value));
  setObserverSide(scene,side);
  if(automatic)Object.assign(c,valleyViews[side]);
}

function valleyChannelEast(north){
  const last=tracedRiver.at(-1);
  if(north<=last.north){
    // The source frame ends at D. Continue its exit direction to the model edge.
    const before=tracedRiver.at(-2);
    return last.east+(last.east-before.east)*(north-last.north)/(last.north-before.north);
  }
  const index=tracedRiver.findIndex(point=>point.north<=north);
  if(index<=0)return tracedRiver[0].east;
  const a=tracedRiver[index-1],b=tracedRiver[index];
  return a.east+(b.east-a.east)*(a.north-north)/(a.north-b.north);
}

const valleyHalfWidth=north=>74+87*valleyClamp((tracedRiver[0].north-north)/(tracedRiver[0].north-tracedRiver.at(-1).north));
const valleyFloor=north=>25+.006*(north+NORTH_ORIGIN);
const VALLEY_WATERWAYS=[Array.from({length:231},(_,i)=>{
  const first=tracedRiver[0],north=first.north+(-VALLEY_LIMIT-first.north)*i/230;
  return {north,east:valleyChannelEast(north),height:valleyFloor(north)};
})];

function valleyHeight(east,north){
  const originalNorth=north+NORTH_ORIGIN, separation=Math.abs(east-valleyChannelEast(north));
  const wash=280-120*valleyClamp((originalNorth+1600)/8500);
  const relief=(380+125*Math.cos(originalNorth/950))*(1-Math.exp(-Math.max(separation-wash,0)/2500))**1.58;
  let ridge=Math.max(...[['P1',2100,1700],['P2',2300,1650],['P3',1950,1350]].map(([id,width,depth])=>{
    const peak=VALLEY_LANDMARKS[id],de=east-peak.east,dn=north-peak.north;
    return (peak.height-120)*Math.exp(-1.65*Math.hypot(de/width,dn/depth)**1.1)*(.92+.08*Math.cos(7*Math.atan2(dn,de)));
  }));
  const head=tracedRiver[0];
  if(north<head.north)ridge*=valleyClamp(separation/1250)**1.6;
  const headFalloff=Math.exp(-squared((north-head.north-105)/750));
  for(const side of [-1,1]){
    const flank=(east-head.east-side*(580+(north-head.north)*.18))/620;
    ridge+=335*headFalloff*Math.exp(-squared(flank))*valleyClamp((separation-110)/440);
  }
  let z=valleyFloor(north)+relief+ridge+18*Math.sin(east/205+originalNorth/365)*Math.cos(east/415-originalNorth/254)*valleyClamp(separation/1000);
  for(const [id,slope,width] of [['O1',.10,620],['O2',-.17,510]]){
    const site=VALLEY_LANDMARKS[id],dn=north-site.north;
    const ramp=valleyClamp((east-site.east-dn*slope+44*Math.sin(originalNorth/135)+23*Math.sin(originalNorth/70))/620+.42);
    z+=Math.max(site.cap.height-105,50)*Math.exp(-squared(dn/width))*ramp*valleyClamp(separation/250);
  }
  return z;
}

function valleyColor(height,shade,palette,east,north,reliefOnly=false){
  const ground=mixColor(palette.colors[0],palette.colors[3],valleyClamp(height/740));
  let surface=mixColor(ground,palette.colors[2],valleyClamp((height-470)/1230));
  if(valleyPlate&&!reliefOnly){
    const p=projectOntoPlate(east,north,height);
    if(p&&p.x>=plateFrame.x&&p.x<plateFrame.x+plateFrame.w&&p.y>=plateFrame.y&&p.y<plateFrame.y+plateFrame.h){
      const rgb=plateRGB(valleyPlate.pixels,p.x,p.y);
      const [r,g,b]=rgb;
      const background=b>r*1.35&&g>r*1.14&&b>g+13;
      const water=g>r*1.27&&b>r*1.18&&Math.abs(east-valleyChannelEast(north))>valleyHalfWidth(north)*.8;
      if(!background&&!water)surface=mixColor(surface,rgbHex(rgb),.67);
    }
  }
  return mixColor(surface,palette.ink,valleyClamp((height-1020)/3800),shade*palette.shade);
}

const valleyFeatures=Object.values(VALLEY_LANDMARKS).flatMap(site=>{
  if(site.kind==='boulder')return [{...site,height:valleyHeight(site.east,site.north),kind:'rock',color:'rock',size:77}];
  if(site.kind!=='trees')return [];
  return Array.from({length:site.count},(_,i)=>{
    const angle=i*2.4,radius=37+Math.sqrt(i)*74;
    const east=site.east+Math.cos(angle)*radius,north=site.north+Math.sin(angle)*radius;
    return {east,north,height:valleyHeight(east,north),size:38+i%3*9,kind:'broadleaf',color:'forest'};
  });
});

function drawValleyFeatures(ctx,project,palette,scale,overhead=false){
  for(const item of valleyFeatures){
    const p=project(item);
    if(p)drawIslandObject(ctx,item,p.x,p.y,Math.max(.8,item.size*scale(p)),palette,overhead);
  }
}

function drawValleyProcess(ctx,w,h,{palette,text}){
  const gap=w*.019,cardWidth=(w-gap*4)/3,cardHeight=h-gap*2;
  const stages=[
    text('مجرى داخل السهل','Channel on valley floor'),
    text('نحت الضفة الخارجية','Outer-bank erosion'),
    text('ترسيب بالضفة الداخلية','Point-bar deposition'),
  ];
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  for(let stage=0;stage<stages.length;stage++){
    const x=gap+stage*(cardWidth+gap),y=gap,plot=cardHeight*.82;
    const cropHeight=455,cropWidth=valleyClamp(cropHeight*cardWidth/plot,265,710);
    const crop={x:1000-cropWidth/2,y:476,w:cropWidth,h:cropHeight};
    valleyPhotoArea(ctx,crop,{x,y,w:cardWidth,h:plot});
    if(stage){
      const target=stage===1?[1103,739]:[945,735];
      const markX=x+(target[0]-crop.x)/crop.w*cardWidth,markY=y+(target[1]-crop.y)/crop.h*plot;
      const radius=cardWidth*.07;
      ctx.beginPath();ctx.arc(markX,markY,radius,0,Math.PI*2);
      ctx.fillStyle=stage===1?'#ad501d55':'#ffdd7f77';ctx.fill();
      ctx.lineWidth=Math.max(3,cardWidth*.024);ctx.strokeStyle='#fff3ce';ctx.stroke();
      ctx.lineWidth=Math.max(1,cardWidth*.01);ctx.strokeStyle='#673820';ctx.stroke();
    }
    ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='600 '+Math.max(9,Math.min(14,cardWidth*.085))+'px system-ui';
    ctx.fillText(stages[stage],x+cardWidth/2,y+plot+(cardHeight-plot)*.62,cardWidth);
  }
}





const REPRESENTATION_INFO={
  'scientific-2d':{en:'Standard scientific drawing (2D)',ar:'رسم علمي عادي 2D',enNote:'Explain the scene in a flat scientific plate at the chosen view.',arNote:'اعرض المشهد في لوحة علمية مسطّحة من زاوية العرض المختارة.'},
  panorama:{en:'Normal scene / panorama',ar:'مشهد عادي / منظور بانورامي',enNote:'See the whole landscape from the chosen camera, with depth and overlap.',arNote:'شاهد البيئة من زاوية الكاميرا المختارة، مع العمق والتراكب.'},
  'plan-view':{en:'Plan view',ar:'مسقط أفقي',enNote:'Look straight down to compare river routes, valleys and the coastline.',arNote:'انظر من أعلى لتقارن مسارات الأنهار والأودية وحدود الساحل.'},
  'block-diagram':{en:'Block diagram',ar:'كتلة مجسّمة',enNote:'View the surface and exposed edges of a terrain block together.',arNote:'شاهد سطح التضاريس وحواف الكتلة المكشوفة في رسم واحد.'},
  cutaway:{en:'Cutaway',ar:'منظور مقطوع',enNote:'Remove the near half along A–B to reveal a vertical terrain face.',arNote:'أزل النصف القريب على خط أ–ب لإظهار وجه رأسي عبر التضاريس.'},
  'process-sequence':{en:'Process sequence',ar:'تسلسل تطوّر الظاهرة',enNote:'See three conceptual stages for the selected landform, or the river meander example.',arNote:'شاهد ثلاث مراحل مفاهيمية للظاهرة المختارة، أو مثال تعرّج النهر.'},
  'shaded-relief':{en:'Shaded relief',ar:'تضاريس مظلّلة',enNote:'Look from above and change the direction of illumination to reveal slope and relief.',arNote:'انظر من أعلى وغيّر اتجاه الإضاءة لإبراز المنحدرات وشكل السطح.'},
  'annotated-panorama':{en:'Annotated panorama',ar:'بانوراما مشروحة',enNote:'Use labels and leaders for features that project into the camera frame.',arNote:'أضف أسماء وخطوط إشارة للظواهر التي تظهر في إطار الكاميرا.'},
};

const STYLE_PREVIEWS={
  'sgi-pictorial-atlas':{colors:['#c9ae77','#9cab77','#657e53','#958d71','#ded1af'],water:'#4b9bab',deep:'#28566d',forest:'#365d4c',ink:'#27423b',sky:'#cbdfdc',shade:1},
  'sgi-hybrid-illustration':{colors:['#ddba75','#a2aa5d','#687d42','#a28767','#e1cb9d'],water:'#3b9ba4',deep:'#23566c',forest:'#2e593a',ink:'#354736',sky:'#c6e4e3',shade:1.35},
  'classic-cartoon':{colors:['#f1d17e','#afc96b','#77a35e','#b99470','#e8d6ab'],water:'#40aeca',deep:'#2d759f',forest:'#478457',ink:'#233942',sky:'#d9f1ec',shade:.55,banded:true},
  'japanese-anime':{colors:['#ecd0a1','#a8bf84','#6d9a84','#8c889e','#dcd1d5'],water:'#689abf',deep:'#47658a',forest:'#557775',ink:'#394259',sky:'#e0e4f4',shade:.83,banded:true},
  'adjustable-realism':{colors:['#c4b495','#a7a573','#667954','#847d6e','#d0c7b3'],water:'#598c9a',deep:'#304e65',forest:'#465b46',ink:'#364438',sky:'#d5e2df',shade:1},
};

function previewPalette(style,profile){
  const palette=profile?.preview??STYLE_PREVIEWS[style.style_id]??STYLE_PREVIEWS['sgi-pictorial-atlas'];
  if(style.style_id!=='adjustable-realism') return palette;
  const strength=style.realism_percent/100;
  return {...palette,shade:.36+strength*1.4,banded:strength<.4,forest:mixColor('#83916c',palette.forest,strength),
    colors:palette.colors.map((color,index)=>mixColor(STYLE_PREVIEWS['classic-cartoon'].colors[index],color,strength)),
    water:mixColor('#83adb1',palette.water,strength),deep:mixColor('#507a8b',palette.deep,strength)};
}

function drawExploded(ctx,w,h,settings){
  const {palette,text,synthetic}=settings;
  drawTerrainBlock(ctx,w,h*.62,settings,false,true);
  const layouts=[
    [h*.66,mixColor(palette.water,palette.sky,.24),synthetic?text('المستوى المرجعي لسطح البحر','Sea level reference'):text('مستوى مرجعي توضيحي','Illustrative reference plane')],
    [h*.83,palette.colors[3],text('القاعدة التعليمية','Teaching base')]
  ];
  for(const [y,color,name] of layouts){
    polygon(ctx,[{x:w*.13,y},{x:w*.66,y:y-h*.075},{x:w*.88,y},{x:w*.35,y:y+h*.075}],color);
    ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillText(name,w/2,y+4);
  }
  ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.fillText(text('الفواصل تفكيكية ولا تمثّل مسافات حقيقية','Graphic gaps are illustrative, not measured'),w/2,h-8);
}

function transect(scene,limit,sample){
  const angle=radians(scene.representation.transect_bearing_deg??0);
  const dx=Math.sin(angle),dy=Math.cos(angle);
  const center=scene.target;
  function edgeDistance(direction){
    const x=Math.abs(dx)<1e-12?Infinity:Math.abs((Math.sign(dx*direction)*limit-center.east_m)/dx);
    const y=Math.abs(dy)<1e-12?Infinity:Math.abs((Math.sign(dy*direction)*limit-center.north_m)/dy);
    return Math.min(x,y)*.985;
  }
  const left=edgeDistance(-1),right=edgeDistance(1),length=left+right;
  const points=Array.from({length:141},(_,i)=>{
    const distance=length*i/140, offset=distance-left;
    const east=center.east_m+offset*dx,north=center.north_m+offset*dy;
    return {east,north,height:sample(east,north),distance};
  });
  return {points,length};
}

function polygon(ctx,points,fill){
  ctx.beginPath();
  points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}

function drawProfile(ctx,w,h,{scene,limit,sample,palette,text,synthetic,world,color,valley,waterways}){
  const {points,length}=transect(scene,limit,sample);
  const values=points.map(point=>point.height).filter(Number.isFinite);
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  if(!values.length || length<=0){ctx.fillStyle=palette.ink;ctx.fillText(text('لا توجد ارتفاعات صالحة على أ–ب','No elevations on A–B'),15,35);return;}
  const min=Math.floor(Math.min(...values,...(synthetic?[0]:[]))/100)*100;
  const max=Math.max(min+100,Math.ceil(Math.max(...values,...(synthetic?[0]:[]))/100)*100);
  const margin=Math.min(w*.15,58),span=Math.max(1,h-72);
  const factor=scene.representation.vertical_exaggeration??1;
  // Fit the horizontal axis to the available canvas. Relative vertical scaling is explicit.
  const plotWidth=w-margin-17;
  const zScale=Math.min(span/(max-min),plotWidth/length*factor);
  const actualRatio=zScale/(plotWidth/length);
  const plottedHeight=(max-min)*zScale;
  const bottom=Math.min(h-33,Math.max(47,Math.round((h+plottedHeight)/2)-10)),top=bottom-plottedHeight;
  const xy=(distance,z)=>({x:margin+distance/length*plotWidth,y:bottom-(z-min)*zScale});
  if(synthetic){ctx.fillStyle=palette.water;ctx.fillRect(margin,xy(0,0).y,plotWidth,bottom-xy(0,0).y);}
  let segment=[];
  const flush=()=>{
    if(segment.length<2){segment=[];return;}
    polygon(ctx,[...segment,{x:segment.at(-1).x,y:bottom},{x:segment[0].x,y:bottom}],palette.colors[2]);
    ctx.beginPath();segment.forEach((point,i)=>i?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));
    ctx.strokeStyle=palette.ink;ctx.lineWidth=2;ctx.stroke();segment=[];
  };
  points.forEach(point=>{if(point.height===null)flush();else segment.push(xy(point.distance,point.height));});flush();
  if(valley&&waterways.length){
    let previous=null;
    const river=waterways[0];
    ctx.fillStyle=palette.water;
    for(const point of points){
      const n=river.findIndex(r=>r.north<=point.north);
      if(n<1){previous=null;continue;}
      const a=river[n-1],b=river[n],channel=a.east+(b.east-a.east)*(a.north-point.north)/(a.north-b.north);
      const offset=point.east-channel;
      if(previous&&previous.offset*offset<=0){
        const fraction=Math.abs(previous.offset)/(Math.abs(previous.offset)+Math.abs(offset)||1);
        const p=xy(previous.point.distance+(point.distance-previous.point.distance)*fraction,point.height);
        ctx.fillRect(p.x-4,p.y-2,8,4);
      }
      previous={point,offset};
    }
  }
  if(world){
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      const p=xy(a.distance,a.height),q=xy(b.distance,b.height);
      const shade=color((a.height+b.height)/2,.04,(a.east+b.east)/2,(a.north+b.north)/2);
      polygon(ctx,[p,q,{x:q.x,y:Math.min(bottom,q.y+13)},{x:p.x,y:Math.min(bottom,p.y+13)}],shade);
    }
    ctx.setLineDash([4,4]);ctx.strokeStyle=palette.deep;ctx.lineWidth=.75;
    ctx.beginPath();ctx.moveTo(margin,xy(0,0).y);ctx.lineTo(w-17,xy(0,0).y);ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle=palette.ink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(margin,top);ctx.lineTo(margin,bottom);ctx.lineTo(w-17,bottom);ctx.stroke();
  ctx.fillStyle=palette.ink;ctx.font='12px system-ui';ctx.textAlign='left';ctx.direction='ltr';
  const tickStep=Math.max(100,Math.ceil((Math.max((max-min)/4,20/zScale))/100)*100);
  for(let z=Math.ceil(min/tickStep)*tickStep;z<=max;z+=tickStep){const y=xy(0,z).y;ctx.fillText(`${z} m`,3,y+4);}
  ctx.fillText('A',margin,bottom+17);ctx.fillText('B',w-27,bottom+17);
  ctx.textAlign='center';ctx.fillText(`${(length/1000).toFixed(2)} km · ${text('المبالغة الفعلية','Scale ratio')} ×${actualRatio.toFixed(2)}`,w/2,h-10);
}

function drawTerrainBlock(ctx,w,h,{scene,limit,sample,palette,text,synthetic,color,waterways,world,details,valley,thumbnail},cutaway,exploded=false){
  const count=valley?(thumbnail?58:122):thumbnail?32:world?palette.technique==='facets'?43:95:35;
  const angle=radians(cutaway?(scene.representation.transect_bearing_deg??0)-90:valley?0:28);
  const dx=Math.cos(angle),dy=Math.sin(angle);
  const width=cutaway?limit*(valley ? .96 : .86):limit*.97/(Math.abs(dx)+Math.abs(dy));
  const center=cutaway?scene.target:{east_m:0,north_m:0};
  const farStart=cutaway?0:-width;
  const rows=[];
  for(let row=0;row<=count;row++){
    const v=width-(width-farStart)*row/count,line=[];
    for(let col=0;col<=count;col++){
      const u=width*(col/count*2-1),east=center.east_m+u*dx-v*dy,north=center.north_m+u*dy+v*dx;
      line.push({u,v,east,north,z:Math.abs(east)<=limit&&Math.abs(north)<=limit?sample(east,north):null});
    }
    rows.push(line);
  }
  const values=rows.flat().map(p=>p.z).filter(Number.isFinite);
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,exploded?h/.62:h);
  if(!values.length) return;
  const base=Math.min(...values)-(scene.representation.cut_depth_m??450);
  const exaggeration=scene.representation.vertical_exaggeration??1;
  const xy=(p,z)=>({x:p.u+p.v*.52,y:p.u*.17-p.v*.34-z*exaggeration});
  const bottomCorners=[rows[0][0],rows[0][count],rows[count][0],rows[count][count]].map(p=>xy(p,base));
  const surface=rows.flat().filter(p=>p.z!==null).map(p=>xy(p,p.z));
  const coords=[...surface,...bottomCorners];
  const xExtent=coords.reduce(([lo,hi],p)=>[Math.min(lo,p.x),Math.max(hi,p.x)],[Infinity,-Infinity]);
  const yExtent=coords.reduce(([lo,hi],p)=>[Math.min(lo,p.y),Math.max(hi,p.y)],[Infinity,-Infinity]);
  const scale=Math.min(w*.92/(xExtent[1]-xExtent[0]),h*.80/(yExtent[1]-yExtent[0]));
  const projectPoint=(p,z)=>{
    const projected=xy(p,z);
    return {x:w/2+(projected.x-(xExtent[0]+xExtent[1])/2)*scale,y:h*.45+(projected.y-(yExtent[0]+yExtent[1])/2)*scale};
  };
  const visibleSide=(a,b,right=false)=>{
    if(a.z===null||b.z===null)return;
    const fill=valley?mixColor(palette.colors[3],palette.ink,right ? .23 : .08):palette.colors[3];
    polygon(ctx,[projectPoint(a,a.z),projectPoint(b,b.z),projectPoint(b,base),projectPoint(a,base)],fill);
    if(valley){ctx.strokeStyle=fill;ctx.lineWidth=.65;ctx.stroke();}
    if(synthetic && Math.min(a.z,b.z)<0){
      ctx.beginPath();const start=projectPoint(a,Math.min(0,a.z)),end=projectPoint(b,Math.min(0,b.z));
      ctx.moveTo(start.x,start.y);ctx.lineTo(end.x,end.y);ctx.strokeStyle=palette.deep;ctx.lineWidth=1;ctx.stroke();
    }
  };
  for(let row=0;row<count;row++) for(let col=count-1;col>=0;col--){
    const cell=[rows[row][col],rows[row][col+1],rows[row+1][col+1],rows[row+1][col]];
    if(cell.some(p=>p.z===null))continue;
    const average=cell.reduce((sum,p)=>sum+p.z,0)/4;
    const shade=Math.max(-.19,Math.min(.19,(cell[3].z-cell[1].z)/900));
    const fill=color(average,shade,cell[0].east,cell[0].north);
    polygon(ctx,cell.map(p=>projectPoint(p,p.z)),fill);
    if(world||valley){ctx.strokeStyle=fill;ctx.lineWidth=.5;ctx.stroke();}
  }
  if(!exploded){
    for(let col=0;col<count;col++)visibleSide(rows[count][col],rows[count][col+1]);
    for(let row=0;row<count;row++)visibleSide(rows[row][count],rows[row+1][count],true);
  }
  for(const route of waterways){
    ctx.beginPath();let connected=false;
    route.forEach(point=>{
      const e=point.east-center.east_m,n=point.north-center.north_m;
      const u=e*dx+n*dy,v=n*dx-e*dy;
      if(Math.abs(u)>width||v<farStart||v>width){connected=false;return;}
      const p=projectPoint({u,v},point.height+9);
      connected?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);connected=true;
    });
    ctx.lineWidth=valley?Math.max(2,240*scale):1.8;ctx.strokeStyle=valley?palette.water:palette.deep;ctx.lineJoin='round';ctx.stroke();
  }
  if(valley&&scene.layers.forest) drawValleyFeatures(ctx,point=>{
    const e=point.east-center.east_m,n=point.north-center.north_m,u=e*dx+n*dy,v=n*dx-e*dy;
    return Math.abs(u)<=width&&v>=farStart&&v<=width?projectPoint({u,v},point.height):null;
  },palette,()=>scale);
  if(world){
    const onBlock=point=>{
      const e=point.east-center.east_m,n=point.north-center.north_m,u=e*dx+n*dy,v=n*dx-e*dy;
      return Math.abs(u)<=width&&v>=farStart&&v<=width?projectPoint({u,v},point.height):null;
    };
    ctx.save();
    for(const accent of details.paths){
      if(accent.layer!=='landforms'||!scene.layers.landforms)continue;
      islandStroke(ctx,accent.color,palette,.73);ctx.lineWidth=Math.max(.55,accent.width*scale);
      let drawing=false;ctx.beginPath();
      for(const point of accent.points){
        const p=onBlock(point);
        if(p){drawing?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);drawing=true;}
        else drawing=false;
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(const item of details.objects){
      if(!['forest','landforms'].includes(item.layer)||!scene.layers[item.layer])continue;
      const p=onBlock(item);
      if(p)drawIslandObject(ctx,item,p.x,p.y,item.size*scale,palette);
    }
    ctx.restore();
  }
  ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillStyle=palette.ink;
  ctx.fillText(exploded?text('سطح التضاريس','Terrain surface'):cutaway?text('وجه قطع مفاهيمي · لا يدل على طبقات صخرية','Conceptual cut face · no inferred rock layers'):text('سطح التضاريس وحواف الكتلة','Terrain surface and exposed block edges'),w/2,h-15);
}

const islandProcesses={
  volcano:{ids:['volcano','hot-springs','black-beach'],labels:[['فتحة بركانية','Volcanic vent'],['تراكم اللابة','Lava accumulation'],['فوهة ومخروط','Crater and cone']]},
  ice:{ids:['mountain-peak','glacier','alpine-lake'],labels:[['تراكم الثلج','Snow accumulates'],['تقدّم الجليد','Ice advances'],['تراجع وبحيرة جليدية','Retreat and glacial lake']]},
  karst:{ids:['karst'],labels:[['تسرّب في الشقوق','Water enters joints'],['اتساع الشقوق بالإذابة','Dissolution widens joints'],['حفرة إذابة وتجويف','Sinkhole and cavity']]},
  dune:{ids:['dunes','dust-devil'],labels:[['نقل الرمل بالرياح','Wind transports sand'],['نشأة كثيب','Dune forms'],['تحرّك الكثيب','Dune migrates']]},
  coast:{ids:['rocky-coast'],labels:[['نحت قاعدة الجرف','Waves erode the cliff'],['تكوّن قوس بحري','Sea arch develops'],['عمود صخري منعزل','Isolated sea stack']]},
  delta:{ids:['river-mouth','coastal-plain','submarine-fan'],labels:[['نقل الرواسب','Sediment in transport'],['ترسيب عند المصب','Deposition near the mouth'],['نمو الدلتا وتفرّعها','Delta growth and branching']]}
};
const processFor=target=>Object.keys(islandProcesses).find(key=>islandProcesses[key].ids.includes(target));
function drawProcessSequence(ctx,w,h,{palette,text,world,scene}){
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  const narrow=w<430,columns=narrow?1:3,rows=narrow?3:1;
  const gap=9, panelW=(w-gap*(columns+1))/columns,panelH=(h-gap*(rows+1))/rows;
  const process=world?processFor(scene.target.id):null;
  const titles=process?islandProcesses[process].labels.map(l=>text(...l)):[text('١. تعرّج النهر','1. Meander'),text('٢. اختصار عند العنق','2. Neck shortcut'),text('٣. مجرى مهجور','3. Abandoned bend')];
  for(let stage=0;stage<3;stage++){
    const x=gap+(stage%columns)*(panelW+gap),y=gap+Math.floor(stage/columns)*(panelH+gap);
    ctx.fillStyle=palette.colors[1];ctx.fillRect(x,y,panelW,panelH);
    ctx.save();ctx.translate(x,y);ctx.scale(panelW/220,(panelH-22)/210);
    if(process)drawIslandProcess(ctx,process,stage,palette);
    else{
    ctx.beginPath();ctx.moveTo(66,0);ctx.quadraticCurveTo(68,51,100,78);
    if(stage===2)ctx.quadraticCurveTo(106,103,112,124);
    else {ctx.quadraticCurveTo(188,37,194,96);ctx.quadraticCurveTo(204,160,112,124);}
    ctx.quadraticCurveTo(79,172,76,210);ctx.lineWidth=11;ctx.strokeStyle=palette.deep;ctx.stroke();
    if(stage===1){ctx.beginPath();ctx.moveTo(100,78);ctx.quadraticCurveTo(106,103,112,124);ctx.lineWidth=5;ctx.stroke();}
    if(stage===2){ctx.beginPath();ctx.moveTo(123,70);ctx.quadraticCurveTo(185,45,192,100);ctx.quadraticCurveTo(198,158,137,136);ctx.strokeStyle=palette.water;ctx.lineWidth=9;ctx.stroke();}
    }
    ctx.restore();ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillText(titles[stage],x+panelW/2,y+panelH-7);
  }
}

function drawIslandProcess(ctx,process,stage,palette){
  const ground=palette.colors[2], sand=palette.colors[0], sky=palette.sky, water=palette.water;
  const face=(points,color)=>polygon(ctx,points.map(([x,y])=>({x,y})),color);
  const stroke=(points,color,width)=>{
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  };
  ctx.fillStyle=sky;ctx.fillRect(0,0,220,210);
  if(process==='volcano'){
    const tip=158-stage*40;
    face([[0,179],[46,166],[94,tip],[103,tip+11],[114,tip+11],[123,tip],[183,166],[220,177],[220,210],[0,210]],ground);
    stroke([[111,203],[111,tip+20],[96,tip+8],[64,151+stage*6]],mixColor(sand,'#d86a42',.76),5);
    if(stage===1)stroke([[115,tip+6],[126,tip-31],[106,tip-42]],mixColor(sky,'#79636e',.66),8);
  }else if(process==='ice'){
    face([[0,161],[42,135],[81,46],[112,89],[143,66],[209,160],[220,177],[220,210],[0,210]],ground);
    face([[43,130],[81,46],[113,91],[143,66],[160,94],[131,127+stage*12],[105-stage*10,137+stage*9],[83,102]],mixColor(sky,'#e9f8fa',.77));
    if(stage>0)stroke([[120,122],[137,141],[159,146]],mixColor(sky,water,.56),7);
    if(stage===2)face([[118,150],[171,144],[188,156],[160,170],[114,168]],water);
  }else if(process==='karst'){
    const notch=stage*22;
    face([[0,92],[71,87],[88,87],[108,94+notch],[127,89],[164,90],[220,95],[220,210],[0,210]],ground);
    stroke([[105,94+notch],[104,129],[121,176]],water,3+stage*6);
    stroke([[49,110],[62,145],[62,165]],sand,2+stage);
    if(stage===2)face([[84,165],[108,147],[139,159],[155,182],[110,192],[78,184]],palette.ink);
  }else if(process==='dune'){
    const shift=stage*26;
    face([[0,170],[25,167],[55+shift,stage?143:166],[89+shift,stage?110:158],[112+shift,153],[161+shift*.56,173],[220,177],[220,210],[0,210]],sand);
    stroke([[27,87],[151+shift*.5,87],[140+shift*.5,78]],palette.ink,3);
    stroke([[151+shift*.5,87],[140+shift*.5,95]],palette.ink,3);
  }else if(process==='coast'){
    ctx.fillStyle=water;ctx.fillRect(0,130,220,80);
    face([[0,56],[107-stage*13,64],[112-stage*13,105],[96-stage*13,125],[106-stage*11,171],[0,186]],ground);
    if(stage>0)face([[89,133],[107,112],[129,104],[141,122],[135,170],[121,168],[122,132],[105,127]],ground);
    if(stage===2){ctx.fillStyle=water;ctx.fillRect(77,94,35,80);face([[142,164],[151,104],[169,99],[176,165]],ground);}
    stroke([[127,179],[154,174],[190,177]],sky,3);
  }else{
    ctx.fillStyle=water;ctx.fillRect(0,93,220,117);
    const spread=26+stage*19;
    face([[0,0],[220,0],[220,87],[112+spread,95+stage*16],[110,115+stage*22],[110-spread,95+stage*16],[0,87]],sand);
    stroke([[98,4],[126,39],[103,71],[110,115+stage*22]],water,9);
    if(stage>0){stroke([[105,79],[135,96],[143+stage*8,116+stage*13]],water,5);stroke([[104,85],[82,106],[67-stage*6,122+stage*10]],water,4);}
  }
}







const surface=document.getElementById('sgi-guide');
const $=id=>surface.querySelector(`#${id}`);
const map=$('map'),view=$('view'),mapCtx=map.getContext('2d'),viewCtx=view.getContext('2d');
const label=(ar,en)=>language==='ar'?ar:en;
const palette=previewPalette(DEFAULT.style);
const grid=makeGrid(114),mapGrid=makeGrid(164),waterways=islandWaterways(),islandDetails=makeIslandDetails(true);
const gridShades=grid.vertices.map((point,index)=>{
  const stride=grid.steps+1,step=2*LIMIT/grid.steps,col=index%stride,row=Math.floor(index/stride);
  const dx=(grid.vertices[index+(col<grid.steps?1:0)].height-grid.vertices[index-(col>0?1:0)].height)/(step*(col&&col<grid.steps?2:1));
  const dy=(grid.vertices[index-(row>0?stride:0)].height-grid.vertices[index+(row<grid.steps?stride:0)].height)/(step*(row&&row<grid.steps?2:1));
  return .33*(dx-dy)/Math.hypot(1,dx,dy);
});
const availableTargets=()=>targetsFor(DEFAULT.terrain_revision);
const elevation=(east,north)=>heightAt(east,north);
const targetHeight=(east,north)=>worldAimHeight(state,east,north,elevation);
const currentPose=()=>cameraGeometry(state,(east,north)=>worldCameraGround(state,east,north,elevation),targetHeight);
const mapShades=mapGrid.vertices.map(point=>.20*Math.tanh((elevation(point.east-150,point.north+150)-elevation(point.east+150,point.north-150))/370));
const contourLines=terrainContours(mapGrid,[-1800,-1350,-900,-450,-150,100,300,500,750,1050,1450,1850,2200]);
let state=clone(DEFAULT),language='ar',zoom=1,mapCenter={east:0,north:0},drag=null,scheduled=false,viewPending=false,cutaway=false;

function commit(change){
  try{
    state=mutate(state,change);
    $('message').textContent='';
  }catch(error){$('message').textContent=label('القيمة خارج نطاق التجربة.','That setting is outside the demonstration range.');}
  sync();
}

const DIAL_CENTER=160, DIAL_SIZE=320;
const HANDLE_RADII={A:38,L:63,R:85};
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
const displayAngle=value=>normalize(Math.round(value));
const rangeRadius=metres=>102+26*Math.sqrt((metres-MIN_VIEW_RANGE)/(MAX_VIEW_RANGE-MIN_VIEW_RANGE));
const radiusRange=radius=>MIN_VIEW_RANGE+(MAX_VIEW_RANGE-MIN_VIEW_RANGE)*(clamp((radius-102)/26,0,1)**2);
function pointOn(radius, azimuth) {
  return {x:DIAL_CENTER+radius*Math.sin(radians(azimuth)),y:DIAL_CENTER-radius*Math.cos(radians(azimuth))};
}
const pointText=point=>`${point.x} ${point.y}`;

function compassTicks(){
  const minor=[], cardinal=[];
  for(let angle=0;angle<360;angle+=15){
    const major=angle%90===0;
    (major?cardinal:minor).push(`M ${pointText(pointOn(major?93:97,angle))} L ${pointText(pointOn(103,angle))}`);
  }
  $('dial-ticks').setAttribute('d',minor.join(' '));
  $('dial-cardinals').setAttribute('d',cardinal.join(' '));
}

function compass(pose) {
  const c=state.camera;
  const radius=rangeRadius(pose.view_range_m);
  const first=pointOn(radius,pose.left_azimuth_deg),last=pointOn(radius,pose.right_azimuth_deg);
  const arc=`${pointText(first)} A ${radius} ${radius} 0 0 1 ${pointText(last)}`;
  $('sector').setAttribute('d',`M ${DIAL_CENTER} ${DIAL_CENTER} L ${arc} Z`);
  $('range-arc').setAttribute('d',`M ${arc}`);
  for(const [id,angle] of [['axis',c.azimuth_deg],['axis-grab',c.azimuth_deg],['left-arm',pose.left_azimuth_deg],['right-arm',pose.right_azimuth_deg]]){
    const end=pointOn(radius,angle),line=$(id);
    line.setAttribute('x1',DIAL_CENTER);line.setAttribute('y1',DIAL_CENTER);
    line.setAttribute('x2',end.x);line.setAttribute('y2',end.y);
  }
  const sliders=[
    ['center',null,displayAngle(c.azimuth_deg),0,359,label('مركز البوصلة، اتجاه النظر','Compass center, heading')],
    ['A',pointOn(HANDLE_RADII.A,c.azimuth_deg),displayAngle(c.azimuth_deg),0,359,label('اتجاه النظر A','Heading A')],
    ['L',pointOn(HANDLE_RADII.L,pose.left_azimuth_deg),Math.round(c.left_offset_deg),5,75,label('الحد الأيسر L','Left angle L')],
    ['R',pointOn(HANDLE_RADII.R,pose.right_azimuth_deg),Math.round(c.right_offset_deg),5,75,label('الحد الأيمن R','Right angle R')],
    ['range',pointOn(radius,c.azimuth_deg),Math.round(pose.view_range_m),MIN_VIEW_RANGE,MAX_VIEW_RANGE,label('مدى المخروط إلى الأمام','Forward cone range')],
  ];
  for(const [name,position,value,min,max,nameLabel] of sliders){
    const handle=$(`handle-${name}`);
    if(position) handle.setAttribute('transform',`translate(${pointText(position)})`);
    handle.setAttribute('aria-label',nameLabel);
    handle.setAttribute('aria-valuemin',min);handle.setAttribute('aria-valuemax',max);handle.setAttribute('aria-valuenow',value);
    handle.setAttribute('aria-valuetext',name==='range'?`${value} ${label('متر','metres')}`:`${value}°`);
  }
  $('fov-readout').value=`A ${displayAngle(c.azimuth_deg)}° · FOV ${Math.round(pose.horizontal_fov_deg)}° · ${Math.round(pose.view_range_m)} m`;
}

function toMap(east,north,t){return {x:east*t.scale+t.ox,y:-north*t.scale+t.oy};}
function fromMap(x,y,t){return {east:(x-t.ox)/t.scale,north:(t.oy-y)/t.scale};}
function canvasPoint(event,canvas){const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};}
function drawMapContours(ctx,w,h,transform){
  const labels=[];
  for(const {level,segments} of visibleContours()){
    ctx.beginPath();let tag;
    for(const [a,b] of segments){
      const p=toMap(a.east,a.north,transform),q=toMap(b.east,b.north,transform);
      ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
      if(!tag&&p.x>45&&p.x<w-53&&p.y>30&&p.y<h-36&&!labels.some(previous=>Math.hypot(previous.x-p.x,previous.y-p.y)<48)) tag=p;
    }
    ctx.strokeStyle='#ffffffb0';ctx.lineWidth=2.9;ctx.stroke();
    ctx.strokeStyle=level<0?'#173b64':'#514936';ctx.lineWidth=1.35;ctx.stroke();
    if(tag&&labels.length<10) labels.push({...tag,level});
  }
  ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.lineWidth=2.7;ctx.strokeStyle='#fff';ctx.fillStyle='#203446';
  for(const {x,y,level} of labels){
    const value=`${Math.round(level)} m`;
    ctx.strokeText(value,x,y-3);ctx.fillText(value,x,y-3);
  }
}

const worldDetailVisible=item=>Boolean(state.layers[item.layer])&&!(item.layer==='waves'&&state.layers.bathymetry);
function drawIslandPlan(ctx,transform,palette){
  ctx.save();
  for(const item of islandDetails.paths){
    if(!worldDetailVisible(item))continue;
    const {points,color,width,layer}=item;
    islandStroke(ctx,color,palette,layer==='weather'?.5:layer==='waves'?.63:.78);
    ctx.lineWidth=clamp(width*transform.scale,.55,9);
    ctx.beginPath();
    points.forEach((p,i)=>{const q=toMap(p.east,p.north,transform);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);});
    ctx.stroke();
  }
  for(const item of islandDetails.objects){
    if(!worldDetailVisible(item)||item.kind==='cloud'||item.kind==='steam'||item.kind==='smoke')continue;
    const p=toMap(item.east,item.north,transform);
    drawIslandObject(ctx,item,p.x,p.y,item.size*transform.scale,palette,true);
  }
  ctx.restore();
}

function project(world,camera,pitch,left,right,w,h){
  const a=radians(camera.azimuth_deg),p=radians(pitch),dx=world.east-camera.east,dy=world.north-camera.north,dz=world.height-camera.height;
  const rightVal=dx*Math.cos(a)-dy*Math.sin(a);
  const forward=dx*Math.sin(a)*Math.cos(p)+dy*Math.cos(a)*Math.cos(p)-dz*Math.sin(p);
  if(forward<5)return null;
  const up=dx*Math.sin(a)*Math.sin(p)+dy*Math.cos(a)*Math.sin(p)+dz*Math.cos(p);
  const min=-Math.tan(radians(left)),max=Math.tan(radians(right)),aspect=w/h,vertical=(max-min)/(2*aspect);
  return {x:(rightVal/forward-min)/(max-min)*w,y:(.5-up/forward/(2*vertical))*h,z:forward};
}
function drawIslandPerspective(faces,project,w,h){
  for(const path of islandDetails.paths){
    if(!worldDetailVisible(path))continue;
    const {points,color,width,layer}=path;
    const projected=points.map(project);
    for(let i=1;i<projected.length;i++){
      const a=projected[i-1],b=projected[i];
      if(!a||!b||Math.min(a.z,b.z)<120||Math.max(a.x,b.x)<0||Math.min(a.x,b.x)>w||Math.max(a.y,b.y)<0||Math.min(a.y,b.y)>h)continue;
      const z=(a.z+b.z)/2;
      faces.push({pts:[a,b],z:z-42,accent:color,line:clamp(w*width/z,.43,15),alpha:layer==='weather'?.42:layer==='waves'?.66:.81});
    }
  }
  for(const object of islandDetails.objects){
    if(!worldDetailVisible(object))continue;
    const p=project(object);
    if(!p||p.z<95)continue;
    const size=clamp(w*object.size/p.z,.35,object.layer==='weather'?h*.17:h*.11);
    if(p.x<-size*2||p.x>w+size*2||p.y<-size*2||p.y>h+size*2)continue;
    faces.push({object,p,size,z:p.z-(object.layer==='weather'?0:55)});
  }
}
function setTarget(preset){
  if((preset.marine||preset.id==='shelf')){
    zoom=Math.min(zoom,1);mapCenter={east:0,north:-250};
  }
  if(preset.group==='weather'){
    zoom=Math.min(zoom,1);mapCenter={east:0,north:0};
  }
  commit(s=>{
  const c=s.camera;if(c.anchor_mode==='camera_locked'){
    const dx=preset.east_m-c.east_m,dy=preset.north_m-c.north_m,dist=Math.hypot(dx,dy);
    if(dist<10||dist>12000)throw Error('Target distance outside range');c.horizontal_distance_m=dist;c.azimuth_deg=bearing(dx,dy);
  }else if(preset.focus){
    c.horizontal_distance_m=preset.focus;
    c.height_agl_m=Math.round(preset.focus*.64);
    c.view_range_m=Math.round(preset.focus*1.7);
    c.pitch_mode='aim_point';
  }
  s.target={id:preset.id,east_m:preset.east_m,north_m:preset.north_m};
  if(preset.marine||preset.id==='shelf')s.layers.bathymetry=true;
  if(preset.group==='weather'){
    s.layers.bathymetry=false;
    if(preset.height>0||preset.lift)s.layers.weather=true;
    if(preset.id==='ocean-surf')s.layers.waves=true;
  }
  c.locked_aim=null;
  });
}

function applyDialValue(name,value){
  const c=state.camera;
  if(name==='range'){
    const next=clamp(Math.round(value),MIN_VIEW_RANGE,MAX_VIEW_RANGE);
    if(next!==derive(state).view_range_m) commit(s=>{s.camera.view_range_m=next;});
  }else if(name==='A'){
    const next=displayAngle(value);
    if(next!==c.azimuth_deg) commit(s=>{s.camera.azimuth_deg=next;});
  }else{
    const key=name==='L'?'left_offset_deg':'right_offset_deg';
    const opposite=name==='L'?'right_offset_deg':'left_offset_deg';
    const next=clamp(Math.round(value),5,75);
    if(next!==c[key]) commit(s=>{
      s.camera[key]=next;
      if(s.camera.fov_mode==='symmetric') s.camera[opposite]=next;
    });
  }
}

function bindCompass(){
  compassTicks();
  const coordinates=event=>{
    const rect=$('compass').getBoundingClientRect();
    const x=(event.clientX-rect.left)*DIAL_SIZE/rect.width-DIAL_CENTER;
    const y=(event.clientY-rect.top)*DIAL_SIZE/rect.height-DIAL_CENTER;
    return {radius:Math.hypot(x,y),angle:bearing(x,-y)};
  };
  const dialValue=name=>({A:state.camera.azimuth_deg,L:state.camera.left_offset_deg,R:state.camera.right_offset_deg,range:derive(state).view_range_m})[name];
  for(const [id,name] of [['handle-center','A'],['handle-A','A'],['axis-grab','A'],['handle-L','L'],['handle-R','R'],['handle-range','range']]){
    const handle=$(id);
    handle.addEventListener('pointerdown',event=>{
      if(drag || event.button>0) return;
      event.preventDefault();
      const start=coordinates(event);
      handle.setPointerCapture(event.pointerId);
      drag={type:'compass',id,pointerId:event.pointerId,start,initial:dialValue(name),
        previous:start.radius>=12?start.angle:null,pendingCenter:id==='handle-center' && start.radius<12,rotation:0};
    });
    handle.addEventListener('pointermove',event=>{
      if(drag?.id!==id || drag.pointerId!==event.pointerId) return;
      const current=coordinates(event);
      if(name==='range'){
        applyDialValue(name,radiusRange(rangeRadius(drag.initial)+current.radius-drag.start.radius));
        return;
      }
      if(current.radius<12){drag.previous=null;return;}
      if(drag.pendingCenter){
        drag.initial=current.angle;drag.pendingCenter=false;
      }else if(drag.previous!==null){
        drag.rotation+=shortestTurn(drag.previous,current.angle);
      }
      drag.previous=current.angle;
      applyDialValue(name,drag.initial+(name==='L'?-1:1)*drag.rotation);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      handle.addEventListener(event,e=>{if(drag?.id===id && drag.pointerId===e.pointerId) drag=null;});
    }
    handle.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const sign=['ArrowRight','ArrowUp'].includes(event.key)?1:-1;
      const step=name==='range'?50:1;
      applyDialValue(name,dialValue(name)+sign*step*(event.shiftKey?10:1));
    });
  }
}

function bindMapDrag(){
  const pixelDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  map.addEventListener('pointerdown',event=>{
    if(drag || event.button>0) return;
    const point=canvasPoint(event,map),transform=mapTransform();
    const pose=derive(state),camera=toMap(pose.position.east_m,pose.position.north_m,transform);
    if($('map-tool').value==='pan') drag={type:'pan',center:{...mapCenter}};
    else {
      const tool=$('map-tool').value;
      const observerDistance=pixelDistance(point,camera);
      const rangeDistance=pixelDistance(point,mapRangeGrip(pose,transform));
      const tapRadius=16*map.width/map.getBoundingClientRect().width;
      if (rangeDistance<observerDistance && rangeDistance<tapRadius){
        drag={type:'map-range',camera,initial:pose.view_range_m,initialRadius:observerDistance};
      }else if(observerDistance<tapRadius){
        drag={type:'map-observer',camera};
      }else{
        const location=fromMap(point.x,point.y,transform);
        if(Math.abs(location.east)>LIMIT||Math.abs(location.north)>LIMIT) return;
        commit(s=>setCameraPoint(s,tool,location.east,location.north));
      }
    }
    if(drag){
      Object.assign(drag,{pointerId:event.pointerId,start:point,transform});
      map.setPointerCapture(event.pointerId);
    }
  });
  map.addEventListener('pointermove',event=>{
    if(!drag || drag.type==='compass' || drag.pointerId!==event.pointerId) return;
    const point=canvasPoint(event,map),dx=point.x-drag.start.x,dy=point.y-drag.start.y;
    if(drag.type==='pan'){
      mapCenter={east:drag.center.east-dx/drag.transform.scale,north:drag.center.north+dy/drag.transform.scale};
      schedule(true);
    }else if(drag.type==='map-range'){
      applyDialValue('range',drag.initial+(pixelDistance(drag.camera,point)-drag.initialRadius)/drag.transform.scale);
    }else if(drag.type==='map-observer' && Math.hypot(dx,dy)>=2){
      const location=fromMap(drag.camera.x+dx,drag.camera.y+dy,drag.transform);
      commit(s=>setCameraPoint(s,'observer',clamp(location.east,-LIMIT,LIMIT),clamp(location.north,-LIMIT,LIMIT)));
    }
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    map.addEventListener(event,e=>{if(drag?.type!=='compass' && drag?.pointerId===e.pointerId) drag=null;});
  }
}

const landStops=[0,140,530,890,1300];
function terrainColor(height,shade,east,north){
  const treatment=shade*palette.shade;
  const material=worldMaterial(east,north,height,true);
  if(height<0){
    const depth=Math.min(1,-height/2300);
    const bottom=state.layers.bathymetry?mixColor(palette.water,palette.deep,depth**.72,treatment):palette.water;
    const tinted=material?islandTint(bottom,material,palette,treatment):bottom;
    return state.layers.bathymetry?tinted:mixColor(bottom,tinted,Math.max(.08,1+height/128)**.68);
  }
  const index=landStops.findIndex(stop=>stop>height);
  const upper=index<0?landStops.length-1:index,lower=upper-1;
  const blend=Math.min(1,(height-landStops[lower])/(landStops[upper]-landStops[lower]));
  const color=mixColor(palette.colors[lower],palette.colors[upper],blend,treatment);
  return material?islandTint(color,material,palette,treatment*.75):color;
}

function visibleContours(){
  return contourLines.filter(line=>line.segments.length&&(line.level>=0||state.layers.bathymetry));
}

function mapTransform(){
  const {position}=derive(state);
  const fit=Math.max(LIMIT,Math.abs(position.east_m)+400,Math.abs(position.north_m)+400);
  const scale=Math.min(map.width,map.height)*zoom/(2*fit);
  return {scale,ox:map.width/2-mapCenter.east*scale,oy:map.height/2+mapCenter.north*scale};
}

function mapRangeGrip(pose,transform){
  const angle=radians(state.camera.azimuth_deg);
  return toMap(pose.position.east_m+pose.view_range_m*Math.sin(angle),pose.position.north_m+pose.view_range_m*Math.cos(angle),transform);
}

function drawMap(pose){
  const ctx=mapCtx,{width:w,height:h}=map,transform=mapTransform(),{steps:n,vertices}=mapGrid;
  ctx.save();ctx.direction='ltr';
  ctx.fillStyle=palette.water;ctx.fillRect(0,0,w,h);
  for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    const index=row*(n+1)+col,point=vertices[index];
    if(point.height<-130&&!state.layers.bathymetry)continue;
    const a=toMap(point.east,point.north,transform),far=vertices[index+n+2],b=toMap(far.east,far.north,transform);
    if(a.x>=w||a.y>=h||b.x<=0||b.y<=0)continue;
    ctx.fillStyle=terrainColor(point.height,mapShades[index],point.east,point.north);
    ctx.fillRect(a.x,a.y,b.x-a.x+.85,b.y-a.y+.85);
  }
  drawIslandPlan(ctx,transform,palette);
  waterways.forEach((route,index)=>{
    ctx.beginPath();
    route.forEach((point,i)=>{const p=toMap(point.east,point.north,transform);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});
    ctx.lineWidth=index?1.55:2.6;ctx.strokeStyle=palette.deep;ctx.stroke();
  });
  if(state.layers.contours)drawMapContours(ctx,w,h,transform);
  const camera=toMap(pose.position.east_m,pose.position.north_m,transform),aim=toMap(pose.aim.east_m,pose.aim.north_m,transform);
  ctx.beginPath();ctx.moveTo(camera.x,camera.y);
  for(let i=0;i<=48;i++){
    const angle=radians(pose.left_azimuth_deg+i*pose.horizontal_fov_deg/48);
    const far=toMap(pose.position.east_m+pose.view_range_m*Math.sin(angle),pose.position.north_m+pose.view_range_m*Math.cos(angle),transform);
    ctx.lineTo(far.x,far.y);
  }
  ctx.closePath();ctx.fillStyle='#75e0e94b';ctx.fill();ctx.strokeStyle='#075b75';ctx.lineWidth=2;ctx.stroke();
  const range=mapRangeGrip(pose,transform);
  ctx.beginPath();ctx.moveTo(camera.x,camera.y);ctx.lineTo(range.x,range.y);
  ctx.setLineDash([7,4]);ctx.stroke();ctx.setLineDash([]);
  ctx.font='bold 11px system-ui';ctx.textAlign='center';
  for(const [point,color,letter] of [[camera,'#17343b','C'],[aim,'#ae5018','T'],[range,'#6b4385','']]){
    ctx.beginPath();ctx.arc(point.x,point.y,letter?9:5,0,2*Math.PI);
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.stroke();
    ctx.fillStyle='#fff';ctx.fillText(letter,point.x,point.y+4);
  }
  ctx.fillStyle='#153f4d';ctx.textAlign='left';ctx.fillText('N ↑',13,23);
  const scale=10**Math.floor(Math.log10(130/transform.scale));
  ctx.fillRect(13,h-19,scale*transform.scale,3);ctx.fillText(`${scale} m`,13,h-25);
  ctx.restore();
}

function clipBehindAim(points,distance){
  const vertices=[];
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],from=distance(a),to=distance(b);
    if(from>=0)vertices.push(a);
    if((from<0)!==(to<0)){
      const t=from/(from-to);
      vertices.push({east:a.east+(b.east-a.east)*t,north:a.north+(b.north-a.north)*t,height:a.height+(b.height-a.height)*t});
    }
  }
  return vertices;
}

function drawPreview(pose){
  const ctx=viewCtx,{width:w,height:h}=view,c=state.camera;
  ctx.save();
  const background=ctx.createLinearGradient(0,0,0,h);
  background.addColorStop(0,palette.sky);background.addColorStop(1,palette.water);
  ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
  if(pose.camera_elevation_m===null||pose.effective_pitch_down_deg===null){
    $('view-state').textContent=label('حرّك نقطة الوقوف أو التصويب داخل نطاق الجزيرة.','Move the observer or aim within the island extent.');
    ctx.restore();
    return;
  }
  const heading=radians(c.azimuth_deg),sine=Math.sin(heading),cosine=Math.cos(heading);
  const camera={east:pose.position.east_m,north:pose.position.north_m,height:pose.camera_elevation_m,azimuth_deg:c.azimuth_deg};
  if(!cutaway&&!state.layers.bathymetry){
    const fov=(Math.tan(radians(c.left_offset_deg))+Math.tan(radians(c.right_offset_deg)))*h/w;
    const horizon=clamp(h*(.5-Math.tan(radians(pose.effective_pitch_down_deg))/fov),0,h);
    if(horizon<h){
      const sea=ctx.createLinearGradient(0,horizon,0,h);
      sea.addColorStop(0,mixColor(palette.water,palette.sky,.42));
      sea.addColorStop(1,mixColor(palette.water,palette.deep,.18));
      ctx.fillStyle=sea;ctx.fillRect(0,horizon,w,h-horizon);
    }
  }
  const distance=point=>(point.east-pose.aim.east_m)*sine+(point.north-pose.aim.north_m)*cosine;
  const toScreen=point=>project(point,camera,pose.effective_pitch_down_deg,c.left_offset_deg,c.right_offset_deg,w,h);
  const faces=[];
  function addSurface(points,color){
    if(points.length<3) return;
    const pts=points.map(toScreen);
    if(pts.some(p=>!p)||pts.every(p=>p.x<0)||pts.every(p=>p.x>w)||pts.every(p=>p.y<0)||pts.every(p=>p.y>h))return;
    const depth=pts.reduce((sum,p)=>sum+p.z,0)/pts.length;
    faces.push({pts,z:depth,color});
  }
  const displaySurface=point=>state.layers.bathymetry||point.height>=0?point:{...point,height:0};
  const {steps:n,vertices}=grid;
  for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    const i=row*(n+1)+col;
    for(const indices of [[i,i+1,i+n+2],[i,i+n+2,i+n+1]]){
      const [a,b,d]=indices.map(index=>vertices[index]);
      if(!state.layers.bathymetry&&Math.max(a.height,b.height,d.height)<-125)continue;
      const shade=indices.reduce((sum,index)=>sum+gridShades[index],0)/3,height=(a.height+b.height+d.height)/3;
      const terrain=terrainColor(height,shade,(a.east+b.east+d.east)/3,(a.north+b.north+d.north)/3);
      const shape=[a,b,d].map(displaySurface);
      addSurface(cutaway?clipBehindAim(shape,distance):shape,terrain);
    }
  }
  if(cutaway){
    const edge=offset=>({east:pose.aim.east_m+offset*cosine,north:pose.aim.north_m-offset*sine});
    for(let offset=-LIMIT*2;offset<LIMIT*2;offset+=85){
      const a=edge(offset),b=edge(offset+85);
      if([a,b].some(p=>Math.abs(p.east)>LIMIT||Math.abs(p.north)>LIMIT))continue;
      const first=displaySurface({...a,height:elevation(a.east,a.north)});
      const second=displaySurface({...b,height:elevation(b.east,b.north)});
      if(!state.layers.bathymetry&&first.height<=0&&second.height<=0)continue;
      const base=Math.min(first.height,second.height,0)-620;
      addSurface([first,second,{...b,height:base},{...a,height:base}],mixColor('#885e45','#bf8d65',clamp((first.height+second.height)/3000,.12,.75)));
    }
  }
  const visiblePoint=point=>!cutaway||distance(point)>=0?toScreen(point):null;
  drawIslandPerspective(faces,visiblePoint,w,h);
  waterways.forEach((route,index)=>{
    const projected=route.map(point=>visiblePoint({...point,height:point.height+18}));
    for(let i=1;i<projected.length;i++){
      const a=projected[i-1],b=projected[i];
      if(a&&b)faces.push({pts:[a,b],z:(a.z+b.z)/2-45,color:palette.deep,line:index?1.35:2.3});
    }
  });
  faces.sort((a,b)=>b.z-a.z);
  for(const face of faces){
    if(face.object){
      drawIslandObject(ctx,face.object,face.p.x,face.p.y,face.size,palette);
      continue;
    }
    ctx.beginPath();face.pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
    if(face.line){
      if(face.accent)islandStroke(ctx,face.accent,palette,face.alpha);
      else ctx.strokeStyle=face.color;
      ctx.lineWidth=face.line;ctx.stroke();ctx.globalAlpha=1;
    }else{
      ctx.closePath();ctx.fillStyle=face.color;ctx.fill();
      ctx.strokeStyle=face.color;ctx.lineWidth=.56;ctx.stroke();
    }
  }
  const aim=toScreen({east:pose.aim.east_m,north:pose.aim.north_m,height:pose.aim_elevation_m+20});
  if(aim&&aim.x>0&&aim.x<w&&aim.y>0&&aim.y<h){
    ctx.beginPath();ctx.arc(aim.x,aim.y,6,0,2*Math.PI);
    ctx.fillStyle='#d27536';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
  }
  $('view-state').textContent=cutaway?label('وجه قطع توضيحي عند نقطة التصويب.','Illustrative cut face at the aim point.'):
    label('المنظور يتغيّر مع موضع الكاميرا والارتفاع والميل.','The perspective follows the camera position, height and tilt.');
  ctx.restore();
}

const headings=[['الشمال','north'],['الشمال الشرقي','northeast'],['الشرق','east'],['الجنوب الشرقي','southeast'],
  ['الجنوب','south'],['الجنوب الغربي','southwest'],['الغرب','west'],['الشمال الغربي','northwest']];

function schedule(mapOnly=false){
  viewPending||=!mapOnly;
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{
    scheduled=false;
    const pose=currentPose();
    drawMap(pose);
    if(viewPending)drawPreview(pose);
    viewPending=false;
    $('loading-state').hidden=true;
  });
}

function sync(){
  const c=state.camera,pose=currentPose();
  for(const [id,key] of cameraInputs) $(id).value=c[key];
  $('fov-mode').value=c.fov_mode;$('anchor').value=c.anchor_mode;$('pitch-mode').value=c.pitch_mode;
  $('manual-pitch').hidden=c.pitch_mode!=='manual';
  const directions=viewpointDirections(c.azimuth_deg);
  const from=label(...headings[Math.round(directions.observer_bearing_from_aim_deg/45)%8]);
  const toward=label(...headings[Math.round(c.azimuth_deg/45)%8]);
  const side=$('observer-side');
  side.value=[...side.options].find(option=>OBSERVER_SIDES[option.value]===directions.observer_bearing_from_aim_deg)?.value??'';
  $('viewpoint-direction').textContent=label(`من ${from} نحو ${toward} · ${displayAngle(c.azimuth_deg)}°`,
    `From the ${from}, facing ${toward} · ${displayAngle(c.azimuth_deg)}°`);
  $('camera-hint').textContent=c.anchor_mode==='target_locked'?
    label('ثبّت التصويب وحرّك نقطة الوقوف.','Keep the aim fixed as the observer moves.'):
    label('ثبّت نقطة الوقوف وغيّر التصويب.','Keep the observer fixed as the aim moves.');
  const tilt=pose.effective_pitch_down_deg;
  const angle=tilt===null?label('الميل يُضبط بعد اختيار موضع صالح','Set tilt after choosing a valid location'):
    label(`الميل ${Math.abs(tilt).toFixed(1)}° ${tilt<0?'لأعلى':'لأسفل'}`,`tilt ${Math.abs(tilt).toFixed(1)}° ${tilt<0?'up':'down'}`);
  $('tilt-readout').value=angle;
  const distance=Math.round(c.horizontal_distance_m),range=Math.round(pose.view_range_m),fov=Math.round(pose.horizontal_fov_deg);
  $('camera-example').textContent=label(
    `ارسم الظاهرة من جهة ${from}، على بُعد أفقي ${distance} م من نقطة التصويب وارتفاع ${c.height_agl_m} م فوق الأرض. اتجاه النظر ${displayAngle(c.azimuth_deg)}°، ${angle}، مجال الرؤية ${fov}° ومداه الأمامي ${range} م.`,
    `Draw the landform from the ${from}, ${distance} m horizontally from the aim and ${c.height_agl_m} m above ground. Use heading ${displayAngle(c.azimuth_deg)}°, ${angle}, a ${fov}° field of view and a ${range} m forward range.`);
  $('target-preset').value=state.target.id==='custom'?'':state.target.id;
  surface.querySelectorAll('[data-layer]').forEach(input=>{input.checked=state.layers[input.dataset.layer];});
  $('preview-cutaway').setAttribute('aria-pressed',String(cutaway));
  compass(pose);schedule();
}

function fillTargets(){
  const select=$('target-preset');
  select.replaceChildren();
  const custom=document.createElement('option');custom.value='';custom.disabled=true;
  custom.textContent=label('موضع من الخريطة','Point picked on the map');select.append(custom);
  const groups=new Map();
  for(const target of availableTargets()){
    if(!groups.has(target.group)){
      const group=document.createElement('optgroup');group.label=label(...WORLD_GROUPS[target.group]);
      groups.set(target.group,group);select.append(group);
    }
    const option=document.createElement('option');option.value=target.id;option.textContent=label(target.ar,target.en);
    groups.get(target.group).append(option);
  }
}

const representationSubjects={
  'scientific-2d':['كثبان هلالية ومكافئة','Barchan and parabolic dunes'],
  panorama:['البيئة الساحلية','Coastal environment'],
  'plan-view':['دلتا نهرية وتفرّعاتها','River delta and distributaries'],
  'block-diagram':['مخروط بركاني وحواف الكتلة','Volcanic cone and exposed block sides'],
  cutaway:['كارست وكهوف تحت السطح','Karst caves and the surface above them'],
  'process-sequence':['انعطاف نهري ← قطع العنق ← بحيرة هلالية','Meander bend → neck cutoff → oxbow lake'],
  'shaded-relief':['وادي جليدي وظلال المنحدرات','Glacial trough and illuminated slopes'],
  'annotated-panorama':['وادٍ نهري مع خطوط إشارة للمعالم','River valley with feature labels'],
};

function exampleCard(src,title,description){
  const figure=document.createElement('figure');figure.className='example-card';
  const image=document.createElement('img');image.src=src;image.alt=title;image.loading='lazy';
  const caption=document.createElement('figcaption'),heading=document.createElement('strong'),detail=document.createElement('small');
  heading.textContent=title;detail.textContent=description;
  caption.append(heading,detail);figure.append(image,caption);
  return figure;
}

function fillExamples(){
  const catalog=globalThis.SGI_STYLE_CATALOG,styles=$('style-preview'),representations=$('representation-options');
  const imageUrl=example=>example.preview_data??`../${example.thumbnail}`;
  styles.replaceChildren();representations.replaceChildren();
  for(const profile of catalog.profiles){
    const example=catalog.examples.find(entry=>entry.style_id===profile.id&&(profile.id!=='adjustable-realism'||entry.realism_level===60));
    if(example)styles.append(exampleCard(imageUrl(example),label(profile.name_ar,profile.name_en),label(profile.use_ar??'',profile.use_en??'')));
  }
  const levels=document.createElement('details');levels.className='realism-levels';
  const summary=document.createElement('summary');summary.textContent=label('درجات الواقعية المتدرّجة','Adjustable realism levels');
  const choices=document.createElement('div');choices.className='example-grid';
  for(const example of catalog.examples.filter(entry=>entry.realism_level).sort((a,b)=>a.realism_level-b.realism_level)){
    choices.append(exampleCard(imageUrl(example),`${example.realism_level}%`,''));
  }
  levels.append(summary,choices);styles.append(levels);
  for(const [mode,info] of Object.entries(REPRESENTATION_INFO)){
    const src=globalThis.SGI_REPRESENTATION_PREVIEWS?.[mode]??`../references/representations/${mode}.webp`;
    const card=exampleCard(src,info[language],label(...representationSubjects[mode]));
    card.dataset.representation=mode;
    card.id=`example-${mode}`;
    representations.append(card);
  }
}

const cameraInputs=[['azimuth','azimuth_deg'],['left','left_offset_deg'],['right','right_offset_deg'],['range-number','view_range_m'],
  ['distance','horizontal_distance_m'],['distance-number','horizontal_distance_m'],['height','height_agl_m'],['height-number','height_agl_m'],
  ['pitch','pitch_down_deg'],['pitch-number','pitch_down_deg']];
for(const [id,key] of cameraInputs){
  const input=$(id);
  input.addEventListener(input.type==='range'?'input':'change',()=>{
    if(!Number.isFinite(input.valueAsNumber)){sync();return;}
    if(key==='azimuth_deg')applyDialValue('A',input.valueAsNumber);
    else if(key==='left_offset_deg'||key==='right_offset_deg')applyDialValue(key==='left_offset_deg'?'L':'R',input.valueAsNumber);
    else commit(next=>{next.camera[key]=input.valueAsNumber;});
  });
}
$('observer-side').addEventListener('change',event=>commit(next=>setObserverSide(next,event.target.value)));
$('target-preset').addEventListener('change',event=>{
  const target=availableTargets().find(item=>item.id===event.target.value);
  if(target)setTarget(target);
});
$('pitch-mode').addEventListener('change',event=>commit(next=>{next.camera.pitch_mode=event.target.value;}));
$('anchor').addEventListener('change',event=>commit(next=>setAnchorMode(next,event.target.value)));
$('fov-mode').addEventListener('change',event=>commit(next=>setFovMode(next,event.target.value)));
$('preview-cutaway').addEventListener('click',()=>{cutaway=!cutaway;sync();});
$('map-home').addEventListener('click',()=>{mapCenter={east:0,north:0};zoom=1;schedule(true);});
$('world-overview').addEventListener('click',()=>{
  state=clone(DEFAULT);mapCenter={east:0,north:0};zoom=1;cutaway=false;sync();
});
surface.querySelectorAll('[data-layer]').forEach(input=>input.addEventListener('change',()=>{
  commit(next=>{next.layers[input.dataset.layer]=input.checked;});
}));
map.addEventListener('wheel',event=>{
  event.preventDefault();
  if(!drag){zoom=clamp(zoom*(event.deltaY<0?1.15:1/1.15),.7,4);schedule(true);}
},{passive:false});
$('language').addEventListener('click',()=>{
  language=language==='ar'?'en':'ar';
  surface.lang=language;surface.dir=language==='ar'?'rtl':'ltr';
  surface.querySelectorAll('[data-ar]').forEach(element=>{element.textContent=element.dataset[language];});
  $('language').textContent=language==='ar'?'English':'العربية';
  fillTargets();fillExamples();sync();
});
fillTargets();fillExamples();bindCompass();bindMapDrag();sync();
if(typeof location!=='undefined'&&location.hash.startsWith('#example-')){
  document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'});
}

})();
