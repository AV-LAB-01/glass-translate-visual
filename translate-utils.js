/**
 * Glass Translate Visual — pure helpers (V3+).
 *
 * Extracted for unit testing (node --test). No DOM/camera/mic/network.
 * UMD: window.TranslateUtils in browser, module.exports in Node.
 * 600x600 portrait HUD — accessibility aid, not a medical device.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TranslateUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Mirrors inline `Math.max(0, FREE_LIMIT - transCount)` (FREE_LIMIT=5).
  function freeScansLeft(used, freeLimit) {
    var usedN = Number(used) || 0;
    var limit = freeLimit == null ? 5 : Number(freeLimit) || 0;
    var n = limit - usedN;
    return n < 0 ? 0 : n;
  }

  // Truncate OCR-detected text for the HUD overlay (ellipsis preserves char budget).
  function truncate(text, max) {
    var s = typeof text === 'string' ? text : String(text == null ? '' : text);
    if (max == null || s.length <= max) return s;
    if (max <= 1) return s.slice(0, max);
    return s.slice(0, max - 1) + '\u2026';
  }

  // Paywall gate: locked only when not subscribed AND free scans exhausted.
  function paywallActive(used, freeLimit, subscribed) {
    if (subscribed) return false;
    var limit = freeLimit == null ? 5 : Number(freeLimit) || 0;
    return Number(used) >= limit;
  }

  // --- M2: export history to CSV / clipboard (pure, testable) ---
  var CSV_HEADERS = ['Date', 'Source', 'Target', 'Original', 'Translated'];

  function csvCell(v, sep) {
    var s = String(v == null ? '' : v);
    if (s.includes(sep || ',') || /["\r\n]/.test(s)) {
      s = '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  // Build a CSV from localStorage history rows ({from,to,original,translated,ts}).
  function exportTranslations(history, opts) {
    opts = opts || {};
    var sep = opts.sep != null ? opts.sep : ',';
    var headers = Array.isArray(opts.headers) ? opts.headers : CSV_HEADERS;
    var rows = Array.isArray(history) ? history : [];
    var out = [headers.map(v => csvCell(v, sep)).join(sep)];
    for (var i = 0; i < rows.length; i++) {
      var h = rows[i] || {};
      var ts = h.ts != null ? (opts.dateFmt ? opts.dateFmt(h.ts) : (Number.isNaN(new Date(h.ts).getTime()) ? '' : new Date(h.ts).toISOString())) : '';
      out.push([
        csvCell(ts, sep), csvCell(h.from || '', sep), csvCell(h.to || '', sep),
        csvCell(h.original || '', sep), csvCell(h.translated || '', sep)
      ].join(sep));
    }
    return out.join('\n') + '\n';
  }

  // Download/share payload wrapper (DOM triggers the actual save/share).
  function clipPayload(text, filename, type) {
    return { text: String(text == null ? '' : text), filename: String(filename || 'translations.csv'), type: String(type || 'text/csv') };
  }

  return {
    freeScansLeft: freeScansLeft,
    truncate: truncate,
    paywallActive: paywallActive,
    CSV_HEADERS: CSV_HEADERS,
    exportTranslations: exportTranslations,
    clipPayload: clipPayload
  };
});
