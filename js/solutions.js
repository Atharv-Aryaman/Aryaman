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

    // Mechanical Category Filters
    var filterButtons = document.querySelectorAll("#mechFilters [data-filter]");
    var mechCards = document.querySelectorAll("#mechServiceGrid .service-card");

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });

        mechCards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
          var show = filter === "all" || cats.indexOf(filter) !== -1;
          if (show) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  });
})(document);
