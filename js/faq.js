/**
 * Aryaman Technologies — Accessible FAQ Accordion
 */
(function (document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var items = document.querySelectorAll(".faq-item");

    items.forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var ans = item.querySelector(".faq-a");
      if (!btn || !ans) return;

      btn.addEventListener("click", function () {
        var isOpen = btn.getAttribute("aria-expanded") === "true";

        // Close others for clean single-open accordion
        items.forEach(function (other) {
          var otherBtn = other.querySelector(".faq-q");
          var otherAns = other.querySelector(".faq-a");
          if (otherBtn && otherAns && other !== item) {
            otherBtn.setAttribute("aria-expanded", "false");
            other.removeAttribute("data-open");
            otherAns.setAttribute("hidden", "");
          }
        });

        if (isOpen) {
          btn.setAttribute("aria-expanded", "false");
          item.removeAttribute("data-open");
          ans.setAttribute("hidden", "");
        } else {
          btn.setAttribute("aria-expanded", "true");
          item.setAttribute("data-open", "true");
          ans.removeAttribute("hidden");
        }
      });
    });
  });
})(document);
