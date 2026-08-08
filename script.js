/* =========================================================
   MINDMATRIX — INTERACTIONS
   ========================================================= */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- NAVBAR SCROLL STATE ---------- */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 30) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- MOBILE MENU ---------- */
  var hamburger = document.getElementById("hamburger");
  var mobileMenu = document.getElementById("mobile-menu");
  function closeMenu() {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  hamburger.addEventListener("click", function () {
    var isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* ---------- SMOOTH SCROLL FOR ALL ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- CUSTOM CURSOR (desktop only) ---------- */
  var canHover = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (canHover) {
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px"; dot.style.top = my + "px";
      document.body.classList.add("cursor-ready");
    });
    function animateRing() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(animateRing);
    }
    animateRing();

    var hoverables = "a, button, .chip, .world-card, .accordion-trigger, input, select";
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest(hoverables)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest(hoverables)) document.body.classList.remove("cursor-hover");
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            var el = entry.target;
            setTimeout(function () { el.classList.add("in"); }, (i % 6) * 60);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- HERO MOCKUP PROGRESS BARS (animate once visible) ---------- */
  var progressBars = document.querySelectorAll(".progress-fill[data-fill]");
  if ("IntersectionObserver" in window) {
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.width = el.getAttribute("data-fill") + "%";
          pio.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    progressBars.forEach(function (el) { pio.observe(el); });
  } else {
    progressBars.forEach(function (el) { el.style.width = el.getAttribute("data-fill") + "%"; });
  }

  /* ---------- PARENT DASHBOARD RING ---------- */
  var ring = document.querySelector(".ring-fg");
  if (ring) {
    var circumference = 2 * Math.PI * 70; // r=70
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
    var ringIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var pct = parseFloat(ring.getAttribute("data-pct")) || 0;
          var offset = circumference - (pct / 100) * circumference;
          ring.style.strokeDashoffset = offset;
          ringIO.unobserve(ring);
        }
      });
    }, { threshold: 0.4 });
    ringIO.observe(ring);
  }

  /* ---------- TIMELINE PROGRESS LINE ---------- */
  var timeline = document.querySelector(".timeline");
  var timelineProgress = document.querySelector(".timeline-progress");
  if (timeline && timelineProgress) {
    var tlIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          timelineProgress.style.width = "100%";
          tlIO.unobserve(timeline);
        }
      });
    }, { threshold: 0.3 });
    tlIO.observe(timeline);
  }

  /* ---------- HERO VIDEO / FALLBACK HANDLING ---------- */
  function setupVideo(videoEl, fallbackEl) {
    if (!videoEl) return;
    var source = videoEl.querySelector("source");
    if (!source || !source.getAttribute("src")) {
      videoEl.style.display = "none";
      return;
    }
    videoEl.addEventListener("loadeddata", function () {
      videoEl.classList.add("playing");
      if (fallbackEl) fallbackEl.style.display = "none";
    });
    videoEl.addEventListener("error", function () {
      videoEl.style.display = "none";
      if (fallbackEl) fallbackEl.style.display = "block";
    });
    // If nothing loads within a short window, keep the fallback visible.
    setTimeout(function () {
      if (videoEl.readyState < 2) {
        videoEl.style.display = "none";
      }
    }, 2500);
  }
  setupVideo(document.getElementById("hero-video"), document.getElementById("hero-fallback"));

  /* ---------- CONSTELLATION (ambient fallback visual) ---------- */
  (function buildConstellation() {
    var svg = document.querySelector(".constellation");
    if (!svg) return;
    var dotsG = svg.querySelector(".const-dots");
    var linesG = svg.querySelector(".const-lines");
    var points = [];
    var count = reducedMotion ? 0 : 26;
    for (var i = 0; i < count; i++) {
      var x = Math.random() * 1200, y = Math.random() * 800;
      points.push([x, y]);
      var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 1.6 + Math.random() * 1.4);
      dotsG.appendChild(c);
    }
    for (var j = 0; j < points.length; j++) {
      for (var k = j + 1; k < points.length; k++) {
        var dx = points[j][0] - points[k][0], dy = points[j][1] - points[k][1];
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 170) {
          var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          line.setAttribute("x1", points[j][0]); line.setAttribute("y1", points[j][1]);
          line.setAttribute("x2", points[k][0]); line.setAttribute("y2", points[k][1]);
          linesG.appendChild(line);
        }
      }
    }
  })();

  /* ---------- CINEMATIC VIDEO CONTROLS ---------- */
  var cineVideo = document.getElementById("cine-video");
  var cineFallback = document.getElementById("cine-fallback");
  var playBtn = document.getElementById("cine-play");
  var muteBtn = document.getElementById("cine-mute");
  var fullBtn = document.getElementById("cine-full");

  if (cineVideo) {
    var cineSource = cineVideo.querySelector("source");
    var cineHasSrc = cineSource && cineSource.getAttribute("src");

    if (!cineHasSrc) {
      cineVideo.style.display = "none";
    } else {
      cineVideo.addEventListener("loadeddata", function () {
        if (cineFallback) cineFallback.style.display = "none";
      });
    }

    cineVideo.addEventListener("error", function () {
      cineVideo.style.display = "none";
      if (cineFallback) cineFallback.style.display = "block";
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (!cineHasSrc) return;
        if (cineVideo.paused) {
          cineVideo.play().catch(function () {});
          playBtn.textContent = "❚❚";
          playBtn.setAttribute("aria-label", "Pause video");
        } else {
          cineVideo.pause();
          playBtn.textContent = "▶";
          playBtn.setAttribute("aria-label", "Play video");
        }
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", function () {
        cineVideo.muted = !cineVideo.muted;
        muteBtn.textContent = cineVideo.muted ? "🔇" : "🔊";
        muteBtn.setAttribute("aria-label", cineVideo.muted ? "Unmute video" : "Mute video");
      });
    }
    if (fullBtn) {
      fullBtn.addEventListener("click", function () {
        var wrap = cineVideo.closest(".cine-player");
        if (wrap.requestFullscreen) wrap.requestFullscreen();
        else if (cineVideo.webkitEnterFullscreen) cineVideo.webkitEnterFullscreen();
      });
    }
  }

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".accordion-item");
      var panel = item.querySelector(".accordion-panel");
      var isOpen = trigger.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".accordion-trigger").forEach(function (t) {
        if (t !== trigger) {
          t.setAttribute("aria-expanded", "false");
          t.closest(".accordion-item").querySelector(".accordion-panel").style.maxHeight = null;
        }
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + "px";
    });
  });

})();
