// DealSift rendering: turns the filtered deal list into cards, the summary
// strip, and the category chips. All text from the data is escaped; the only
// markup built here is the card's own structure.

import { CATEGORIES, VERDICT_LABEL, discountPct, money, saving } from "./filters.js";
import { compareLines, escapeHtml, groupsOf } from "./compare.js";

export function cardHtml(deal, groups) {
  const pct = discountPct(deal);
  const unit = deal.unit || "";
  const verdictClass = "verdict-" + deal.verdict;
  const verdictLabel = VERDICT_LABEL[deal.verdict];
  const term = deal.term ? `<p class="term">${escapeHtml(deal.term)}</p>` : "";
  return `<article class="card">
  <div class="card-top"><span class="store">${escapeHtml(deal.store)}</span><span class="cat">${escapeHtml(deal.cat)}</span></div>
  <h2>${escapeHtml(deal.product)}</h2>
  <div class="price-row">
    <span class="sale-price">${money(deal.sale)}<span class="unit">${escapeHtml(unit)}</span></span>
    <span class="usual-price">${money(deal.usual)}${escapeHtml(unit)}</span>
    <span class="discount-badge">${pct}% off</span>
    <span class="saving">Save ${money(saving(deal))}</span>
  </div>
  <span class="verdict ${verdictClass}"><span class="dot" aria-hidden="true"></span>${verdictLabel}</span>
  <p class="why">${escapeHtml(deal.why)}</p>
  ${term}
  ${compareLines(deal, groups)}
  <p class="checked">Checked ${escapeHtml(deal.checked)} · ${escapeHtml(deal.source)}</p>
  <a class="store-link" href="${escapeHtml(deal.link)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
</article>`;
}

export function renderDeals(deals) {
  const groups = groupsOf(deals);
  const box = document.getElementById("deals");
  box.innerHTML = deals.map((d) => cardHtml(d, groups)).join("");
  document.getElementById("empty").hidden = deals.length > 0;
  window.__shotReady = true;
}

export function renderStats(allDeals) {
  const stores = new Set(allDeals.map((d) => d.store)).size;
  const totalSaving = allDeals.reduce((sum, d) => sum + (d.usual - d.sale), 0);
  const newLows = allDeals.filter((d) => d.verdict === "new-low").length;
  const best = Math.max(...allDeals.map((d) => discountPct(d)));
  document.getElementById("stats").innerHTML =
    `<span><b>${allDeals.length}</b> deals</span>` +
    `<span><b>${stores}</b> stores</span>` +
    `<span><b>${newLows}</b> new lows</span>` +
    `<span>up to <b>${best}%</b> off</span>` +
    `<span><b>${money(totalSaving)}</b> total savings</span>` +
    `<span>checked <b>20–27 Nov 2026</b></span>`;
}

export function renderChips(allDeals, activeCat, onPick) {
  const box = document.getElementById("category-chips");
  const counts = {};
  for (const deal of allDeals) counts[deal.cat] = (counts[deal.cat] || 0) + 1;
  const cats = ["All", ...CATEGORIES];
  box.innerHTML = cats
    .map((cat) => {
      const count = cat === "All" ? allDeals.length : counts[cat] || 0;
      const pressed = cat === activeCat ? "true" : "false";
      return `<button type="button" class="chip" data-cat="${escapeHtml(cat)}" aria-pressed="${pressed}">${escapeHtml(cat)} <span class="count">${count}</span></button>`;
    })
    .join("");
  box.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => onPick(button.dataset.cat));
  });
}

export function renderStoreOptions(allDeals, activeStore) {
  const select = document.getElementById("store-filter");
  const stores = [...new Set(allDeals.map((d) => d.store))].sort();
  select.innerHTML =
    `<option value="All">All stores</option>` +
    stores
      .map(
        (store) =>
          `<option value="${escapeHtml(store)}"${store === activeStore ? " selected" : ""}>${escapeHtml(store)}</option>`,
      )
      .join("");
}

export function renderResultLine(shown, total, state) {
  const line = document.getElementById("result-line");
  const bits = [];
  if (state.q) bits.push(`matching “${state.q}”`);
  if (state.cat !== "All") bits.push(`in ${state.cat}`);
  if (state.store !== "All") bits.push(`at ${state.store}`);
  if (state.min) bits.push(`${state.min}% off or more`);
  if (state.lowsOnly) bits.push("new lows only");
  const what = bits.length ? bits.join(", ") : "all deals";
  line.innerHTML = `Showing <b>${shown}</b> of <b>${total}</b> deals — ${escapeHtml(what)}.`;
}
