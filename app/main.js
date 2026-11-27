// DealHawk app logic: hash routing, search, filters and sorting.
// The list reads its controls; the detail page reads the deal id from the hash.
import { DEALS, CATEGORIES, STORES, CHECKED_AT } from "./data.js";
import { renderList, renderDetail, esc } from "./views.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("min");
const sortSelect = document.getElementById("sort");
const clearBtn = document.getElementById("clear");
const countEl = document.getElementById("count");

function fillSelects() {
  for (const c of CATEGORIES) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    catSelect.appendChild(o);
  }
  for (const s of STORES) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.appendChild(o);
  }
}

function readState() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    cat: catSelect.value,
    store: storeSelect.value,
    min: parseInt(minSelect.value, 10) || 0,
    sort: sortSelect.value,
  };
}

function describeFilters(s) {
  const bits = [];
  if (s.q) bits.push('"' + s.q + '"');
  if (s.cat) bits.push(s.cat);
  if (s.store) bits.push(s.store);
  if (s.min) bits.push(s.min + "% off or more");
  if (s.sort === "discount") bits.push("biggest discount first");
  if (s.sort === "price") bits.push("lowest price first");
  if (s.sort === "saving") bits.push("biggest saving first");
  return bits.join(" · ");
}

function applyFilters() {
  const s = readState();
  let list = DEALS.filter((d) => {
    if (s.q && !d.product.toLowerCase().includes(s.q)) return false;
    if (s.cat && d.category !== s.cat) return false;
    if (s.store && d.store !== s.store) return false;
    if (d.pct < s.min) return false;
    return true;
  });
  if (s.sort === "discount") list = [...list].sort((a, b) => b.pct - a.pct);
  if (s.sort === "price") list = [...list].sort((a, b) => a.sale - b.sale);
  if (s.sort === "saving")
    list = [...list].sort((a, b) => b.usual - b.sale - (a.usual - a.sale));
  countEl.textContent = list.length + " of " + DEALS.length + " deals";
  app.innerHTML = renderList(list, DEALS.length, { active: describeFilters(s) });
}

function parseHash() {
  const raw = window.location.hash || "#/";
  const [path, query] = raw.slice(1).split("?");
  const params = new URLSearchParams(query || "");
  return { path, params };
}

function applyHashFilters(params) {
  const cat = params.get("cat") || "";
  const store = params.get("store") || "";
  const min = params.get("min") || "0";
  const sort = params.get("sort") || "discount";
  const q = params.get("q") || "";
  if (CATEGORIES.includes(cat)) catSelect.value = cat;
  if (STORES.includes(store)) storeSelect.value = store;
  if (["0", "20", "30", "40", "50"].includes(min)) minSelect.value = min;
  if (["discount", "price", "saving"].includes(sort)) sortSelect.value = sort;
  searchInput.value = q;
}

function route() {
  const { path, params } = parseHash();
  const dealMatch = path.match(/^\/deal\/([\w-]+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    if (deal) {
      app.innerHTML = renderDetail(deal);
      document.getElementById("filters").style.display = "none";
      window.scrollTo(0, 0);
      return;
    }
  }
  document.getElementById("filters").style.display = "";
  if (params.toString()) applyHashFilters(params);
  applyFilters();
}

function resetFilters() {
  searchInput.value = "";
  catSelect.value = "";
  storeSelect.value = "";
  minSelect.value = "0";
  sortSelect.value = "discount";
  applyFilters();
}

fillSelects();
document.getElementById("checked-note").textContent =
  "All prices checked " + CHECKED_AT + " · Black Friday Week Nov 19-30, 2026";
searchInput.addEventListener("input", applyFilters);
catSelect.addEventListener("change", applyFilters);
storeSelect.addEventListener("change", applyFilters);
minSelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
clearBtn.addEventListener("click", resetFilters);
window.addEventListener("hashchange", route);
route();
