/* Software Engineering — renders the section lessons from assets/sections-data.js.
   With an empty array the page keeps its empty state; with entries it builds the same rows
   the Linear Algebra sections index uses. */
(function () {
  "use strict";
  var S = window.SE_SECTIONS || [];
  var list = document.getElementById("list");
  var empty = document.getElementById("empty");
  var count = document.getElementById("count");
  if (count) count.textContent = S.length ? S.length + (S.length === 1 ? " lesson" : " lessons") : "0 lessons";
  if (!S.length) {
    if (list) list.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  if (list) list.hidden = false;
  var arrow = '<span class="go">&#8599;</span>';
  list.innerHTML = S.map(function (s) {
    var tgt = s.target ? ' target="' + s.target + '" rel="noopener"' : "";
    return '<a class="scard" href="' + s.href + '"' + tgt + '>' +
      '<span class="num">' + s.n + '</span>' +
      '<span class="t"><b>' + s.title + '</b><span>' + s.sub + '</span></span>' +
      arrow + '</a>';
  }).join("");
})();
