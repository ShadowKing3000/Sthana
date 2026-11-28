/* Report behaviour: links, TOC, equations. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- links (links.js) ---------- */
  const L = window.REPORT_LINKS || {};
  $$("[data-link]").forEach((a) => {
    const url = (L[a.dataset.link] || "").trim();
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- table of contents ---------- */
  const toc = $(".toc");
  const toggle = $(".toc-toggle");
  toggle?.addEventListener("click", () => {
    const open = toc.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  toc?.addEventListener("click", (e) => {
    if (e.target.closest("a") && toc.classList.contains("open")) {
      toc.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  const links = new Map($$(".toc a").map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        $$(".toc a.active").forEach((a) => a.classList.remove("active"));
        links.get(en.target.id)?.classList.add("active");
      });
    }, { rootMargin: "-10% 0px -80% 0px" });
    $$("h2[id], h3[id]").forEach((h) => io.observe(h));
  }

  /* ---------- equations (KaTeX, loaded from the CDN) ---------- */
  function renderMath() {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(document.body, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }],
      throwOnError: false,
    });
  }
  if (document.readyState === "complete") renderMath();
  else window.addEventListener("load", renderMath);
})();
