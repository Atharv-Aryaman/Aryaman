/**
 * Aryaman Technologies — Engineering Enquiry Modal
 */
(function (window, document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var modal = document.getElementById("inquiryModal");
    var dialog = modal ? modal.querySelector(".inquiry-modal-dialog") : null;
    var form = document.getElementById("inquiryForm");
    var statusEl = document.getElementById("inquiryStatus");
    var whatsappBtn = document.getElementById("inquiryWhatsApp");
var whatsappNumber = "919573123456"; // Replace with your WhatsApp number in international format

    if (!modal || !dialog || !form || !statusEl) return;

    var openButtons = document.querySelectorAll("[data-open-inquiry-modal]");
    var closeButtons = modal.querySelectorAll("[data-close-inquiry-modal]");
    var previousFocus = null;

    function getFocusableElements() {
      return Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(function (element) {
        return element.getClientRects().length > 0;
      });
    }

    function openModal(event) {
      if (event) event.preventDefault();

      previousFocus = document.activeElement;

      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("inquiry-modal-open");

      window.requestAnimationFrame(function () {
        var firstInput = document.getElementById("inqName");
        if (firstInput) {
          firstInput.focus();
        } else {
          dialog.focus();
        }
      });
    }

    function closeModal() {
      if (modal.getAttribute("aria-hidden") === "true") return;

      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("inquiry-modal-open");

      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    }

    openButtons.forEach(function (button) {
      button.addEventListener("click", openModal);
    });

    closeButtons.forEach(function (button) {
      button.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (event) {
      if (modal.getAttribute("aria-hidden") !== "false") return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== "Tab") return;

      var focusable = getFocusableElements();

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    function showStatus(type, message) {
      statusEl.className = "form-status " + type;
      statusEl.textContent = message;
      statusEl.removeAttribute("hidden");
    }

    if (whatsappBtn) {
  whatsappBtn.addEventListener("click", function () {
    var name = (document.getElementById("inqName").value || "").trim();
    var email = (document.getElementById("inqEmail").value || "").trim();
    var domain = (document.getElementById("inqDomain").value || "").trim();
    var company = (document.getElementById("inqCompany").value || "").trim();
    var message = (document.getElementById("inqMessage").value || "").trim();

    var lines = [
      "*Engineering Enquiry — Aryaman Technologies*",
      "",
      "Hello, I would like to enquire about your engineering and technology solutions."
    ];

    if (name) lines.push("*Name:* " + name);
    if (email) lines.push("*Email:* " + email);
    if (company) lines.push("*Company:* " + company);
    if (domain) lines.push("*Domain:* " + domain);

    if (message) {
      lines.push("", "*Project Details:*", message);
    }

    var whatsappUrl =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(lines.join("\n"));

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("inqName").value || "").trim();
      var email = (document.getElementById("inqEmail").value || "").trim();
      var domain = (document.getElementById("inqDomain").value || "").trim();
      var company = (document.getElementById("inqCompany").value || "").trim();
      var message = (document.getElementById("inqMessage").value || "").trim();

      if (!name || !email || !domain || !message) {
        showStatus(
          "error",
          "Please fill in your name, work email, domain, and project details."
        );
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("error", "Please enter a valid work email address.");
        return;
      }

      var subject = encodeURIComponent(
        "[" + domain + "] Website Enquiry from " + name
      );

      var body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Company: " + (company || "N/A") + "\n" +
        "Domain: " + domain + "\n\n" +
        "Project Details:\n" + message
      );

      showStatus(
        "success",
        "Opening your email client to send your enquiry to mail@aryamantechnologies.com…"
      );

      window.location.href =
        "mailto:mail@aryamantechnologies.com?subject=" +
        subject +
        "&body=" +
        body;
    });
  });
})(window, document);