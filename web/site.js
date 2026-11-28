(() => {
  "use strict";

  const i18n = window.SGI || { language: document.documentElement.lang, text: (value) => value };
  const isEnglish = () => i18n.language === "en";

  const normalise = (value) => value
    .normalize("NFKC")
    .toLocaleLowerCase("ar")
    .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();

  /* ── Theme toggle (follows modern-web-guidance dark-mode-toggle) ── */
  const SCHEME_KEY = "sgi-color-scheme";
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const systemDarkQuery = window.matchMedia?.("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(SCHEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function getRenderedScheme() {
    const stored = getStoredScheme();
    if (stored) return stored;
    return systemDarkQuery?.matches ? "dark" : "light";
  }

  function syncThemeUI() {
    if (!themeMeta) return;
    const stored = getStoredScheme();
    themeMeta.content = stored ?? "light dark";
    if (themeToggle) {
      const rendered = getRenderedScheme();
      const target = rendered === "dark" ? "light" : "dark";
      themeToggle.setAttribute(
        "aria-label",
        isEnglish()
          ? (target === "dark" ? "Dark — switch color theme" : "Light — switch color theme")
          : (target === "dark" ? "داكن — تبديل مظهر الصفحة" : "فاتح — تبديل مظهر الصفحة")
      );
      themeToggle.hidden = false;
    }
  }

  if (themeToggle && themeMeta) {
    themeToggle.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      const systemScheme = systemDarkQuery?.matches ? "dark" : "light";
      try {
        if (target !== systemScheme) localStorage.setItem(SCHEME_KEY, target);
        else localStorage.removeItem(SCHEME_KEY);
      } catch {
        // Apply immediately for this session even if storage is blocked.
      }
      themeMeta.content = target !== systemScheme ? target : "light dark";
      syncThemeUI();
    });

    systemDarkQuery?.addEventListener("change", () => {
      if (!getStoredScheme()) syncThemeUI();
    });

    window.addEventListener("storage", (event) => {
      if (event.key === SCHEME_KEY) syncThemeUI();
    });

    syncThemeUI();
  }

  /* ── Gallery filtering & bilingual search ── */
  const cards = Array.from(document.querySelectorAll(".gallery-card[data-id]"));
  const works = cards.map((card) => ({
    card,
    id: card.dataset.id,
    category: card.dataset.category,
    link: card.querySelector("a[data-gallery]"),
    image: card.querySelector("img"),
    title: card.querySelector("h3")?.textContent.trim() || "",
    description: card.querySelector(".card-body p")?.textContent.trim() || "",
    categoryTitle: card.querySelector(".card-category")?.textContent.trim() || "",
    searchText: normalise(`${card.textContent} ${card.dataset.keywords || ""}`),
  }));
  const workById = new Map(works.map((work) => [work.id, work]));
  const search = document.getElementById("gallery-search");
  const filters = Array.from(document.querySelectorAll("button[data-filter]"));
  const count = document.getElementById("gallery-count");
  const empty = document.getElementById("gallery-empty");
  const mediaNote = document.getElementById("gallery-media-note");
  let activeFilter = "all";

  function handleMissingImage(image, link, note) {
    if (!image || !link) return;
    const hideMissingImage = () => {
      link.hidden = true;
      link.removeAttribute("href");
      if (note) note.hidden = false;
    };
    image.addEventListener("error", hideMissingImage, { once: true });
    if (image.complete && !image.naturalWidth) hideMissingImage();
  }

  const heroLink = document.querySelector(".hero-image-link");
  handleMissingImage(heroLink?.querySelector("img"), heroLink, document.getElementById("hero-media-note"));
  works.forEach((work) => {
    work.previewUrl = work.link?.href;
    handleMissingImage(work.image, work.link, mediaNote);
  });

  function refreshWorks() {
    works.forEach((work) => {
      work.title = work.card.querySelector("h3")?.textContent.trim() || "";
      work.description = work.card.querySelector(".card-body p")?.textContent.trim() || "";
      work.categoryTitle = work.card.querySelector(".card-category")?.textContent.trim() || "";
      work.generator = work.card.querySelector(".generator-credit")?.textContent.trim() || "";
      const fields = [work.title, work.description, work.categoryTitle, work.generator];
      work.searchText = normalise(fields.flatMap((value) => [
        i18n.text(value, "ar"), i18n.text(value, "en"),
      ]).join(" ") + " " + (work.card.dataset.keywords || ""));
    });
  }
  refreshWorks();

  function updateGallery() {
    const words = normalise(search?.value || "").split(" ").filter(Boolean);
    let visibleCount = 0;

    works.forEach((work) => {
      const matchesCategory = activeFilter === "all" || work.category === activeFilter;
      const matchesSearch = words.every((word) => work.searchText.includes(word));
      work.card.hidden = !(matchesCategory && matchesSearch);
      if (!work.card.hidden) visibleCount += 1;
    });

    filters.forEach((button) => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (count) {
      const digits = new Intl.NumberFormat(isEnglish() ? "en" : "ar-EG");
      count.textContent = isEnglish()
        ? `Showing ${digits.format(visibleCount)} of ${digits.format(works.length)} works`
        : `عرض ${digits.format(visibleCount)} من ${digits.format(works.length)} عملًا`;
    }
    if (empty) empty.hidden = visibleCount !== 0;
  }

  if (works.length) {
    search?.addEventListener("input", updateGallery);
    filters.forEach((button) => button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      updateGallery();
    }));
    document.getElementById("reset-gallery")?.addEventListener("click", () => {
      activeFilter = "all";
      if (search) search.value = "";
      updateGallery();
      search?.focus({ preventScroll: true });
    });
    updateGallery();
    const toolbar = document.getElementById("gallery-tools");
    if (toolbar) toolbar.hidden = false;
    if (count) count.hidden = false;
  }

  /* ── Native top-layer gallery dialog (closedby="any" + pointer fallback + exit animation fallback) ── */
  const dialog = document.getElementById("gallery-dialog");
  const dialogImage = document.getElementById("dialog-image");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDescription = document.getElementById("dialog-description");
  const dialogGenerator = document.getElementById("dialog-generator");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogPosition = document.getElementById("dialog-position");
  const dialogOriginal = document.getElementById("dialog-original");
  const dialogMediaNote = document.getElementById("dialog-media-note");
  const closeButton = document.getElementById("dialog-close");
  const previousButton = document.getElementById("dialog-prev");
  const nextButton = document.getElementById("dialog-next");
  let refreshOpenDialog = () => {};

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(element) {
    if (!element?.open) return;
    if (!supportsTopLayerExit() && !element.hasAttribute("data-closing")) {
      element.setAttribute("data-closing", "");
      const animations = element.getAnimations?.({ subtree: true }) || [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((anim) => anim.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!element.hasAttribute("data-closing")) return;
      element.removeAttribute("data-closing");
    }
    element.close();
  }

  if (dialog && typeof dialog.showModal === "function" && dialogImage &&
      dialogTitle && dialogDescription && dialogCategory && dialogPosition &&
      dialogOriginal && dialogMediaNote && closeButton && previousButton && nextButton) {
    let sequence = [];
    let currentIndex = 0;

    dialogImage.addEventListener("load", () => {
      dialogImage.hidden = false;
      dialogMediaNote.hidden = true;
      dialogOriginal.href = dialogImage.src;
      dialogOriginal.hidden = false;
    });
    dialogImage.addEventListener("error", () => {
      dialogImage.hidden = true;
      dialogImage.removeAttribute("src");
      dialogOriginal.hidden = true;
      dialogOriginal.removeAttribute("href");
      dialogMediaNote.hidden = false;
    });

    function showWork(index) {
      currentIndex = (index + sequence.length) % sequence.length;
      const work = sequence[currentIndex];
      dialogTitle.textContent = work.title;
      dialogDescription.textContent = work.description;
      if (dialogGenerator) dialogGenerator.textContent = work.generator;
      dialogCategory.textContent = work.categoryTitle;
      dialogPosition.textContent = `${currentIndex + 1} / ${sequence.length}`;
      dialogImage.alt = work.image?.alt || work.title;
      const needsLoad = dialogImage.src !== work.previewUrl || !dialogImage.complete || !dialogImage.naturalWidth;
      if (needsLoad) {
        dialogImage.hidden = true;
        dialogMediaNote.hidden = true;
        dialogOriginal.hidden = true;
        dialogOriginal.removeAttribute("href");
        dialogImage.src = work.previewUrl;
      }
      previousButton.disabled = sequence.length < 2;
      nextButton.disabled = sequence.length < 2;
    }
    refreshOpenDialog = () => { if (dialog.open && sequence.length) showWork(currentIndex); };

    document.querySelectorAll("a[data-gallery]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
            event.ctrlKey || event.shiftKey || event.altKey) return;
        const work = workById.get(link.dataset.gallery);
        if (!work?.link?.hasAttribute("href")) return;

        sequence = works.filter((item) => !item.card.hidden && item.link?.hasAttribute("href"));
        if (!sequence.includes(work)) sequence = works.filter((item) => item.link?.hasAttribute("href"));
        dialog.removeAttribute("data-closing");
        showWork(sequence.indexOf(work));
        try {
          dialog.showModal();
        } catch {
          return;
        }
        event.preventDefault();
      });
    });

    closeButton.addEventListener("click", () => closeTopLayer(dialog));
    previousButton.addEventListener("click", () => showWork(currentIndex - 1));
    nextButton.addEventListener("click", () => showWork(currentIndex + 1));

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const nextKey = isEnglish() ? "ArrowRight" : "ArrowLeft";
        showWork(currentIndex + (event.key === nextKey ? 1 : -1));
      }
    });

    // Pointer-based light-dismiss fallback when closedby="any" is unsupported (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return event.clientX < rect.left || event.clientX > rect.right ||
               event.clientY < rect.top || event.clientY > rect.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = event.target === dialog && outside(event);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && event.target === dialog && outside(event)) {
          closeTopLayer(dialog);
        }
        pressedOutside = false;
      });
    }
  }

  /* ── Starter prompts & Invoker Commands copy button ── */
  const copyButton = document.getElementById("copy-prompt");
  const copyLabel = copyButton?.querySelector(".copy-label");
  const prompt = document.getElementById("starter-prompt");
  const copyStatus = document.getElementById("copy-status");
  const promptOperation = document.getElementById("prompt-operation");
  const prompts = {
    create: {
      ar: "استخدم مهارة scientific-geomorphology-illustration لإنشاء مشهد جديد عن [الموضوع أو المكان]. أريد توضيح [الظواهر والعلاقات السببية]. المقاس المطلوب [مقاس للشاشة مثل 4K UHD أو للطباعة مثل A4 أو أبعاد مخصصة]. راجع دعم أداة الصور لهذا المقاس قبل الرسم، وناقش معي ما ينقص عن طريقة العرض والكاميرا وحدود المنطقة. لا تضف مسميات إلا إذا طلبتها.",
      en: "Use scientific-geomorphology-illustration to create a new scene about [subject or place], showing [features and causal relationships]. The target is [screen format like 4K UHD, print format like A4, or custom dimensions]. Check the active image tool's size support before drawing and discuss unresolved presentation, camera, and geographic scope. Add labels only if requested.",
    },
    edit: {
      ar: "استخدم الصورة أو الخريطة المرفقة أصلًا للتحرير. عدّل [المحتوى المطلوب] داخل [نطاق التعديل]. احتفظ ببقية العناصر والكاميرا والمنظور والمقاس والهوامش والنصوص والأسلوب، ولا تضف تغييرات أو مسميات غير مطلوبة.",
      en: "Use the attached image or map as the edit target. Change [requested content] within [edit scope]. Preserve the remaining entities, camera, projection, canvas dimensions, margins, labels, and style. Do not add unrelated changes or unrequested labels.",
    },
    style: {
      ar: "طبّق أسلوب [الأسلوب المطلوب] على الصورة المرفقة. احتفظ بالمحتوى والهندسة والكاميرا والتأطير والمقاس.",
      en: "Apply [requested style] to the attached image. Preserve the content, geometry, camera, framing, and canvas size.",
    },
    camera: {
      ar: "استخدم الصورة المرفقة أصلًا للتحرير. أريد تغيير الكاميرا فقط إلى [الموضع والارتفاع والزاوية]. احتفظ بنفس المشهد والعناصر ومواقعها وعلاقاتها والمقاس والأسلوب، واسمح بالحجب الطبيعي. أحتاج ظهور [الجزء المطلوب، إن وُجد]. ناقش معي فقط تفاصيل الكاميرا غير المحسومة.",
      en: "Use the attached image as the edit target. Change the camera only to [position, height, and angle]. Preserve the same scene, entity locations and relationships, canvas, and style; allow natural occlusion. I need [required visible part, if any] to be shown. Ask only about unresolved camera details.",
    },
    compound: {
      ar: "استخدم الصورة المرفقة أصلًا للتحرير. غيّر فقط [التعديلات المطلوبة]، واحتفظ ببقية قيود المشهد والتصدير. تحقّق من قدرة الأداة ثم افحص الصورة الناتجة.",
      en: "Use the attached image as the edit target. Apply only [requested changes] and retain the other scene and output constraints. Check the tool's capabilities and inspect the resulting image.",
    },
    atlas: {
      ar: "استخدم مهارة scientific-geomorphology-illustration وأداة scripts/draw_terrain_section.py مع نموذج الارتفاع المحلي [local.tif] بين النقطتين A وB لإعداد مسقط وقطاع متطابقين، ثم حوّلهما إلى رسم علمي ثنائي الأبعاد نظيف دون مسميات غير مطلوبة.",
      en: "Use scientific-geomorphology-illustration and scripts/draw_terrain_section.py on my local projected DEM [local.tif] between endpoints A and B to prepare a registered plan and cross-section guide, then translate it into a clean 2D scientific illustration with no unrequested labels.",
    },
  };

  function defaultCopyStatus() {
    return isEnglish()
      ? "Choose the operation, then customize the brackets."
      : "اختر نوع المهمة، ثم عدّل ما بين الأقواس.";
  }

  function updatePrompt() {
    if (!prompt) return;
    const selected = prompts[promptOperation?.value] || prompts.camera;
    prompt.textContent = selected[isEnglish() ? "en" : "ar"];
    if (copyStatus) copyStatus.textContent = defaultCopyStatus();
  }
  promptOperation?.addEventListener("change", updatePrompt);
  updatePrompt();

  const copyTimers = new WeakMap();
  let lastCopyAnnouncement = "";

  function reportCopy(button, ok) {
    window.clearTimeout(copyTimers.get(button));
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    let message = ok
      ? (isEnglish() ? "Request copied." : "تم نسخ الطلب.")
      : (isEnglish() ? "Copy failed. Text selected for manual copy." : "لم يتأكد النسخ التلقائي. حُدّد الطلب للنسخ اليدوي.");
    if (message === lastCopyAnnouncement) message += "\u00A0";
    lastCopyAnnouncement = message;

    if (copyLabel) {
      copyLabel.textContent = ok
        ? (isEnglish() ? "Copied" : "تم النسخ")
        : (isEnglish() ? "Copy request" : "نسخ الطلب");
    }
    if (copyStatus) {
      copyStatus.textContent = "";
      requestAnimationFrame(() => { copyStatus.textContent = message; });
    }
    void button.offsetWidth;
    button.setAttribute(ok ? "data-copied" : "data-failed", "");

    copyTimers.set(button, window.setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      if (copyLabel) copyLabel.textContent = isEnglish() ? "Copy request" : "نسخ الطلب";
      if (copyStatus) copyStatus.textContent = defaultCopyStatus();
    }, 2400));
  }

  async function copyStarterPrompt(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      if (!document.hasFocus() || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error("Clipboard timed out")), 2000)),
      ]);
      reportCopy(button, true);
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(target);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      reportCopy(button, false);
    }
  }

  if (copyButton && prompt && copyStatus) {
    copyButton.hidden = false;
    if ("CommandEvent" in window) {
      document.addEventListener("command", (event) => {
        if (event.command === "--copy" && event.source === copyButton && event.target === prompt) {
          copyStarterPrompt(copyButton, prompt);
        }
      }, true);
    } else {
      copyButton.addEventListener("click", (event) => {
        if (event.defaultPrevented) return;
        copyStarterPrompt(copyButton, prompt);
      });
    }
  }

  function updateDirectionControls() {
    if (previousButton) previousButton.textContent = isEnglish() ? "←" : "→";
    if (nextButton) nextButton.textContent = isEnglish() ? "→" : "←";
  }
  updateDirectionControls();

  document.addEventListener("site:languagechange", () => {
    refreshWorks();
    updateGallery();
    updatePrompt();
    if (copyLabel) copyLabel.textContent = isEnglish() ? "Copy request" : "نسخ الطلب";
    updateDirectionControls();
    refreshOpenDialog();
    syncThemeUI();
  });
})();
