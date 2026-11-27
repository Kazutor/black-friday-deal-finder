// DealSift bootstrap: reads the finder's state from the hash, renders the
// deals, and wires the controls. Every control change re-renders from the
// same state and writes the state back to the hash, so a filtered view can
// be linked to and a screenshot can open it directly.

import { DEALS } from "./deals.js";
import {
  defaultState,
  hashFromState,
  matches,
  sortDeals,
  stateFromHash,
} from "./filters.js";
import {
  renderChips,
  renderDeals,
  renderResultLine,
  renderStats,
  renderStoreOptions,
} from "./render.js";

window.__shotReady = false;

const state = stateFromHash(location.hash);
const searchInput = document.getElementById("search");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const lowsCheckbox = document.getElementById("lows-only");

function applyStateToControls() {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  discountSelect.value = String(state.min);
  sortSelect.value = state.sort;
  lowsCheckbox.checked = state.lowsOnly;
  renderChips(DEALS, state.cat, (cat) => {
    state.cat = cat;
    refresh();
  });
  renderStoreOptions(DEALS, state.store);
  // renderStoreOptions rebuilds the options, so set the value again after it.
  storeSelect.value = state.store;
}

function refresh() {
  window.__shotReady = false;
  const shown = sortDeals(DEALS.filter((d) => matches(d, state)), state.sort);
  renderDeals(shown);
  renderResultLine(shown.length, DEALS.length, state);
  renderChips(DEALS, state.cat, (cat) => {
    state.cat = cat;
    refresh();
  });
  history.replaceState(null, "", hashFromState(state));
}

searchInput.addEventListener("input", () => {
  state.q = searchInput.value.trim();
  refresh();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  state.min = Number.parseInt(discountSelect.value, 10);
  refresh();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});
lowsCheckbox.addEventListener("change", () => {
  state.lowsOnly = lowsCheckbox.checked;
  refresh();
});

window.addEventListener("hashchange", () => {
  Object.assign(state, stateFromHash(location.hash));
  applyStateToControls();
  refresh();
});

renderStats(DEALS);
applyStateToControls();
refresh();

// Expose the state for a quick smoke check in the browser console.
window.__dealsift = { state, total: DEALS.length, defaultState };
