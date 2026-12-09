

(function (root) {
  'use strict';
  var MAX = 500;
  var okHere = {};
  function keyOf(token) { return 'ember.unlipolicy.' + String(token || ''); }
  function seenIds(store, token) {
    try { var v = JSON.parse(store.getItem(keyOf(token)) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }

  function pending(item, store, token) {
    if (!item) return '';
    var p = String(item.unli_policy == null ? '' : item.unli_policy).trim();
    if (!p) return '';
    if (okHere[keyOf(token) + '#' + item.id] || seenIds(store, token).indexOf(item.id) >= 0) return '';
    return p.length > MAX ? p.slice(0, MAX) : p;
  }

  function ack(item, store, token) {
    if (!item) return;
    okHere[keyOf(token) + '#' + item.id] = true;
    var ids = seenIds(store, token);
    if (ids.indexOf(item.id) < 0) ids.push(item.id);
    try { store.setItem(keyOf(token), JSON.stringify(ids)); } catch (e) {  }
  }
  var api = { pending: pending, ack: ack, MAX: MAX };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.UnliPolicy = api;
})(typeof window !== 'undefined' ? window : globalThis);
