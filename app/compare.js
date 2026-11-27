// DealSift cross-store comparison: deals that share a `group` are the same
// product sold at more than one store. This module gathers those groups and
// orders each one cheapest first, so a card can show where the same product
// costs least — and a shopper can see when a store is not the cheapest.

import { money } from "./filters.js";

export function groupsOf(deals) {
  const groups = new Map();
  for (const deal of deals) {
    if (!deal.group) continue;
    if (!groups.has(deal.group)) groups.set(deal.group, []);
    groups.get(deal.group).push(deal);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => a.sale - b.sale);
  }
  return groups;
}

// The other stores selling this deal's product, cheapest first, each with
// its price. The deal itself is left out — the card already shows its price.
export function otherStores(deal, groups) {
  const list = groups.get(deal.group);
  if (!list || list.length < 2) return [];
  return list.filter((d) => d.id !== deal.id);
}

export function bestPrice(deal, groups) {
  const list = groups.get(deal.group);
  if (!list || list.length < 2) return null;
  return list[0];
}

export function compareLines(deal, groups) {
  const others = otherStores(deal, groups);
  if (others.length === 0) return "";
  const sorted = [deal, ...others].sort((a, b) => a.sale - b.sale);
  const rows = sorted
    .map(
      (d) =>
        `<li class="${d.id === sorted[0].id ? "best" : ""}"><span>${escapeHtml(d.store)}</span><span>${money(d.sale)}${d.unit || ""}</span></li>`,
    )
    .join("");
  return `<div class="compare"><div class="compare-title">Same product at other stores</div><ul>${rows}</ul></div>`;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
