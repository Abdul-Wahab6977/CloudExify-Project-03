/* ==========================================================================
   AURUM DENTAL STUDIO — site interactions
   No frameworks, no build step. Vanilla JS + the Bootstrap 5 bundle already
   loaded on the page (used for Modal, Carousel and Collapse/Accordion).
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     Navbar: shrink + blur on scroll, mobile hamburger, active-link
     highlighting while scrolling (scrollspy via IntersectionObserver)
     ------------------------------------------------------------------ */
  var siteNav = document.getElementById("siteNav");
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  var toTopBtn = document.getElementById("toTop");

  function onScroll() {
    var scrolled = window.scrollY > 40;
    siteNav.classList.toggle("is-scrolled", scrolled);
    toTopBtn.classList.toggle("is-visible", window.scrollY > 560);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    });
  });

  toTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = Array.prototype.slice.call(navLinks.querySelectorAll("a"));
  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("id");
          navAnchors.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ------------------------------------------------------------------
     Generic scroll-reveal for elements marked .reveal
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ------------------------------------------------------------------
     Services — live category filter (signature feature)
     ------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var serviceCards = document.querySelectorAll(".service-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var filter = btn.getAttribute("data-filter");

      serviceCards.forEach(function (card) {
        var matches = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.remove("is-filtering-in");
        if (matches) {
          card.classList.remove("is-hidden");
          void card.offsetWidth; /* restart animation */
          card.classList.add("is-filtering-in");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     Animated stats counter — triggers once when scrolled into view
     ------------------------------------------------------------------ */
  var statEls = document.querySelectorAll(".stat-item__num");
  function animateStat(el) {
    var target = parseInt(el.dataset.target, 10) || 0;
    var suffix = el.dataset.suffix || "";
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    window.requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && statEls.length) {
    var statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statEls.forEach(function (el) { statsObserver.observe(el); });
  } else {
    statEls.forEach(animateStat);
  }

  /* ------------------------------------------------------------------
     Before & After — draggable comparison slider (signature feature)
     ------------------------------------------------------------------ */
  var compare = document.getElementById("compareSlider");
  if (compare) {
    var handle = document.getElementById("compareHandle");
    var afterImg = document.getElementById("compareAfter");
    var dragging = false;

    function setPercent(percent) {
      percent = Math.max(0, Math.min(100, percent));
      handle.style.left = percent + "%";
      afterImg.style.clipPath = "inset(0 0 0 " + percent + "%)";
      compare.setAttribute("aria-valuenow", Math.round(percent));
    }

    function percentFromEvent(evt) {
      var rect = compare.getBoundingClientRect();
      var x = (evt.touches ? evt.touches[0].clientX : evt.clientX) - rect.left;
      return (x / rect.width) * 100;
    }

    compare.addEventListener("pointerdown", function (evt) {
      dragging = true;
      compare.setPointerCapture(evt.pointerId);
      setPercent(percentFromEvent(evt));
    });
    compare.addEventListener("pointermove", function (evt) {
      if (!dragging) return;
      setPercent(percentFromEvent(evt));
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (evtName) {
      compare.addEventListener(evtName, function () { dragging = false; });
    });

    compare.addEventListener("keydown", function (evt) {
      var current = parseFloat(compare.getAttribute("aria-valuenow")) || 50;
      if (evt.key === "ArrowLeft") { setPercent(current - 5); evt.preventDefault(); }
      if (evt.key === "ArrowRight") { setPercent(current + 5); evt.preventDefault(); }
      if (evt.key === "Home") { setPercent(0); evt.preventDefault(); }
      if (evt.key === "End") { setPercent(100); evt.preventDefault(); }
    });

    setPercent(50);
  }

  /* ------------------------------------------------------------------
     "Learn more" service links + pricing CTAs -> pre-select the
     appointment modal's service dropdown
     ------------------------------------------------------------------ */
  var appointmentModalEl = document.getElementById("appointmentModal");
  var serviceSelect = document.getElementById("serviceType");

  document.querySelectorAll(".js-learn-more").forEach(function (link) {
    link.addEventListener("click", function (evt) {
      evt.preventDefault();
      if (serviceSelect && link.dataset.service) serviceSelect.value = link.dataset.service;
      var modal = bootstrap.Modal.getOrCreateInstance(appointmentModalEl);
      modal.show();
    });
  });

  appointmentModalEl.addEventListener("show.bs.modal", function (evt) {
    var trigger = evt.relatedTarget;
    var svc = trigger && trigger.getAttribute("data-service");
    if (svc && serviceSelect) serviceSelect.value = svc;
  });

  /* ------------------------------------------------------------------
     Appointment booking modal — full client-side validation
     ------------------------------------------------------------------ */
  var form = document.getElementById("appointmentForm");
  var formError = document.getElementById("formError");
  var formSuccess = document.getElementById("formSuccess");
  var summaryBox = document.getElementById("summaryBox");
  var dateInput = document.getElementById("apptDate");
  var bookAnotherBtn = document.getElementById("bookAnother");

  /* Prevent selecting a date in the past */
  if (dateInput) {
    var today = new Date();
    var todayStr = today.getFullYear() + "-" +
      String(today.getMonth() + 1).padStart(2, "0") + "-" +
      String(today.getDate()).padStart(2, "0");
    dateInput.setAttribute("min", todayStr);
  }

  var fieldGroups = {
    patientName: "groupName",
    phone: "groupPhone",
    email: "groupEmail",
    apptDate: "groupDate",
    apptTime: "groupTime",
    serviceType: "groupService"
  };

  function setInvalid(fieldId, invalid) {
    var group = document.getElementById(fieldGroups[fieldId]);
    if (group) group.classList.toggle("is-invalid", invalid);
  }

  function resetFormUI() {
    form.reset();
    form.classList.remove("d-none");
    formSuccess.classList.add("d-none");
    formError.classList.add("d-none");
    Object.keys(fieldGroups).forEach(function (id) { setInvalid(id, false); });
  }

  if (form) {
    form.addEventListener("submit", function (evt) {
      evt.preventDefault();

      var name = document.getElementById("patientName").value.trim();
      var phone = document.getElementById("phone").value.trim();
      var email = document.getElementById("email").value.trim();
      var date = document.getElementById("apptDate").value;
      var time = document.getElementById("apptTime").value;
      var service = document.getElementById("serviceType").value;
      var serviceLabel = document.getElementById("serviceType");
      serviceLabel = serviceLabel.options[serviceLabel.selectedIndex] ? serviceLabel.options[serviceLabel.selectedIndex].text : "";

      var phoneOK = /^[0-9+\-\s]{7,15}$/.test(phone);
      var emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var nameOK = name.length > 1;
      var dateOK = !!date;
      var timeOK = !!time;
      var serviceOK = !!service;

      setInvalid("patientName", !nameOK);
      setInvalid("phone", !phoneOK);
      setInvalid("email", !emailOK);
      setInvalid("apptDate", !dateOK);
      setInvalid("apptTime", !timeOK);
      setInvalid("serviceType", !serviceOK);

      if (!(nameOK && phoneOK && emailOK && dateOK && timeOK && serviceOK)) {
        formError.classList.remove("d-none");
        return;
      }

      formError.classList.add("d-none");

      var prettyDate = new Date(date + "T00:00:00").toLocaleDateString(undefined, {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });

      summaryBox.innerHTML =
        "<div><strong>" + name + "</strong></div>" +
        "<div>" + serviceLabel + "</div>" +
        "<div>" + prettyDate + " &middot; " + time + "</div>" +
        "<div>" + phone + " &middot; " + email + "</div>";

      form.classList.add("d-none");
      formSuccess.classList.remove("d-none");
    });
  }

  if (bookAnotherBtn) {
    bookAnotherBtn.addEventListener("click", resetFormUI);
  }

  if (appointmentModalEl) {
    appointmentModalEl.addEventListener("hidden.bs.modal", resetFormUI);
  }

})();
