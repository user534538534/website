// Dental Harmony Clinic — shared UI behaviour
(function () {
  // Current year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    var setNav = function (open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Κλείσιμο μενού" : "Άνοιγμα μενού");
      if (open) links.scrollTop = 0;
    };
    var isOpen = function () { return document.body.classList.contains("nav-open"); };

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setNav(!isOpen());
    });

    // Κλείσιμο μόλις επιλεγεί σύνδεσμος
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });

    // Κλείσιμο με κλικ/άγγιγμα εκτός του πάνελ
    document.addEventListener("click", function (e) {
      if (isOpen() && !e.target.closest(".nav-links")) setNav(false);
    });

    // Κλείσιμο με Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        setNav(false);
        toggle.focus();
      }
    });

    // Αν η οθόνη μεγαλώσει σε desktop, μην αφήσεις κλειδωμένο το body
    var mq = window.matchMedia("(min-width: 901px)");
    var onWide = function (e) { if (e.matches && isOpen()) setNav(false); };
    if (mq.addEventListener) mq.addEventListener("change", onWide);
    else if (mq.addListener) mq.addListener(onWide);
  }

  // ------------------------------------------------------------------
  // Calendly — ημερολόγιο ραντεβού
  // Κάθε κουμπί με [data-calendly] ανοίγει το ημερολόγιο σε popup.
  // Στη σελίδα επικοινωνίας (όπου υπάρχει inline widget) απλώς κάνει
  // scroll σε αυτό. Χωρίς JS, το href οδηγεί στο epikoinonia.html#booking.
  // ------------------------------------------------------------------
  var CAL_URL =
    document.body.getAttribute("data-calendly") ||
    "https://calendly.com/drmagdalinidimou/30min";
  var CAL_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";
  var CAL_CSS = "https://assets.calendly.com/assets/external/widget.css";
  var calLoading = null;

  // Φόρτωση του widget.js/css μία φορά, on demand
  function loadCalendly() {
    if (calLoading) return calLoading;
    calLoading = new Promise(function (resolve, reject) {
      if (window.Calendly) return resolve(window.Calendly);
      if (!document.querySelector('link[href="' + CAL_CSS + '"]')) {
        var css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = CAL_CSS;
        document.head.appendChild(css);
      }
      var s = document.createElement("script");
      s.src = CAL_SCRIPT;
      s.async = true;
      s.onload = function () { resolve(window.Calendly); };
      s.onerror = function () { calLoading = null; reject(new Error("Calendly load failed")); };
      document.head.appendChild(s);
    });
    return calLoading;
  }

  // Inline widget (σελίδα επικοινωνίας)
  var inlineWidget = document.querySelector(".calendly-inline-widget");
  if (inlineWidget) {
    loadCalendly().catch(function () {
      inlineWidget.innerHTML =
        '<p class="cal-error">Το ημερολόγιο δεν φόρτωσε. <a href="' +
        CAL_URL + '" target="_blank" rel="noopener noreferrer">Ανοίξτε το σε νέα καρτέλα →</a></p>';
    });
  }

  // Popup
  var modal = null;
  var modalMount = null;
  var modalInit = false;
  var lastFocus = null;

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "cal-modal";
    modal.setAttribute("hidden", "");
    modal.innerHTML =
      '<div class="cal-modal-backdrop" data-cal-close></div>' +
      '<div class="cal-modal-panel" role="dialog" aria-modal="true" aria-label="Κλείστε ραντεβού">' +
        '<button type="button" class="cal-modal-close" data-cal-close aria-label="Κλείσιμο">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
        '</button>' +
        '<div class="cal-modal-body"><p class="cal-loading">Φόρτωση ημερολογίου…</p><div class="cal-mount"></div></div>' +
      '</div>';
    document.body.appendChild(modal);
    modalMount = modal.querySelector(".cal-mount");

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-cal-close]")) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hasAttribute("hidden")) closeModal();
    });
  }

  function openModal() {
    if (!modal) buildModal();
    lastFocus = document.activeElement;
    modal.removeAttribute("hidden");
    document.body.classList.add("cal-open");
    // μικρή καθυστέρηση για να «πιάσει» το transition
    requestAnimationFrame(function () { modal.classList.add("in"); });
    modal.querySelector(".cal-modal-close").focus();

    if (modalInit) return;
    modalInit = true;
    loadCalendly()
      .then(function (Calendly) {
        Calendly.initInlineWidget({ url: CAL_URL, parentElement: modalMount });
        var loading = modal.querySelector(".cal-loading");
        if (loading) loading.remove();
      })
      .catch(function () {
        modalInit = false;
        modal.querySelector(".cal-modal-body").innerHTML =
          '<p class="cal-error">Το ημερολόγιο δεν φόρτωσε. <a href="' +
          CAL_URL + '" target="_blank" rel="noopener noreferrer">Ανοίξτε το σε νέα καρτέλα →</a></p>';
      });
  }

  function closeModal() {
    if (!modal || modal.hasAttribute("hidden")) return;
    modal.classList.remove("in");
    document.body.classList.remove("cal-open");
    // Το hidden μπαίνει αφού τελειώσει το fade-out
    window.setTimeout(function () { modal.setAttribute("hidden", ""); }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    // Προσοχή: το <body> κρατά το data-calendly ως ρύθμιση (URL), οπότε το
    // closest() θα το «έπιανε» σε ΚΑΘΕ κλικ. Δεχόμαστε μόνο πραγματικά κουμπιά.
    var trigger = e.target.closest("a[data-calendly], button[data-calendly]");
    if (!trigger) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (inlineWidget) {
      inlineWidget.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    openModal();
  });

  // Sticky header shadow
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  // Dev aid / safety: reveal everything at once
  if (location.hash === "#showall") {
    document.body.classList.add("showall");
    revealEls.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el, i) {
      el.style.setProperty("--d", (i % 6) * 55 + "ms");
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();
