/**
 * Aryaman Technologies — Contact Inquiry Form Handler
 */
(function (window, document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("inquiryForm");
    var statusEl = document.getElementById("inquiryStatus");
    if (!form || !statusEl) return;

    function showStatus(type, msg) {
      statusEl.className = "form-status " + type;
      statusEl.textContent = msg;
      statusEl.removeAttribute("hidden");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (document.getElementById("inqName").value || "").trim();
      var email = (document.getElementById("inqEmail").value || "").trim();
      var domain = (document.getElementById("inqDomain").value || "").trim();
      var company = (document.getElementById("inqCompany").value || "").trim();
      var message = (document.getElementById("inqMessage").value || "").trim();

      if (!name || !email || !domain || !message) {
        showStatus("error", "Please fill in your name, work email, domain, and project details.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("error", "Please enter a valid work email address.");
        return;
      }

      var subject = encodeURIComponent("[" + domain + "] Website Enquiry from " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Company: " + (company || "N/A") + "\n" +
        "Domain: " + domain + "\n\n" +
        "Project Details:\n" + message
      );

      showStatus("success", "Opening your email client to send your enquiry to mail@aryamantechnologies.com…");
      window.location.href = "mailto:mail@aryamantechnologies.com?subject=" + subject + "&body=" + body;
    });
  });
})(window, document);
