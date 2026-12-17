// Homepage interactions: mobile menu, header line on scroll, directions matrix, objects index and filter, cycle line.
// Without JS everything is visible: the matrix is complete, all objects are listed, the menu button jumps to the footer nav.

const root = document.documentElement;

/* Header: 1 px line after scroll */
const header = document.querySelector<HTMLElement>(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Mobile menu */
const toggle = document.querySelector<HTMLAnchorElement>("[data-menu-toggle]");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  toggle.setAttribute("role", "button");
  const setOpen = (open: boolean) => {
    root.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
  };
  toggle.addEventListener("click", (e) => {
    e.preventDefault();
    setOpen(!root.classList.contains("menu-open"));
  });
  toggle.addEventListener("keydown", (e) => {
    if (e.key === " ") { e.preventDefault(); toggle.click(); }
  });
  nav.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
}

/* Directions matrix: choose a type, see the directions that cover it */
const matrix = document.querySelector<HTMLTableElement>("[data-matrix]");
const summary = document.querySelector<HTMLElement>("[data-summary]");
if (matrix && summary) {
  const idle = summary.querySelector<HTMLElement>(".matrix-sum__idle")!;
  const result = summary.querySelector<HTMLElement>(".matrix-sum__result")!;
  const typeEl = summary.querySelector<HTMLElement>("[data-sum-type]")!;
  const items = summary.querySelectorAll<HTMLElement>("[data-sum-dir]");
  const rows = matrix.querySelectorAll<HTMLTableRowElement>("[data-row]");
  rows.forEach((row) => {
    const btn = row.querySelector<HTMLButtonElement>("button")!;
    btn.addEventListener("click", () => {
      const was = btn.getAttribute("aria-pressed") === "true";
      rows.forEach((r) => {
        r.classList.remove("is-selected");
        r.querySelector("button")!.setAttribute("aria-pressed", "false");
      });
      matrix.classList.toggle("has-selection", !was);
      summary.classList.toggle("is-on", !was);
      if (was) {
        result.hidden = true;
        idle.hidden = false;
        return;
      }
      row.classList.add("is-selected");
      btn.setAttribute("aria-pressed", "true");
      const dirs = (row.dataset.dirs || "").split(" ");
      typeEl.textContent = row.dataset.type || "";
      items.forEach((li) => { li.hidden = !dirs.includes(li.dataset.sumDir || ""); });
      idle.hidden = true;
      result.hidden = false;
      result.classList.remove("is-in");
      void result.offsetWidth;
      result.classList.add("is-in");
    });
  });
}

/* Objects: index row hover/focus swaps the open frame; filter by direction */
const frame = document.querySelector<HTMLElement>("[data-frame]");
const list = document.querySelector<HTMLElement>("[data-objlist]");
if (frame && list) {
  const shots = frame.querySelectorAll<HTMLElement>("[data-shot]");
  const rows = list.querySelectorAll<HTMLElement>("[data-obj]");
  const show = (id: string) => {
    shots.forEach((s) => s.classList.toggle("is-active", s.dataset.shot === id));
    rows.forEach((r) => r.classList.toggle("is-current", r.dataset.obj === id));
  };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  rows.forEach((r) => {
    const id = r.dataset.obj!;
    r.addEventListener("mouseenter", () => { if (fine.matches) show(id); });
    r.addEventListener("focusin", () => show(id));
  });
  rows[0]?.classList.add("is-current");

  const count = document.querySelector<HTMLElement>("[data-objcount]");
  const chips = document.querySelectorAll<HTMLButtonElement>("[data-filter-key]");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.filterKey!;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let first: string | null = null;
      let n = 0;
      rows.forEach((r) => {
        const ok = key === "all" || (r.dataset.dirs || "").split(" ").includes(key);
        r.hidden = !ok;
        if (ok) { n++; first ??= r.dataset.obj!; r.classList.remove("is-in"); void r.offsetWidth; r.classList.add("is-in"); }
      });
      if (count) count.textContent = `Показано ${n} з ${rows.length}`;
      if (first) show(first);
    });
  });
}

/* Cycle: draw the line when it enters the viewport */
const line = document.querySelector<HTMLElement>("[data-reveal-line]");
if (line) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    line.classList.add("is-drawn");
  } else {
    line.classList.add("will-draw");
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { line.classList.add("is-drawn"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(line);
  }
}
