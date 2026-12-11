(function () {
  "use strict";
  var DOCS = window.DC_DOCS || [];
  var LETTERS = ["A", "B", "C", "D", "E"];
  DOCS.forEach(function (d) {
    d.mcq = d.mcq || [];
    d.essay = d.essay || [];
    d.tf = (d.tf || []).map(function (q) {
      return { id: q.id, q: q.q, why: q.why, o: ["True", "False"], a: q.a ? 0 : 1 };
    });
  });
  var state = {};      // docId -> { m1: true/false, ... }  (true = answered correctly)
  var current = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function docState(id) {
    if (!state[id]) state[id] = {};
    return state[id];
  }
  function gradeable(doc) {
    return doc.mcq.length + doc.tf.length;
  }

  function optionHtml(q, i, kind) {
    var label = kind === "tf" ? (i === 0 ? "True" : "False") : LETTERS[i];
    return '<button class="opt" type="button" data-i="' + i + '">' +
      '<span class="k">' + label + "</span><span>" + esc(q.o[i]) + "</span></button>";
  }

  function mcqCard(doc, q, idx, kind) {
    var key = q.id;
    var html = '<article class="qcard" data-q="' + key + '" data-kind="' + kind + '">' +
      '<div class="qh"><span class="qn">' + idx + '</span><p class="qt">' + esc(q.q) + "</p></div>" +
      '<div class="opts">';
    for (var i = 0; i < q.o.length; i++) html += optionHtml(q, i, kind);
    html += '</div><p class="why" hidden></p></article>';
    return html;
  }

  function essayCard(q, idx) {
    var html = '<article class="qcard" data-essay="1">' +
      '<div class="qh"><span class="qn">' + idx + '</span><p class="qt">' + esc(q.q) + "</p></div>" +
      '<button class="btn" type="button" data-reveal aria-expanded="false">Show answer</button>' +
      '<div class="sol" hidden><h4>Worked solution</h4>';
    (q.steps || []).forEach(function (s, i) {
      html += '<div class="step"><span class="n">' + (i + 1) + "</span><p>" + s + "</p></div>";
    });
    if (q.fig) html += q.fig + (q.figcap ? '<p class="figcap">' + esc(q.figcap) + "</p>" : "");
    if (q.ans) html += '<p class="ans">' + q.ans + "</p>";
    if (q.note) html += '<p class="note">' + q.note + "</p>";
    html += "</div></article>";
    return html;
  }

  function render(id) {
    var doc = DOCS.filter(function (d) { return d.id === id; })[0] || DOCS[0];
    current = doc;
    var host = document.getElementById("doc");
    var out = '<div class="dochead"><h2>' + esc(doc.title) + '</h2><span class="meta">' + esc(doc.meta) + "</span></div>";

    var sections = doc.kind === "exam" ? ["tf", "mcq"] : ["mcq", "tf"];
    sections.forEach(function (kind) {
      var list = doc[kind];
      if (!list || !list.length) return;
      out += '<div class="sechead"><h3>' + (kind === "tf" ? "True or false" : "Multiple choice") +
        '</h3><span class="line"></span></div><div class="qlist">';
      list.forEach(function (q, i) { out += mcqCard(doc, q, i + 1, kind); });
      out += "</div>";
    });
    if (doc.essay.length) {
      out += '<div class="sechead"><h3>Written questions</h3><span class="line"></span></div><div class="qlist">';
      doc.essay.forEach(function (q, i) { out += essayCard(q, "E" + (i + 1)); });
      out += "</div>";
    }
    host.innerHTML = out;
    restore(doc);
    updateScore();
    try { history.replaceState(null, "", "#" + doc.id); } catch (e) {}
    document.querySelectorAll("#picker button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.id === doc.id ? "true" : "false");
    });
  }

  function restore(doc) {
    var st = docState(doc.id);
    Object.keys(st).forEach(function (key) {
      var card = document.querySelector('.qcard[data-q="' + key + '"]');
      if (!card) return;
      var q = allQuestions(doc).filter(function (x) { return x.id === key; })[0];
      if (q) paint(card, q, q.a, st[key]);
    });
  }

  function allQuestions(doc) {
    return doc.mcq.map(function (q) { return q; }).concat(doc.tf.map(function (q) { return q; }));
  }

  function paint(card, q, picked, correct) {
    var opts = card.querySelectorAll(".opt");
    opts.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.a) b.classList.add("is-right");
      else if (i === picked && !correct) b.classList.add("is-wrong");
      else b.classList.add("is-dim");
    });
    var why = card.querySelector(".why");
    var tag = correct ? '<span class="tag ok">correct</span>' : '<span class="tag no">not this one</span>';
    why.innerHTML = tag + " " + (q.why || "");
    why.hidden = false;
  }

  function updateScore() {
    var st = docState(current.id);
    var correct = 0;
    Object.keys(st).forEach(function (k) { if (st[k]) correct++; });
    var total = gradeable(current);
    document.getElementById("sc").textContent = correct;
    document.getElementById("tot").textContent = total;
    var answered = Object.keys(st).length;
    document.getElementById("bar").style.width = total ? Math.round(answered / total * 100) + "%" : "0%";
  }

  document.getElementById("picker").innerHTML = DOCS.map(function (d) {
    return '<button type="button" data-id="' + d.id + '" aria-pressed="false">' + esc(d.tab) + "</button>";
  }).join('<span class="sep"></span>');

  document.getElementById("picker").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-id]");
    if (b) render(b.dataset.id);
  });

  document.getElementById("doc").addEventListener("click", function (e) {
    var rev = e.target.closest("[data-reveal]");
    if (rev) {
      var sol = rev.parentElement.querySelector(".sol");
      var open = sol.hasAttribute("hidden");
      if (open) { sol.removeAttribute("hidden"); rev.textContent = "Hide answer"; }
      else { sol.setAttribute("hidden", ""); rev.textContent = "Show answer"; }
      rev.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }
    var opt = e.target.closest(".opt");
    if (!opt || opt.disabled) return;
    var card = opt.closest(".qcard");
    var key = card.dataset.q;
    var st = docState(current.id);
    if (st.hasOwnProperty(key)) return;
    var q = allQuestions(current).filter(function (x) { return x.id === key; })[0];
    if (!q) return;
    var picked = Number(opt.dataset.i);
    var correct = picked === q.a;
    st[key] = correct;
    paint(card, q, picked, correct);
    updateScore();
  });

  document.getElementById("reset").addEventListener("click", function () {
    state[current.id] = {};
    render(current.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", function () {
    var id = (location.hash || "").replace("#", "");
    if (id && (!current || id !== current.id) && DOCS.some(function (d) { return d.id === id; })) render(id);
  });

  var start = (location.hash || "").replace("#", "");
  render(DOCS.some(function (d) { return d.id === start; }) ? start : DOCS[0].id);
})();
