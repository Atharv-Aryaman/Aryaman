/**
 * Aryaman Technologies — Solutions Tabs, Domain Card Linking & Mechanical Filters
 */
(function (document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var tabButtons = document.querySelectorAll(".sol-tab-btn[data-tab]");
    var panels = document.querySelectorAll(".sol-panel");

    function activateTab(tabName) {
      tabButtons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-tab") === tabName;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", isMatch ? "true" : "false");
      });

      panels.forEach(function (panel) {
        var isMatch = panel.id === "sol-" + tabName;
        if (isMatch) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-tab"));
      });
    });

    // Deep-link from Hero domain chips, Expertise cards & Product cards
    document.querySelectorAll("[data-open]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var targetTab = trigger.getAttribute("data-open");
        if (targetTab) {
          activateTab(targetTab);
        }
      });
    });

    // Mechanical Category Filters + 3-Row "See More" Limit
    var filterButtons = document.querySelectorAll("#mechFilters [data-filter]");
    var mechCards = document.querySelectorAll("#mechServiceGrid .service-card");
    var mechMoreBtn = document.getElementById("mechMoreBtn");
    var mechMoreWrap = mechMoreBtn ? mechMoreBtn.parentElement : null;
    var INITIAL_LIMIT = 6; // 3 rows × 2 columns
    var activeFilter = "all";
    var isExpanded = false;

    function renderMechanicalGrid() {
      var visibleCount = 0;
      mechCards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        var matchesFilter = activeFilter === "all" || cats.indexOf(activeFilter) !== -1;

        if (!matchesFilter) {
          card.setAttribute("hidden", "");
          return;
        }

        if (activeFilter === "all" && !isExpanded && visibleCount >= INITIAL_LIMIT) {
          card.setAttribute("hidden", "");
        } else {
          card.removeAttribute("hidden");
        }
        visibleCount++;
      });

      if (mechMoreWrap && mechMoreBtn) {
        if (activeFilter === "all" && visibleCount > INITIAL_LIMIT) {
          mechMoreWrap.removeAttribute("hidden");
          mechMoreBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
          mechMoreBtn.querySelector("span").textContent = isExpanded
            ? "Show Less"
            : "See More (" + (visibleCount - INITIAL_LIMIT) + " more)";
        } else {
          mechMoreWrap.setAttribute("hidden", "");
        }
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderMechanicalGrid();
      });
    });

    if (mechMoreBtn) {
      mechMoreBtn.addEventListener("click", function () {
        isExpanded = !isExpanded;
        renderMechanicalGrid();
      });
    }

    renderMechanicalGrid();
  });
})(document);
