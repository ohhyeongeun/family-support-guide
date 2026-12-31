/* global FAMILY_SUPPORT_DATA, globalThis, module */
(function (root) {
  "use strict";

  const data = root.FAMILY_SUPPORT_DATA || {};
  const CATEGORIES = data.CATEGORIES || [];
  const PROGRAMS = data.PROGRAMS || [];
  const REGIONAL_CENTERS = data.REGIONAL_CENTERS || [];

  const categoryLabelMap = new Map(CATEGORIES.map((c) => [c.id, c.label]));

  const state = {
    category: "all",
    query: "",
    area: "all"
  };

  function normalizeText(value) {
    return String(value || "").toLowerCase().trim();
  }

  function filterPrograms(programs, category, query) {
    const q = normalizeText(query);
    return programs.filter((item) => {
      if (category !== "all" && item.category !== category) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = normalizeText(
        [
          item.title,
          item.summary,
          item.target,
          item.benefit,
          item.howToApply,
          item.note2027 || "",
          (item.tags || []).join(" "),
          (item.contacts || []).map((c) => c.label).join(" ")
        ].join(" ")
      );
      return haystack.includes(q);
    });
  }

  function filterCenters(centers, area) {
    if (area === "all") return centers;
    return centers.filter((c) => c.area === area);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function renderPrograms() {
    const container = document.getElementById("program-list");
    const status = document.getElementById("filter-status");
    if (!container || !status) return;

    const matched = filterPrograms(PROGRAMS, state.category, state.query);
    container.textContent = "";

    const categoryName = categoryLabelMap.get(state.category) || "전체";
    if (state.query.trim()) {
      status.textContent = `"${state.query.trim()}" 검색 결과 (${categoryName}): ${matched.length}개 제도를 표시하고 있습니다.`;
    } else {
      status.textContent = `${categoryName} 기준 ${matched.length}개 제도를 표시하고 있습니다.`;
    }

    if (matched.length === 0) {
      const empty = createEl("div", "empty-state");
      empty.appendChild(createEl("p", null, "조건에 맞는 제도를 찾지 못했습니다."));
      const resetBtn = createEl("button", "btn-secondary", "필터와 검색어 초기화");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", () => {
        state.category = "all";
        state.query = "";
        const searchInput = document.getElementById("program-search");
        const clearBtn = document.getElementById("clear-search");
        if (searchInput) searchInput.value = "";
        if (clearBtn) clearBtn.hidden = true;
        syncCategoryButtons();
        renderPrograms();
      });
      empty.appendChild(resetBtn);
      container.appendChild(empty);
      return;
    }

    for (const item of matched) {
      const article = createEl("article", "card");

      const meta = createEl("div", "card-meta");
      meta.appendChild(
        createEl("span", "badge", categoryLabelMap.get(item.category) || item.category)
      );
      for (const tag of item.tags || []) {
        meta.appendChild(createEl("span", "badge badge-muted", tag));
      }
      article.appendChild(meta);

      article.appendChild(createEl("h3", null, item.title));
      article.appendChild(createEl("p", "card-summary", item.summary));

      const dl = createEl("dl", "card-dl");
      const rows = [
        ["지원 대상", item.target],
        ["지원 내용", item.benefit],
        ["신청 방법", item.howToApply]
      ];
      for (const [label, val] of rows) {
        const row = document.createElement("div");
        row.appendChild(createEl("dt", null, label));
        row.appendChild(createEl("dd", null, val));
        dl.appendChild(row);
      }
      article.appendChild(dl);

      if (item.note2027) {
        article.appendChild(createEl("p", "card-note", `참고: ${item.note2027}`));
      }

      if (item.contacts && item.contacts.length > 0) {
        const contactsWrap = createEl("div", "card-contacts");
        for (const c of item.contacts) {
          const link = createEl("a", "contact-chip", `전화 ${c.label}`);
          link.href = `tel:${c.tel}`;
          contactsWrap.appendChild(link);
        }
        article.appendChild(contactsWrap);
      }

      if (item.sources && item.sources.length > 0) {
        const srcWrap = createEl("p", "card-sources");
        srcWrap.appendChild(document.createTextNode("출처: "));
        for (const src of item.sources) {
          const a = createEl("a", null, src.label);
          a.href = src.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          srcWrap.appendChild(a);
        }
        article.appendChild(srcWrap);
      }

      container.appendChild(article);
    }
  }

  function renderCenters() {
    const tbody = document.getElementById("centers-tbody");
    if (!tbody) return;

    const matched = filterCenters(REGIONAL_CENTERS, state.area);
    tbody.textContent = "";

    for (const center of matched) {
      const tr = document.createElement("tr");

      const regionTh = createEl("th", null, center.region);
      regionTh.scope = "row";
      tr.appendChild(regionTh);

      tr.appendChild(createEl("td", null, center.name));

      const phoneTd = document.createElement("td");
      const phoneWrap = createEl("div", "phone-list");
      for (const phone of center.phones) {
        const a = createEl("a", "phone-link", phone.label);
        a.href = `tel:${phone.tel}`;
        phoneWrap.appendChild(a);
      }
      phoneTd.appendChild(phoneWrap);
      tr.appendChild(phoneTd);

      tbody.appendChild(tr);
    }
  }

  function syncCategoryButtons() {
    const buttons = document.querySelectorAll("#category-buttons .filter-btn");
    for (const btn of buttons) {
      const isSelected = btn.getAttribute("data-category") === state.category;
      btn.setAttribute("aria-pressed", String(isSelected));
    }
  }

  function setupAccordionToggleAll() {
    const section = document.getElementById("family-care-section");
    const toggleBtn = document.getElementById("toggle-all-guides");
    if (!section || !toggleBtn) return;

    function syncButtonState() {
      const detailsList = Array.from(section.querySelectorAll("details"));
      const allOpen = detailsList.length > 0 && detailsList.every((d) => d.open);
      toggleBtn.setAttribute("aria-expanded", String(allOpen));
    }

    toggleBtn.addEventListener("click", () => {
      const expand = toggleBtn.getAttribute("aria-expanded") !== "true";
      for (const details of section.querySelectorAll("details")) {
        details.open = expand;
      }
      syncButtonState();
    });

    section.addEventListener(
      "toggle",
      (event) => {
        if (event.target && event.target.tagName === "DETAILS") {
          syncButtonState();
        }
      },
      { capture: true }
    );

    syncButtonState();
  }

  function init() {
    const categoryContainer = document.getElementById("category-buttons");
    if (categoryContainer) {
      categoryContainer.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        state.category = btn.getAttribute("data-category") || "all";
        syncCategoryButtons();
        renderPrograms();
      });
    }

    const searchInput = document.getElementById("program-search");
    const clearBtn = document.getElementById("clear-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        if (clearBtn) {
          clearBtn.hidden = state.query.trim().length === 0;
        }
        renderPrograms();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        clearBtn.hidden = true;
        renderPrograms();
        searchInput.focus();
      });
    }

    const regionSelect = document.getElementById("region-filter");
    if (regionSelect) {
      regionSelect.addEventListener("change", () => {
        state.area = regionSelect.value;
        renderCenters();
      });
    }

    const printBtn = document.getElementById("print-button");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    setupAccordionToggleAll();
    renderPrograms();
    renderCenters();
  }

  const api = { filterPrograms, filterCenters };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.FAMILY_SUPPORT_APP = api;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
