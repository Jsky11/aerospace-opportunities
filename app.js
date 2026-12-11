(function () {
  const board = window.BOARD;
  if (!board) return;

  const cardsEl = document.getElementById("cards");
  const timelineEl = document.getElementById("timeline");
  const statsEl = document.getElementById("hero-stats");
  const summaryEl = document.getElementById("summary-text");
  const updatedEl = document.getElementById("last-updated");
  const countEl = document.getElementById("result-count");
  const nextEl = document.getElementById("next-steps");
  const searchEl = document.getElementById("search");
  const sortEl = document.getElementById("sort-select");
  const filters = Array.from(document.querySelectorAll(".filter[data-filter]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // State (URL-synced, as before)
  const urlParams = new URLSearchParams(window.location.search);
  let activeFilter = urlParams.get("filter") || "all";
  let query = urlParams.get("q") || "";
  let activeSort = urlParams.get("sort") || "default";

  let bookmarks = [];
  try { bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || []; } catch (e) {}

  if (query) searchEl.value = query;
  if (sortEl) sortEl.value = activeSort;
  filters.forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === activeFilter));

  updatedEl.textContent = "Updated " + board.updated + " · " + board.timezone;
  // summary may be a string (legacy) or array of bullet strings
  (function () {
    function esc(str) {
      return String(str)
        .replace(/&/g, "&" + "amp;")
        .replace(/</g, "&" + "lt;")
        .replace(/>/g, "&" + "gt;")
        .replace(/"/g, "&" + "quot;");
    }
    if (Array.isArray(board.summary)) {
      summaryEl.innerHTML = "<ul class=\"summary-bullets\">" +
        board.summary.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") +
        "</ul>";
    } else {
      summaryEl.textContent = board.summary || "";
    }
  })();

  statsEl.innerHTML = [
    ["Urgent", board.stats.urgent, "urgent"],
    ["Open now", board.stats.open, "open"],
    ["Forecast", board.stats.forecast, "forecast"],
    ["Excluded", board.stats.excluded, "excluded"]
  ].map(([label, value, cls]) =>
    `<div class="stat ${cls}"><strong class="${cls}">${value}</strong><span>${label}</span></div>`
  ).join("");

  // Deadline strip with live countdowns (Africa/Lagos calendar days)
  timelineEl.innerHTML = board.deadlines.map((d) => {
    const days = daysUntil(d.date);
    const chip = days === null ? "" :
      days < 0 ? `<span class="countdown past">${Math.abs(days)}d ago</span>` :
      days === 0 ? `<span class="countdown">today</span>` :
      days === 1 ? `<span class="countdown">tomorrow</span>` :
      `<span class="countdown">in ${days} days</span>`;
    return `
      <article class="deadline-chip ${escapeAttr(d.status || "open")}">
        <span class="date">${formatDate(d.date)}</span>
        ${chip}
        <span class="label">${escapeHtml(d.label)}</span>
        <span class="hint">${escapeHtml(d.hint)}</span>
      </article>`;
  }).join("");

  // nextSteps: accept {when, what} objects and legacy plain strings
  nextEl.innerHTML = board.nextSteps.map((s) => {
    if (typeof s === "string") return `<li>${escapeHtml(s)}</li>`;
    return `<li><strong>${escapeHtml(s.when)}:</strong> ${escapeHtml(s.what)}</li>`;
  }).join("");

  const timelineLeft = document.querySelector(".timeline-nav.left");
  const timelineRight = document.querySelector(".timeline-nav.right");
  if (timelineLeft && timelineRight) {
    timelineLeft.addEventListener("click", () => timelineEl.scrollBy({ left: -320, behavior: reducedMotion ? "auto" : "smooth" }));
    timelineRight.addEventListener("click", () => timelineEl.scrollBy({ left: 320, behavior: reducedMotion ? "auto" : "smooth" }));
  }

  function allItems() { return board.opportunities.concat(board.excluded || []); }

  function matches(item) {
    const statusOk = activeFilter === "all" ? item.status !== "excluded" : item.status === activeFilter;
    if (!statusOk) return false;
    if (!query) return true;
    const hay = [item.name, item.destination, item.type, item.eligibility, item.aerospace, item.covers].join(" ").toLowerCase();
    return hay.includes(query);
  }

  function updateUrlState() {
    const params = new URLSearchParams();
    if (activeFilter !== "all") params.set("filter", activeFilter);
    if (query) params.set("q", query);
    if (activeSort !== "default") params.set("sort", activeSort);
    let newUrl = window.location.pathname;
    const qs = params.toString();
    if (qs) newUrl += "?" + qs;
    window.history.replaceState({}, "", newUrl);
  }

  function render() {
    let items = allItems().filter(matches);

    if (activeSort === "deadline") {
      items.sort((a, b) => {
        const da = parseDeadline(a.deadline), db = parseDeadline(b.deadline);
        if (da === null) return 1;
        if (db === null) return -1;
        return da - db;
      });
    }

    countEl.textContent = items.length + " shown · filter: " + (activeFilter === "all" ? "active programs" : activeFilter);

    if (!items.length) {
      cardsEl.innerHTML = `
        <div class="empty glass">
          <svg class="empty-illustration" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <path d="M11 8v6"></path>
            <path d="M8 11h6"></path>
          </svg>
          <h3>No opportunities found</h3>
          <p>We couldn't find anything matching your search and filter criteria.</p>
          <button id="reset-filters-btn" class="btn btn-primary" type="button">Reset filters</button>
        </div>`;
      return;
    }

    cardsEl.innerHTML = items.map((item, index) => {
      const primary = item.link && item.link !== "#"
        ? `<a class="btn btn-primary" href="${escapeAttr(item.link)}" target="_blank" rel="noopener">${escapeHtml(item.linkLabel || "Official page")}</a>`
        : "";
      const isBookmarked = bookmarks.includes(item.name);
      const starFilled = `<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
      const starOutline = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
      const bookmarkBtn = `<button class="btn btn-ghost bookmark-btn" data-name="${escapeAttr(item.name)}" aria-label="Bookmark ${escapeAttr(item.name)}" aria-pressed="${isBookmarked}" type="button">${isBookmarked ? starFilled : starOutline}</button>`;

      return `
      <article class="card opp reveal" data-status="${escapeAttr(item.status)}" style="--reveal-delay:${Math.min(index, 8) * 0.07}s">
        <div class="opp-top">
          <h3>${escapeHtml(item.name)}</h3>
          <span class="badge ${escapeAttr(item.status)}">${escapeHtml(item.status)}</span>
        </div>
        <div class="meta">
          <span class="tag">${escapeHtml(item.type)}</span>
          <span class="tag">${escapeHtml(item.destination)}</span>
          <span class="tag">${escapeHtml(item.level)}</span>
        </div>
        <dl class="detail-list">
          <div><dt>Deadline</dt><dd>${escapeHtml(item.deadline)}</dd></div>
          <div><dt>Covers</dt><dd>${escapeHtml(item.covers)}</dd></div>
          <div><dt>Eligibility</dt><dd>${escapeHtml(item.eligibility)}</dd></div>
          <div><dt>Aerospace link</dt><dd>${escapeHtml(item.aerospace)}</dd></div>
          <div><dt>Next step</dt><dd>${escapeHtml(item.next)}</dd></div>
        </dl>
        <div class="opp-actions">${primary}${bookmarkBtn}</div>
      </article>`;
    }).join("");

    observeReveals(cardsEl.querySelectorAll(".reveal"));
    attachTilt(cardsEl.querySelectorAll(".opp"));
  }

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      updateUrlState();
      render();
    });
  });

  searchEl.addEventListener("input", () => {
    query = searchEl.value.trim().toLowerCase();
    updateUrlState();
    render();
  });

  if (sortEl) {
    sortEl.addEventListener("change", (e) => {
      activeSort = e.target.value;
      updateUrlState();
      render();
    });
  }

  cardsEl.addEventListener("click", (e) => {
    if (e.target.closest("#reset-filters-btn")) {
      activeFilter = "all"; query = ""; activeSort = "default";
      searchEl.value = "";
      if (sortEl) sortEl.value = "default";
      filters.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      updateUrlState();
      render();
      return;
    }
    const bookmarkBtn = e.target.closest(".bookmark-btn");
    if (bookmarkBtn) {
      const name = bookmarkBtn.dataset.name;
      bookmarks = bookmarks.includes(name)
        ? bookmarks.filter((n) => n !== name)
        : bookmarks.concat(name);
      try { localStorage.setItem("bookmarks", JSON.stringify(bookmarks)); } catch (err) {}
      render();
    }
  });

  /* ---------- Animated scrolling: reveal, progress, parallax, tilt ---------- */
  const revealObserver = ("IntersectionObserver" in window && !reducedMotion)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;

  function observeReveals(els) {
    els.forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("in");
    });
  }
  observeReveals(document.querySelectorAll("main .reveal, .section-head.reveal"));

  const progressEl = document.getElementById("scroll-progress");
  const auroraEl = document.querySelector(".aurora");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressEl) progressEl.style.width = (ratio * 100).toFixed(2) + "%";
      if (auroraEl && !reducedMotion) {
        auroraEl.style.transform = "translate3d(0," + (window.scrollY * -0.06).toFixed(1) + "px,0) scale(1.06)";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function attachTilt(cards) {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    cards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" +
          (x * 6).toFixed(2) + "deg) translateY(-6px)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- Helpers ---------- */
  function daysUntil(iso) {
    const parts = String(iso).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const target = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    const nowLagos = new Date(new Date().toLocaleString("en-US", { timeZone: board.timezone || "Africa/Lagos" }));
    const today = Date.UTC(nowLagos.getFullYear(), nowLagos.getMonth(), nowLagos.getDate());
    return Math.round((target - today) / 86400000);
  }

  function parseDeadline(text) {
    if (!text) return null;
    const t = String(text).trim().toLowerCase();
    if (t === "rolling" || t === "tbd" || t.includes("rolling")) return null;
    const d = new Date(text);
    return isNaN(d) ? null : d.getTime();
  }

  function formatDate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${d} ${months[m - 1]} ${y}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&" + "amp;")
      .replace(/</g, "&" + "lt;")
      .replace(/>/g, "&" + "gt;")
      .replace(/"/g, "&" + "quot;");
  }
  function escapeAttr(str) { return escapeHtml(str).replace(/'/g, "&#" + "39;"); }

  /* ---------- Theme (unchanged behaviour) ---------- */
  const themeToggle = document.getElementById("theme-toggle");
  const iconMoon = document.getElementById("theme-icon-moon");
  const iconSun = document.getElementById("theme-icon-sun");

  function setTheme(isDark) {
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      iconMoon.style.display = "none";
      iconSun.style.display = "block";
    } else {
      document.documentElement.removeAttribute("data-theme");
      iconMoon.style.display = "block";
      iconSun.style.display = "none";
    }
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let isDarkMode = savedTheme === "dark" || (!savedTheme && prefersDark);
  setTheme(isDarkMode);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      isDarkMode = !isDarkMode;
      try { localStorage.setItem("theme", isDarkMode ? "dark" : "light"); } catch (e) {}
      setTheme(isDarkMode);
    });
  }

  render();
})();
