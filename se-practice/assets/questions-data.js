/* Software Engineering — questions.
   The questions page reads this array; adding a sheet later means pushing one object here and nothing else.
   Each entry: { id, tab, title, meta, mcq:[], tf:[], essay:[] } with the same shapes used on the
   Linear Algebra practice page: mcq/tf carry { id, q, o:[...], a:index, why }, essay carries
   { id, q, steps:[...], ans, note }. Math helpers MX(), AU(), FR(), M() are available below. */
window.SE_DOCS = window.SE_DOCS || [];

function MX(s) {
  var rows = s.split(';').map(function (r) { return r.trim().split(/\s+/); });
  var n = rows[0].length, out = '';
  rows.forEach(function (r) { r.forEach(function (c) { out += '<span>' + c + '</span>'; }); });
  return '<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:repeat(' + n + ',auto)">' + out + '</span><span class="br r"></span></span>';
}
function AU(s) {
  var L = [], R = [];
  s.split(';').forEach(function (r) { var p = r.split('|'); L.push(p[0].trim().split(/\s+/)); R.push(p[1].trim().split(/\s+/)); });
  var lc = L[0].length, rc = R[0].length, lh = '', rh = '';
  L.forEach(function (r) { r.forEach(function (c) { lh += '<span>' + c + '</span>'; }); });
  R.forEach(function (r) { r.forEach(function (c) { rh += '<span>' + c + '</span>'; }); });
  return '<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:repeat(' + lc + ',auto)">' + lh +
    '</span><span class="br" style="width:0;flex:0 0 0;border:0;border-left:1.4px solid #55688a"></span><span class="g" style="grid-template-columns:repeat(' + rc + ',auto)">' + rh +
    '</span><span class="br r"></span></span>';
}
function FR(a, b) { return '<span class="frac"><span class="n">' + a + '</span><span class="d">' + b + '</span></span>'; }
function M(s) { return '<span class="m">' + s + '</span>'; }
