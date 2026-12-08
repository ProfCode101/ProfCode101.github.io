/* ==========================================================================
   Tasnim portfolio: scripts
   --------------------------------------------------------------------------
   EDIT YOUR CONTENT HERE:
     • projects: the project cards (Projects section)
     • timeline: experience & education entries (timeline section)
   Everything below the "Behaviour" line is site logic; you shouldn't need
   to touch it.
   ========================================================================== */

/**
 * Projects. Add, remove or reorder objects; the grid rebuilds itself.
 *   title       string
 *   description string  (1–2 sentences)
 *   tags        array   Use "ML", "DevOps" or "Web" so the filter buttons
 *                       work; you can add other tags too (e.g. "NLP").
 *   github      string  URL, or "" to hide the link
 *   live        string  URL, or "" to hide the link
 *   image       string  path under assets/img/, or "" for no image
 */
const projects = [
  {
    title: "Distilled Bangla Text Classifier",
    description:
      "PLACEHOLDER: Knowledge distillation from a large multilingual transformer into a compact student model for Bangla text classification, keeping most of the accuracy at a fraction of the size.",
    tags: ["ML", "NLP"],
    github: "https://github.com/ProfCode101",
    live: "",
    image: "assets/img/projects/project-ml.svg",
  },
  {
    title: "Model Serving Pipeline on AWS",
    description:
      "PLACEHOLDER: Containerised inference API with Docker, provisioned with Terraform and deployed through a GitHub Actions CI/CD pipeline with monitoring.",
    tags: ["DevOps", "Cloud"],
    github: "https://github.com/ProfCode101",
    live: "",
    image: "assets/img/projects/project-devops.svg",
  },
  {
    title: "Portfolio Website",
    description:
      "This site: hand-written HTML, CSS and vanilla JS with no build step, data-driven sections, a theme toggle and an accessible design.",
    tags: ["Web"],
    github: "https://github.com/ProfCode101/ProfCode101.github.io",
    live: "https://profcode101.github.io/",
    image: "assets/img/projects/project-web.svg",
  },
];

/**
 * Experience & education, shown top to bottom in this order.
 *   type        "experience" or "education"
 *   title       role or degree
 *   org         company / institution
 *   period      free text, e.g. "2023 – Present"
 *   description string
 */
const timeline = [
  {
    type: "education",
    title: "B.Sc. in Computer Science",
    org: "BRAC University, Dhaka",
    period: "20XX – 20XX (expected)",
    description:
      "Final-year student. Thesis research on knowledge distillation for NLP models.",
  },
  {
    type: "experience",
    title: "Python & Data Science Mentor",
    org: "PLACEHOLDER Organisation",
    period: "20XX – Present",
    description:
      "Mentor students in Python, data analysis and introductory machine learning through code reviews, project guidance and live sessions.",
  },
  {
    type: "education",
    title: "DevOps & Cloud Engineering Training",
    org: "PLACEHOLDER Program",
    period: "20XX – Present",
    description:
      "Hands-on training in Linux, containers, CI/CD, infrastructure as code and cloud platforms.",
  },
  {
    type: "experience",
    title: "Runner-up, National Biology Olympiad",
    org: "Bangladesh Biology Olympiad",
    period: "20XX",
    description:
      "Placed runner-up in the national round of the biology olympiad.",
  },
];

/* ==========================================================================
   Behaviour
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const ICONS = {
  github:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
  external:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
};

/* ---------- Helpers ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function makeLink(href, label, icon, projectTitle) {
  const a = el("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = icon;
  a.append(label);
  const sr = el("span", "sr-only", ` for ${projectTitle} (opens in a new tab)`);
  a.append(sr);
  return a;
}

/* ---------- Theme ---------- */
function initTheme() {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0b0f14" : "#fafaf7");
  }

  apply(root.getAttribute("data-theme") || "dark");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
    });
  }

  // Follow OS changes only while the visitor hasn't picked a theme themselves.
  systemLight.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (!saved) apply(e.matches ? "light" : "dark");
  });
}

/* ---------- Navigation ---------- */
function initNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  // Header background once the page scrolls
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setOpen(false));

  // Highlight the link of the section currently in view
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.getAttribute("href") === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Scroll reveal ---------- */
let revealObserver = null;

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((item) => revealObserver.observe(item));
}

function observeReveal(node) {
  if (revealObserver) revealObserver.observe(node);
  else node.classList.add("visible");
}

/* ---------- Projects ---------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const frag = document.createDocumentFragment();
  projects.forEach((p) => {
    const card = el("article", "card project-card reveal");
    card.dataset.tags = p.tags.join(",");

    if (p.image) {
      const media = el("div", "project-media");
      const img = el("img");
      img.src = p.image;
      img.alt = `Preview of ${p.title}`;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 640;
      img.height = 360;
      media.append(img);
      card.append(media);
    }

    const body = el("div", "project-body");
    body.append(el("h3", null, p.title), el("p", null, p.description));

    const tags = el("ul", "project-tags");
    tags.setAttribute("aria-label", "Tags");
    p.tags.forEach((t) => tags.append(el("li", "tag", t)));
    body.append(tags);

    const links = el("div", "project-links");
    if (p.github) links.append(makeLink(p.github, "Code", ICONS.github, p.title));
    if (p.live) links.append(makeLink(p.live, "Live", ICONS.external, p.title));
    if (links.children.length) body.append(links);

    card.append(body);
    frag.append(card);
  });
  grid.append(frag);
  grid.querySelectorAll(".project-card").forEach(observeReveal);
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const status = document.getElementById("project-status");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      let shown = 0;
      document.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "All" || card.dataset.tags.split(",").includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("visible");
          shown++;
        }
      });
      if (status) {
        status.textContent = `Showing ${shown} ${shown === 1 ? "project" : "projects"}${
          filter === "All" ? "" : ` tagged ${filter}`
        }.`;
      }
    });
  });
}

/* ---------- Timeline ---------- */
function renderTimeline() {
  const list = document.getElementById("timeline");
  if (!list) return;

  timeline.forEach((item) => {
    const li = el("li", "timeline-item reveal");
    li.dataset.type = item.type;

    const meta = el("div", "timeline-meta");
    meta.append(
      el("span", "timeline-type", item.type === "education" ? "Education" : "Experience"),
      el("span", null, item.period)
    );

    li.append(meta, el("h3", null, item.title), el("p", "timeline-org", item.org), el("p", null, item.description));
    list.append(li);
    observeReveal(li);
  });
}

/* ---------- Footer year ---------- */
function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  initReveal();
  renderProjects();
  initFilters();
  renderTimeline();
  setYear();
});
