// Menu "Type" dan "Topic" di sisi kanan halaman Publications dan Research.
// Di ponsel, menu yang sama tampil sebagai panel "Filter" di atas daftar.
// Isinya diambil dari field categories di books.yml, papers.yml, dan projects.yml.
// Menggantikan menu Categories bawaan Quarto, yang hanya bisa berupa satu daftar campuran.
(() => {
  // Urutan tampil. Nilai yang tidak tercantum di sini tetap muncul, di bagian akhir.
  const ORDER = {
    type: ["Book", "Journal Article", "Proceedings", "Book Chapter", "Working Paper", "Policy Paper", "Preprint", "Thesis"],
    topic: [
      "Demographic Change & Inequality",
      "Population Health & Mortality",
      "Vulnerability & Disaster Resilience",
      "Methods & Population Data",
      "Gender & Civil Society",
    ],
  };
  const TITLES = { type: "Type", topic: "Topic" };

  const sidebar = document.getElementById("quarto-margin-sidebar");
  const cards = [...document.querySelectorAll("[data-topics]")];
  if (!sidebar || !cards.length) return;

  const valuesOf = (card, facet) =>
    (facet === "type" ? [card.dataset.type] : card.dataset.topics.split("|")).filter(Boolean);
  const data = new Map(cards.map((c) => [c, { type: valuesOf(c, "type"), topic: valuesOf(c, "topic") }]));
  const facets = ["type", "topic"].filter((f) => cards.some((c) => data.get(c)[f].length));
  const selected = { type: "", topic: "" };
  const matches = (card, sel) => facets.every((f) => !sel[f] || data.get(card)[f].includes(sel[f]));

  const buttons = [];
  const menu = facets.map((facet) => {
    const rank = (v) => (ORDER[facet].indexOf(v) + 1 || Infinity);
    const values = [...new Set(cards.flatMap((c) => data.get(c)[facet]))]
      .sort((a, b) => (rank(a) === rank(b) ? a.localeCompare(b) : rank(a) - rank(b)));
    const group = document.createElement("div");
    group.className = "facet";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", TITLES[facet]);
    const heading = document.createElement("h2");
    heading.textContent = TITLES[facet];
    group.append(heading);
    for (const value of ["", ...values]) {
      const button = document.createElement("button");
      button.type = "button";
      const label = document.createElement("span");
      label.textContent = value || "All";
      const count = document.createElement("span");
      count.className = "count";
      button.append(label, count);
      button.addEventListener("click", () => {
        selected[facet] = selected[facet] === value ? "" : value;
        apply();
        saveHash();
      });
      buttons.push({ facet, value, button, count });
      group.append(button);
    }
    return group;
  });
  // Quarto menyembunyikan sisi kanan di bawah 768px, jadi menu dipindahkan ke panel lipat.
  const panel = document.createElement("details");
  panel.className = "facet-panel";
  const summary = document.createElement("summary");
  const body = document.createElement("div");
  panel.append(summary, body);
  document.getElementById("title-block-header").after(panel);
  const small = window.matchMedia("(max-width: 767.98px)");
  const placeMenu = () => {
    sidebar.replaceChildren();
    (small.matches ? body : sidebar).append(...menu);
  };
  small.addEventListener("change", placeMenu);
  placeMenu();

  function apply() {
    // Jumlah mengikuti pilihan di menu yang lain, sehingga pilihan kosong terlihat sebelum diklik.
    for (const { facet, value, button, count } of buttons) {
      const n = cards.filter((c) => matches(c, { ...selected, [facet]: value })).length;
      count.textContent = n;
      button.disabled = n === 0 && selected[facet] !== value;
      button.setAttribute("aria-pressed", String(selected[facet] === value));
    }
    const filtering = facets.some((f) => selected[f]);
    summary.textContent = filtering ? "Filter: " + facets.map((f) => selected[f]).filter(Boolean).join(", ") : "Filter";
    for (const list of Object.values(window["quarto-listings"] || {})) {
      if (filtering) list.filter((item) => matches(item.elm, selected));
      else list.filter();
    }
    // Sembunyikan bagian (misalnya Books) yang tidak punya karya sesuai pilihan.
    for (const section of new Set(cards.map((c) => sections.get(c)))) {
      if (section) section.hidden = !cards.some((c) => sections.get(c) === section && matches(c, selected));
    }
  }
  const sections = new Map(cards.map((c) => [c, c.closest("section")]));

  // Pilihan disimpan di alamat halaman (#topic=...) agar bisa dibagikan.
  function saveHash() {
    const params = new URLSearchParams(facets.filter((f) => selected[f]).map((f) => [f, selected[f]]));
    history.replaceState(null, "", params.size ? "#" + params : location.pathname + location.search);
  }
  function readHash() {
    const params = new URLSearchParams(location.hash.slice(1));
    for (const f of facets) {
      const value = params.get(f) || "";
      selected[f] = buttons.some((b) => b.facet === f && b.value === value) ? value : "";
    }
    apply();
  }
  window.addEventListener("hashchange", readHash);
  // Daftar Quarto baru siap setelah halaman dimuat.
  if (document.readyState === "complete") readHash();
  else window.addEventListener("load", readHash);
  apply();
})();
