/**
 * Aryaman Technologies — Global Site Script
 * Theme toggle, mobile drawer, scroll progress, scroll-spy, typewriter & cloth grid canvas.
 */
(function (window, document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Dynamic Footer Year
    var yrEl = document.getElementById("yr");
    if (yrEl) {
      yrEl.textContent = String(new Date().getFullYear());
    }

    // 2. Scroll Progress Bar & Back-to-Top
    var siteHeader = document.querySelector("header.header-floating");
    var progressBar = document.getElementById("scrollProgressBar");
    var toTopBtn = document.getElementById("toTop");

    function updateScrollUI() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      var docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", scrollTop > 24);
      }
      if (progressBar) {
        progressBar.style.width = Math.min((scrollTop / docHeight) * 100, 100) + "%";
      }
      if (toTopBtn) {
        if (scrollTop > 400) {
          toTopBtn.classList.add("visible");
        } else {
          toTopBtn.classList.remove("visible");
        }
      }
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (toTopBtn) {
      toTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // 3. Theme Toggle (Dark / Light)
    var themeBtn = document.getElementById("themeToggleBtn");
    var html = document.documentElement;

    function applyTheme(theme) {
      html.setAttribute("data-theme", theme);
      localStorage.setItem("Aryaman_theme", theme);
      if (themeBtn) {
        themeBtn.setAttribute(
          "aria-label",
          "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
        );
      }
    }

    applyTheme(html.getAttribute("data-theme") || localStorage.getItem("Aryaman_theme") || "dark");

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var current = html.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // 4. Mobile Navigation Drawer
    var menuBtn = document.getElementById("mobileMenuBtn");
    var drawer = document.getElementById("mobileNavDrawer");

    if (menuBtn && drawer) {
      function setDrawerOpen(isOpen) {
        if (isOpen) {
          drawer.removeAttribute("hidden");
        } else {
          drawer.setAttribute("hidden", "");
        }
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }

      menuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        setDrawerOpen(menuBtn.getAttribute("aria-expanded") !== "true");
      });

      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawerOpen(false);
        });
      });

      document.addEventListener("click", function (e) {
        if (
          menuBtn.getAttribute("aria-expanded") === "true" &&
          !drawer.contains(e.target) &&
          !menuBtn.contains(e.target)
        ) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }

    // 5. ScrollReveal & ScrollSpy
    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal");

      var revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
      );

      document
        .querySelectorAll(
          "section .sec-head, .exp-card, .prod-card, .sol-stage, .cta-band-card, .about-panel, .why-card, .ring-card, .faq-item, .contact-grid, .site-footer"
        )
        .forEach(function (el) {
          el.classList.add("scroll-reveal");
          revealObserver.observe(el);
        });

      var sections = document.querySelectorAll("section[id]");
      var navLinks = document.querySelectorAll(".nav-links a, .mobile-nav-list a");

      if (sections.length && navLinks.length) {
        var spyObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var id = entry.target.getAttribute("id");
                navLinks.forEach(function (link) {
                  var href = link.getAttribute("href") || "";
                  var hash = href.indexOf("#") !== -1 ? href.split("#")[1] : "";
                  if (hash === id) {
                    link.classList.add("active");
                  } else if (hash) {
                    link.classList.remove("active");
                  }
                });
              }
            });
          },
          { threshold: 0.2, rootMargin: "-90px 0px -40% 0px" }
        );

        sections.forEach(function (sec) {
          spyObserver.observe(sec);
        });
      }
    }

    // 6. Hero Typewriter
    var typeEl = document.getElementById("heroTypeDynamic");
    if (typeEl) {
      var phrases = [
        "Code-Compliant Design Software",
        "Generative CAD & Engineering Copilot",
        "900+ Village GIS Land Mapping",
        "IS, API & ASME Engineering Tools",
        "Interactive ERP & Custom Platforms"
      ];
      var pIdx = 0;
      var cIdx = phrases[0].length;
      var deleting = false;

      function tickTypewriter() {
        var current = phrases[pIdx];
        if (!deleting) {
          if (cIdx < current.length) {
            cIdx++;
            typeEl.textContent = current.slice(0, cIdx);
            setTimeout(tickTypewriter, 45);
          } else {
            deleting = true;
            setTimeout(tickTypewriter, 2000);
          }
        } else {
          if (cIdx > 0) {
            cIdx--;
            typeEl.textContent = current.slice(0, cIdx);
            setTimeout(tickTypewriter, 26);
          } else {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            setTimeout(tickTypewriter, 280);
          }
        }
      }

      setTimeout(tickTypewriter, 2200);
    }

    // 7. Interactive CAD Cloth Mesh Canvas
    (function initClothGrid() {
      var canvas = document.getElementById("clothGridCanvas");
      if (!canvas) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      var ctx = canvas.getContext("2d");
      if (!ctx) return;

      var width = 0;
      var height = 0;
      var CELL = 36;
      var cols = 0;
      var rows = 0;
      var points = [];
      var mouse = { x: -1000, y: -1000, px: -1000, py: -1000, vx: 0, vy: 0, active: false };

      var RADIUS = 64;
      var PUSH_STRENGTH = 7;
      var DRAG_STRENGTH = 0.16;
      var TENSION = 0.11;
      var DAMPING = 0.8;
      var FLOW_RADIUS = 100;

      function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        cols = Math.ceil(width / CELL) + 2;
        rows = Math.ceil(height / CELL) + 2;
        points = [];
        for (var r = 0; r <= rows; r++) {
          var row = [];
          for (var c = 0; c <= cols; c++) {
            var x = c * CELL;
            var y = r * CELL;
            row.push({ x: x, y: y, ox: x, oy: y, vx: 0, vy: 0 });
          }
          points.push(row);
        }
      }

      resize();
      window.addEventListener("resize", resize, { passive: true });

      window.addEventListener(
        "mousemove",
        function (e) {
          if (!mouse.active) {
            mouse.px = e.clientX;
            mouse.py = e.clientY;
            mouse.active = true;
          } else {
            mouse.px = mouse.x;
            mouse.py = mouse.y;
          }
          mouse.x = e.clientX;
          mouse.y = e.clientY;
          mouse.vx = (mouse.x - mouse.px) * 0.75;
          mouse.vy = (mouse.y - mouse.py) * 0.75;
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", function () {
        mouse.active = false;
        mouse.x = -1000;
        mouse.y = -1000;
      });

      var scrollOffset = 0;
      window.addEventListener(
        "scroll",
        function () {
          var s = window.pageYOffset || document.documentElement.scrollTop || 0;
          scrollOffset = -(s * 0.4) % CELL;
        },
        { passive: true }
      );

      function draw() {
        ctx.clearRect(0, 0, width, height);

        for (var r = 0; r <= rows; r++) {
          for (var c = 0; c <= cols; c++) {
            var p = points[r][c];
            var targetY = p.oy + scrollOffset;
            if (mouse.active) {
              var dx = p.x - mouse.x;
              var dy = p.y - mouse.y;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < RADIUS && dist > 0) {
                var force = 1 - dist / RADIUS;
                var push = force * PUSH_STRENGTH;
                p.vx += (dx / dist) * push * 0.18 + mouse.vx * force * DRAG_STRENGTH;
                p.vy += (dy / dist) * push * 0.18 + mouse.vy * force * DRAG_STRENGTH;
              }
            }
            p.vx += (p.ox - p.x) * TENSION;
            p.vy += (targetY - p.y) * TENSION;
            p.vx *= DAMPING;
            p.vy *= DAMPING;
            p.x += p.vx;
            p.y += p.vy;
          }
        }

        var isDark = document.documentElement.getAttribute("data-theme") !== "light";
        var gridColor = isDark ? "rgba(100, 160, 240, 0.08)" : "rgba(11, 31, 77, 0.065)";
        ctx.lineWidth = 1;
        ctx.strokeStyle = gridColor;

        for (var r2 = 0; r2 <= rows; r2++) {
          ctx.beginPath();
          ctx.moveTo(points[r2][0].x, points[r2][0].y);
          for (var c2 = 1; c2 <= cols; c2++) {
            ctx.lineTo(points[r2][c2].x, points[r2][c2].y);
          }
          ctx.stroke();
        }

        for (var c3 = 0; c3 <= cols; c3++) {
          ctx.beginPath();
          ctx.moveTo(points[0][c3].x, points[0][c3].y);
          for (var r3 = 1; r3 <= rows; r3++) {
            ctx.lineTo(points[r3][c3].x, points[r3][c3].y);
          }
          ctx.stroke();
        }

        if (mouse.active) {
          var grad = ctx.createRadialGradient(mouse.x, mouse.y, 2, mouse.x, mouse.y, FLOW_RADIUS);
          grad.addColorStop(0, "rgba(242, 106, 10, 0.14)");
          grad.addColorStop(1, "rgba(242, 106, 10, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, FLOW_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }

        mouse.vx *= 0.8;
        mouse.vy *= 0.8;
        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    })();

    // 8. Domain-Synced Hero Background Slider (Dots + Active Pill)
    (function initHeroDomainSlider() {
      var slides = document.querySelectorAll(".hero-bg-slide[data-domain]");
      var dots = document.querySelectorAll(".hero-dot[data-hero-domain]");
      var pill = document.getElementById("heroActiveSlidePill");
      var pillLabel = document.getElementById("heroSlideLabel");
      var pillIcon = document.getElementById("heroSlideIcon");
      if (!slides.length || !dots.length) return;

      var meta = {
        mechanical: { label: "Mechanical · API 650, ASME & CAD", icon: "bi bi-gear-wide-connected" },
        civil: { label: "Civil · Culvert & IS Design", icon: "bi bi-building" },
        gis: { label: "GIS · 900+ Villages Mapped", icon: "bi bi-globe-central-south-asia" },
        software: { label: "Softwares · Generative CAD & ERP", icon: "bi bi-cpu" }
      };

      var domains = ["mechanical", "civil", "gis", "software"];
      var activeIndex = 0;
      var timer = null;

      function setDomain(domain) {
        slides.forEach(function (slide) {
          var isMatch = slide.getAttribute("data-domain") === domain;
          if (isMatch && slide.dataset.bg) {
            slide.style.backgroundImage = "url('" + slide.dataset.bg + "')";
            slide.removeAttribute("data-bg");
          }
          slide.classList.toggle("is-active", isMatch);
        });
        dots.forEach(function (dot) {
          dot.classList.toggle("is-active", dot.getAttribute("data-hero-domain") === domain);
        });
        if (pill && meta[domain]) {
          if (pillLabel) pillLabel.textContent = meta[domain].label;
          if (pillIcon) pillIcon.className = meta[domain].icon;
        }
        var idx = domains.indexOf(domain);
        if (idx !== -1) activeIndex = idx;
      }

      function startAutoCycle() {
        stopAutoCycle();
        timer = setInterval(function () {
          activeIndex = (activeIndex + 1) % domains.length;
          setDomain(domains[activeIndex]);
        }, 4500);
      }

      function stopAutoCycle() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }

      dots.forEach(function (dot) {
        var domain = dot.getAttribute("data-hero-domain");
        dot.addEventListener("click", function () {
          stopAutoCycle();
          setDomain(domain);
          startAutoCycle();
        });
      });

      if (pill) {
        pill.addEventListener("click", function () {
          stopAutoCycle();
          activeIndex = (activeIndex + 1) % domains.length;
          setDomain(domains[activeIndex]);
          startAutoCycle();
        });
      }

      setDomain(domains[0]);
      startAutoCycle();
    })();

    // 9. About Us Metric Count-Up
    (function initAboutCounters() {
      var counters = document.querySelectorAll(".num-tile .big[data-count]");
      if (!counters.length || !("IntersectionObserver" in window)) return;

      var countObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseInt(el.getAttribute("data-count"), 10);
            if (isNaN(target)) return;

            var start = 0;
            var duration = 900;
            var startTime = performance.now();

            function step(now) {
              var progress = Math.min((now - startTime) / duration, 1);
              var eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.round(start + (target - start) * eased) + "+";
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            }

            requestAnimationFrame(step);
            obs.unobserve(el);
          });
        },
        { threshold: 0.35 }
      );

      counters.forEach(function (c) {
        countObserver.observe(c);
      });
    })();
  });
})(window, document);
