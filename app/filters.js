// DealSift filters: one place for the rules that decide which deals show,
// in which order, and how a discount is worked out. Every percentage on the
// site comes from discountPct below, computed from the deal's two prices.

export const CATEGORIES = [
  "TVs",
  "Laptops",
  "Apple & wearables",
  "Phones & wearables",
  "Audio",
  "Gaming",
  "Smart home",
  "Kitchen & home",
  "Toys",
  "Streaming",
];

export const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine deal",
};

// A new low beats a strong price beats a routine deal; inside a verdict the
// deeper percentage cut wins. That is what "Best deals first" sorts by.
const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function saving(deal) {
  return deal.usual - deal.sale;
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function matches(deal, state) {
  if (state.cat !== "All" && deal.cat !== state.cat) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (discountPct(deal) < state.min) return false;
  if (state.lowsOnly && deal.verdict !== "new-low") return false;
  if (state.q) {
    const hay = (deal.product + " " + deal.store + " " + deal.cat).toLowerCase();
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.every((w) => hay.includes(w))) return false;
  }
  return true;
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
  } else if (sort === "saving") {
    list.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
  } else if (sort === "price") {
    list.sort((a, b) => a.sale - b.sale || discountPct(b) - discountPct(a));
  } else {
    // Best deals first: verdict rank, then discount, then saving.
    list.sort(
      (a, b) =>
        VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
        discountPct(b) - discountPct(a) ||
        saving(b) - saving(a),
    );
  }
  return list;
}

export function defaultState() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "best", lowsOnly: false };
}

// Read the finder's state from the hash, e.g. #/?q=airpods&cat=TVs&min=40.
// Anything unknown falls back to the default, so a bad link still shows deals.
export function stateFromHash(hash) {
  const state = defaultState();
  const query = (hash || "").replace(/^#\/?\?/, "");
  const params = new URLSearchParams(query);
  state.q = params.get("q") || "";
  const cat = params.get("cat") || "All";
  state.cat = cat === "All" || CATEGORIES.includes(cat) ? cat : "All";
  state.store = params.get("store") || "All";
  const min = Number.parseInt(params.get("min") || "0", 10);
  state.min = [0, 20, 30, 40, 50].includes(min) ? min : 0;
  const sort = params.get("sort") || "best";
  state.sort = ["best", "discount", "saving", "price"].includes(sort) ? sort : "best";
  state.lowsOnly = params.get("lows") === "1";
  return state;
}

export function hashFromState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "best") params.set("sort", state.sort);
  if (state.lowsOnly) params.set("lows", "1");
  const query = params.toString();
  return query ? "#/?" + query : "#/";
}
