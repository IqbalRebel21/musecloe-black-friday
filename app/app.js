// DealProof — rendering, search, filters, sorting, detail view.
// One job: turn DEALS into the page and keep the finder working.

import { DEALS, COMPARE, CHECKED, VERDICTS, discountOf, savedOf, scoreOf, money } from "./deals.js";

const state = {
  q: "",
  category: "all",
  store: "all",
  minDiscount: 0,
  verdict: "all",
  sort: "discount",
};

const $ = (id) => document.getElementById(id);

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${d.verdict}">${v.label}</span>`;
}

function cardHtml(d) {
  const pct = discountOf(d);
  const saved = savedOf(d);
  const score = scoreOf(d);
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
    </div>
    <h3 class="card-title">${d.title}</h3>
    <div class="price-row">
      <span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <div class="save-line">You save ${money(saved)}</div>
    <div class="score-row">
      <span class="score-label">Deal score</span>
      <span class="score-bar"><span style="width:${score}%"></span></span>
      <span class="score-num">${score}/100</span>
    </div>
    <div class="verdict-row">${verdictBadge(d)}<span class="verdict-why">${d.why}</span></div>
    <div class="evidence">Checked ${CHECKED} · ${d.source}</div>
    <a class="cta" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function compareHtml(c) {
  const cheapest = Math.min(...c.prices.map((p) => p.price));
  const rows = c.prices
    .map(
      (p) => `<div class="cmp-row${p.price === cheapest ? " cheapest" : ""}">
        <span class="cmp-store">${p.store}</span>
        <span class="cmp-price">${money(p.price)}</span>
        <span class="cmp-was">was ${money(p.was)}</span>
        <span class="cmp-src">${p.source}</span>
        ${p.price === cheapest ? '<span class="cmp-best">CHEAPEST</span>' : ""}
      </div>`
    )
    .join("");
  return `<section class="cmp"><h3>${c.title}</h3><p class="cmp-note">${c.note}</p>${rows}</section>`;
}

function filtered() {
  let list = DEALS.filter((d) => {
    if (state.q && !d.title.toLowerCase().includes(state.q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saved: (a, b) => savedOf(b) - savedOf(a),
    score: (a, b) => scoreOf(b) - scoreOf(a),
    price: (a, b) => a.price - b.price,
  };
  return list.sort(by[state.sort] || by.discount);
}

function renderStats() {
  const total = DEALS.reduce((s, d) => s + savedOf(d), 0);
  const lows = DEALS.filter((d) => d.verdict === "true-low").length;
  const strong = DEALS.filter((d) => d.verdict === "strong").length;
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const cats = new Set(DEALS.map((d) => d.category)).size;
  const deepest = Math.max(...DEALS.map((d) => discountOf(d)));
  $("stat-deals").textContent = DEALS.length;
  $("stat-saved").textContent = "$" + total.toLocaleString("en-US", { maximumFractionDigits: 0 });
  $("stat-lows").textContent = lows;
  $("stat-strong").textContent = strong;
  $("stat-stores").textContent = stores;
  $("stat-cats").textContent = cats;
  $("stat-deep").textContent = deepest + "%";
}

function render() {
  const list = filtered();
  $("grid").innerHTML = list.length ? list.map(cardHtml).join("") : `<p class="empty">No deals match those filters. <button id="clear2">Clear filters</button></p>`;
  $("count").textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  const clear2 = $("clear2");
  if (clear2) clear2.addEventListener("click", resetFilters);
}

function fillSelect(id, values) {
  const el = $(id);
  for (const v of values) {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v === "all" ? "All" : v;
    el.appendChild(o);
  }
}

function resetFilters() {
  state.q = "";
  state.category = "all";
  state.store = "all";
  state.minDiscount = 0;
  state.verdict = "all";
  state.sort = "discount";
  $("q").value = "";
  $("category").value = "all";
  $("store").value = "all";
  $("mindisc").value = "0";
  $("verdict").value = "all";
  $("sort").value = "discount";
  render();
}

function detailHtml(d) {
  const pct = discountOf(d);
  const saved = savedOf(d);
  const score = scoreOf(d);
  const cmp = COMPARE.find((c) => d.title.startsWith(c.title.split(" (")[0]));
  const cmpBlock = cmp
    ? `<h4>Same product, other stores</h4><div class="cmp-detail">${cmp.prices
        .map((p) => `<div class="cmp-row${p.price === Math.min(...cmp.prices.map((x) => x.price)) ? " cheapest" : ""}"><span class="cmp-store">${p.store}</span><span class="cmp-price">${money(p.price)}</span><span class="cmp-was">was ${money(p.was)}</span><span class="cmp-src">${p.source}</span></div>`)
        .join("")}</div><p>${cmp.note}</p>`
    : "";
  return `<div class="detail">
    <p class="back"><a href="#/deals">&larr; All deals</a></p>
    <div class="detail-top"><span class="store">${d.store}</span><span class="cat">${d.category}</span>${verdictBadge(d)}</div>
    <h2>${d.title}</h2>
    <div class="price-row big"><span class="sale">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="pct">−${pct}%</span></div>
    <p class="save-line big">You save ${money(saved)} on a real price cut of ${pct}%.</p>
    <div class="score-row"><span class="score-label">Deal score</span><span class="score-bar"><span style="width:${score}%"></span></span><span class="score-num">${score}/100</span></div>
    <h4>Why this verdict</h4>
    <p>${d.why} The verdict comes from the source's own wording and the numbers: a ${pct}% cut off a ${money(d.was)} usual price, saving ${money(saved)}.</p>
    ${cmpBlock}
    <h4>Evidence</h4>
    <p>Checked ${CHECKED}. Source: ${d.source}. The sale price and usual price above are the figures that source showed on 27 Nov 2026.</p>
    <h4>How we check</h4>
    <p>Every deal on this page was read from a named source on 27 Nov 2026. A deal is only listed when the source shows both a sale price and a usual price. TRUE LOW means the source called it a record or all-time low; ROUTINE means the cut is small and the source says so. No price was invented.</p>
    <a class="cta big" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </div>`;
}

function route() {
  const hash = location.hash || "#/deals";
  const m = hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const d = DEALS.find((x) => x.id === m[1]);
    if (d) {
      $("detail").innerHTML = detailHtml(d);
      $("detail").hidden = false;
      $("main-list").hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  $("detail").hidden = true;
  $("main-list").hidden = false;
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card && !e.target.closest("a")) {
    location.hash = "#/deal/" + card.dataset.id;
  }
});

window.addEventListener("hashchange", route);

function init() {
  fillSelect("category", ["all", ...new Set(DEALS.map((d) => d.category))]);
  fillSelect("store", ["all", ...new Set(DEALS.map((d) => d.store))]);
  $("compare").innerHTML = COMPARE.map(compareHtml).join("");
  renderStats();
  render();
  $("q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("mindisc").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); render(); });
  $("verdict").addEventListener("change", (e) => { state.verdict = e.target.value; render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("reset").addEventListener("click", resetFilters);
  route();
}

init();
