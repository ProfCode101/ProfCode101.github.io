/* ==========================================================================
   Tasnim Rahmatullah: site behaviour
   All content lives in index.html. This file only handles:
     • the header border on scroll and the mobile menu
     • highlighting the nav link for the section in view
     • copy-email-to-clipboard
     • the footer year
   Smooth scrolling is done in CSS (scroll-behavior), which respects
   prefers-reduced-motion.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Header + mobile menu ---------- */
  function initNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");

    if (header) {
      var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("open"));
    });

    // Close after choosing a link, on Escape, or on a click outside the menu
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });
    window.matchMedia("(min-width: 960px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Active section highlight ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-menu a[href^="#"]'));
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Copy email ---------- */
  function initCopyEmail() {
    var btn = document.querySelector(".copy-email");
    if (!btn) return;
    var label = btn.querySelector(".copy-label");
    var status = document.getElementById("copy-status");
    var email = btn.getAttribute("data-email");
    var timer;

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok ? Promise.resolve() : Promise.reject();
    }

    function feedback(text, copied) {
      label.textContent = text;
      btn.classList.toggle("copied", copied);
      if (status) status.textContent = copied ? "Email address copied to clipboard." : "Couldn't copy. The address is " + email + ".";
      clearTimeout(timer);
      timer = setTimeout(function () {
        label.textContent = "Copy email";
        btn.classList.remove("copied");
        if (status) status.textContent = "";
      }, 2200);
    }

    btn.addEventListener("click", function () {
      var copy = navigator.clipboard && window.isSecureContext
        ? navigator.clipboard.writeText(email)
        : fallbackCopy(email);
      copy.then(
        function () { feedback("Copied", true); },
        function () {
          fallbackCopy(email).then(
            function () { feedback("Copied", true); },
            function () { feedback("Copy failed", false); }
          );
        }
      );
    });
  }

  /* ---------- Footer year ---------- */
  function setYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initScrollSpy();
    initCopyEmail();
    setYear();
  });
})();
