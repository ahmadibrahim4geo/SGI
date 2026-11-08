(() => {
  "use strict";

  const normalise = (value) => value
    .normalize("NFKC")
    .toLocaleLowerCase("ar")
    .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();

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
  const digits = new Intl.NumberFormat("ar-EG");
  let activeFilter = "all";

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
      count.textContent = `عرض ${digits.format(visibleCount)} من ${digits.format(works.length)} عملًا`;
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

  const dialog = document.getElementById("gallery-dialog");
  const dialogImage = document.getElementById("dialog-image");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDescription = document.getElementById("dialog-description");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogPosition = document.getElementById("dialog-position");
  const dialogOriginal = document.getElementById("dialog-original");
  const closeButton = document.getElementById("dialog-close");
  const previousButton = document.getElementById("dialog-prev");
  const nextButton = document.getElementById("dialog-next");

  // Unsupported browsers keep following the ordinary full-size image links.
  if (dialog && typeof dialog.showModal === "function" && dialogImage &&
      dialogTitle && dialogDescription && dialogCategory && dialogPosition &&
      dialogOriginal && closeButton && previousButton && nextButton) {
    let sequence = [];
    let currentIndex = 0;
    let trigger = null;

    function showWork(index) {
      currentIndex = (index + sequence.length) % sequence.length;
      const work = sequence[currentIndex];
      dialogTitle.textContent = work.title;
      dialogDescription.textContent = work.description;
      dialogCategory.textContent = work.categoryTitle;
      dialogPosition.textContent = `${currentIndex + 1} / ${sequence.length}`;
      dialogImage.alt = work.image?.alt || work.title;
      dialogImage.src = work.link.href;
      dialogOriginal.href = work.link.href;
      previousButton.disabled = sequence.length < 2;
      nextButton.disabled = sequence.length < 2;
    }

    document.querySelectorAll("a[data-gallery]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
            event.ctrlKey || event.shiftKey || event.altKey) return;
        const work = workById.get(link.dataset.gallery);
        if (!work?.link) return;

        sequence = works.filter((item) => !item.card.hidden && item.link);
        if (!sequence.includes(work)) sequence = works.filter((item) => item.link);
        trigger = link;
        showWork(sequence.indexOf(work));
        try {
          dialog.showModal();
        } catch {
          // Leave navigation intact if opening a modal is unavailable here.
          return;
        }
        event.preventDefault();
        closeButton.focus({ preventScroll: true });
      });
    });

    closeButton.addEventListener("click", () => dialog.close());
    previousButton.addEventListener("click", () => showWork(currentIndex - 1));
    nextButton.addEventListener("click", () => showWork(currentIndex + 1));
    dialog.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showWork(currentIndex + (event.key === "ArrowLeft" ? 1 : -1));
      }
    });
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    // showModal supplies focus containment and Escape handling natively.
    dialog.addEventListener("close", () => {
      if (trigger?.isConnected && !trigger.closest("[hidden]")) {
        trigger.focus({ preventScroll: true });
      }
    });
  }

  const copyButton = document.getElementById("copy-prompt");
  const prompt = document.getElementById("starter-prompt");
  const copyStatus = document.getElementById("copy-status");
  if (copyButton && prompt && copyStatus) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      copyButton.disabled = true;
      copyStatus.textContent = "جارٍ نسخ الطلب…";
      let clipboardTimeout;
      try {
        if (!document.hasFocus() || !navigator.clipboard?.writeText) {
          throw new Error("Clipboard unavailable");
        }
        await Promise.race([
          navigator.clipboard.writeText(prompt.textContent.trim()),
          new Promise((_, reject) => {
            clipboardTimeout = window.setTimeout(() => reject(new Error("Clipboard timed out")), 2000);
          }),
        ]);
        copyStatus.textContent = "تم نسخ الطلب. عدّل ما بين الأقواس بما يناسب فكرتك.";
      } catch {
        const selection = window.getSelection();
        if (selection) {
          prompt.setAttribute("tabindex", "-1");
          prompt.focus({ preventScroll: true });
          const range = document.createRange();
          range.selectNodeContents(prompt);
          selection.removeAllRanges();
          selection.addRange(range);
          copyStatus.textContent = "لم يتأكد النسخ التلقائي. حُدّد الطلب؛ استخدم أمر النسخ من جهازك لنسخه يدويًا.";
        } else {
          copyStatus.textContent = "لم يتأكد النسخ التلقائي. حدّد نص الطلب وانسخه يدويًا من جهازك.";
        }
      } finally {
        window.clearTimeout(clipboardTimeout);
        copyButton.disabled = false;
      }
    });
  }
})();
