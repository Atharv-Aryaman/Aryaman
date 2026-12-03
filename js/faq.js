/**
 * Aryaman Technologies — Master-Detail FAQ Console
 */
(function (document) {
  "use strict";

  var FAQS = [
    {
      q: "What does Aryaman Technologies do?",
      a: "Aryaman Technologies, based in Pune, delivers integrated engineering and technology solutions across Mechanical, Civil, Software, and GIS domains. We build code-compliant design software, Generative CAD systems, and custom engineering platforms, and we provide detail engineering consultancy and GIS land mapping services."
    },
    {
      q: "Where is Aryaman Technologies located?",
      a: "Aryaman Technologies Private Limited is based in Karvenagar, Pune, Maharashtra, India (S. No. 44, Plot No. 22, Navsahyadri Society, Near Tal Hospital, Pune 411052). Office hours are Monday to Friday, 8:00 AM to 5:00 PM. Call +91 20 2546 2557 or email mail@aryamantechnologies.com."
    },
    {
      q: "Which engineering design software tools does Aryaman offer?",
      a: "Aryaman offers 19+ purpose-built, code-compliant design tools including storage tank design (API 650), pressure vessel design, screw conveyor design, axial fan design, damper design, bag filter design, paint booth design, scrubber design, part sorting systems, and a DIN file generator for metal cutting, plus culvert design for civil engineering."
    },
    {
      q: "Which engineering standards do your design tools follow?",
      a: "Our design software adheres to IS, API, and ASME codes. For example, our storage tank software is API 650 compliant, our pressure vessel tool is based on ASME / IS codes, and our culvert design systems follow IS code—all generating full calculation reports and drawings."
    },
    {
      q: "How does DesignFoundry automate engineering design?",
      a: "DesignFoundry takes your engineering requirements through a 5-step automated pipeline—Design Inputs, Design Calculations, 3D Model, 2D Drawing, and Bill of Materials (BOM)—delivering manufacturing-ready outputs in minutes."
    },
    {
      q: "What is Aryaman's interactive ERP system?",
      a: "Aryaman's interactive ERP system is a practical, modern replacement for traditional ERP, built specifically for small and medium-scale manufacturing industries."
    },
    {
      q: "What GIS and land mapping projects have you completed?",
      a: "We have mapped more than 900 villages across Maharashtra, including 850 villages for PMRDA, 50 villages for Nagpur Municipal Corporation, 11 villages for Pune Municipal Corporation, and government land mapping for Jalna District.",
      badge: "SKOCH Award Semi-Finalist · PAVITRA (now Bhu Drushti)"
    },
    {
      q: "Can you build custom software for our workflow?",
      a: "Yes. We develop custom engineering platforms and web applications tailored to client workflows, such as the Urja Render Farm and Batimat Sheet Metal Development. Contact us to discuss your requirements."
    },
    {
      q: "Can you build custom software for our workflow?",
      a: "Yes. We develop custom engineering platforms and web applications tailored to client workflows, such as the Urja Render Farm and Batimat Sheet Metal Development. Contact us to discuss your requirements."
    },
    {
      q: "Can you build custom software for our workflow?",
      a: "Yes. We develop custom engineering platforms and web applications tailored to client workflows, such as the Urja Render Farm and Batimat Sheet Metal Development. Contact us to discuss your requirements."
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll(".faq-nav-btn[data-faq]");
    var titleEl = document.getElementById("faqStageTitle");
    var bodyEl = document.getElementById("faqStageBody");
    var badgeEl = document.getElementById("faqStageBadge");
    var badgeTextEl = document.getElementById("faqStageBadgeText");
    if (!buttons.length || !titleEl || !bodyEl) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-faq"), 10);
        var item = FAQS[idx];
        if (!item) return;

        buttons.forEach(function (b) {
          var isMatch = b === btn;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-selected", isMatch ? "true" : "false");
        });


        btn.scrollIntoView({ behavior: "smooth", block: "nearest" });

        titleEl.textContent = item.q;
        bodyEl.textContent = item.a;

        if (badgeEl && badgeTextEl) {
          if (item.badge) {
            badgeTextEl.textContent = item.badge;
            badgeEl.removeAttribute("hidden");
          } else {
            badgeEl.setAttribute("hidden", "");
          }
        }
      });
    });
  });
})(document);