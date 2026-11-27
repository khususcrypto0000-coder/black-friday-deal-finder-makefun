// View rendering for DealHawk: deal cards, the deal list and deal pages.
// Pure string building; main.js owns state, routing and events.
import { money, saved, verdictLabel } from "./data.js";

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function verdictClass(v) {
  if (v === "new-low") return "badge-newlow";
  if (v === "strong") return "badge-strong";
  if (v === "routine") return "badge-routine";
  return "badge-inflated";
}

export function dealCard(d) {
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="cat">' + esc(d.category) + '</span>' +
    '<span class="badge ' + verdictClass(d.verdict) + '">' + verdictLabel(d.verdict) + "</span></div>" +
    '<h3 class="card-title"><a href="#/deal/' + esc(d.id) + '">' + esc(d.product) + "</a></h3>" +
    '<p class="card-store">' + esc(d.store) + "</p>" +
    '<p class="card-prices"><span class="sale">' + money(d.sale) + '</span> ' +
    '<span class="usual">' + money(d.usual) + "</span> " +
    '<span class="pct">-' + d.pct + "%</span></p>" +
    '<p class="card-save">You save ' + money(saved(d)) + "</p>" +
    '<p class="card-evidence">' + esc(d.evidence) + "</p>" +
    '<p class="card-checked">Checked ' + esc(d.checked) + "</p>" +
    '<a class="btn" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + " &rarr;</a>" +
    "</article>"
  );
}

export function statsBar(deals) {
  const total = deals.reduce((a, d) => a + saved(d), 0);
  const best = deals.reduce((a, d) => (d.pct > a.pct ? d : a), deals[0]);
  const stores = [...new Set(deals.map((d) => d.store))].length;
  return (
    '<section class="stats" aria-label="Sale summary">' +
    '<div class="stat"><span class="stat-num">' + deals.length + '</span><span class="stat-label">deals checked</span></div>' +
    '<div class="stat"><span class="stat-num">' + stores + '</span><span class="stat-label">stores</span></div>' +
    '<div class="stat"><span class="stat-num">-' + best.pct + '%</span><span class="stat-label">biggest cut</span></div>' +
    '<div class="stat"><span class="stat-num">' + money(total) + '</span><span class="stat-label">total savings</span></div>' +
    "</section>"
  );
}

export function renderList(deals, total, filters) {
  let html = statsBar(deals.length ? deals : total);
  html +=
    '<p class="result-line">Showing <strong>' + deals.length + "</strong> of <strong>" +
    total + "</strong> deals" +
    (filters.active ? " &middot; " + esc(filters.active) : "") +
    "</p>";
  if (deals.length === 0) {
    html +=
      '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
    return html;
  }
  html += '<div class="grid">' + deals.map(dealCard).join("") + "</div>";
  return html;
}

export function renderDetail(d) {
  return (
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="cat">' + esc(d.category) + '</span>' +
    '<span class="badge ' + verdictClass(d.verdict) + '">' + verdictLabel(d.verdict) + "</span></div>" +
    "<h2>" + esc(d.product) + "</h2>" +
    '<p class="detail-store">Sold by <strong>' + esc(d.store) + "</strong></p>" +
    '<p class="detail-prices"><span class="sale big">' + money(d.sale) + '</span> ' +
    '<span class="usual big">' + money(d.usual) + "</span> " +
    '<span class="pct big">-' + d.pct + "%</span></p>" +
    '<p class="detail-save">You save <strong>' + money(saved(d)) + "</strong> off the usual price.</p>" +
    '<p class="detail-note">' + esc(d.note) + "</p>" +
    '<section class="verdict-box"><h3>Is it really a deal?</h3>' +
    "<p><strong>" + verdictLabel(d.verdict) + ".</strong> " + esc(d.evidence) + "</p></section>" +
    '<section class="proof"><h3>How this price was checked</h3>' +
    "<dl>" +
    "<dt>Checked</dt><dd>" + esc(d.checked) + "</dd>" +
    "<dt>Price read in</dt><dd>" + esc(d.source) + "</dd>" +
    "<dt>Sale window</dt><dd>Black Friday Week, Nov 19-30, 2026 (Cyber Monday Nov 30)</dd>" +
    "</dl></section>" +
    '<a class="btn big-btn" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + " &rarr;</a>" +
    '<p class="fineprint">Prices can change during the sale. The link opens the product at ' +
    esc(d.store) + " so you can confirm the price before you buy.</p>" +
    "</article>"
  );
}
