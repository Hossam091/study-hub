(function () {
  "use strict";
  var DOCS = window.SE_DOCS || [];
  if (!DOCS.length) {
    var pk = document.getElementById("picker"), sb = document.getElementById("scorebar"), em = document.getElementById("empty");
    if (pk) pk.hidden = true;
    if (sb) sb.hidden = true;
    if (em) em.hidden = false;
    return;
  }
  var pkEl = document.getElementById("picker"), sbEl = document.getElementById("scorebar"), emEl = document.getElementById("empty");
  if (emEl) emEl.hidden = true;
  if (pkEl) pkEl.hidden = false;
  if (sbEl) sbEl.hidden = false;
  var LETTERS = ["A", "B", "C", "D", "E"];
  DOCS.forEach(function (d) {
    d.mcq = d.mcq || [];
    d.essay = d.essay || [];
    d.tf = (d.tf || []).map(function (q) {
      return { id: q.id, q: q.q, why: q.why, o: ["True", "False"], a: q.a ? 0 : 1 };
    });
  });
  var state = {};
  var current = null;

  function docState(id) { if (!state[id]) state[id] = {}; return state[id]; }
  function gradeable(doc) { return doc.mcq.length + doc.tf.length; }

  function optionHtml(q, i, kind) {
    var label = kind === "tf" ? (i === 0 ? "T" : "F") : LETTERS[i];
    return '<button class="opt" type="button" data-i="' + i + '">' +
      '<span class="k">' + label + "</span><span>" + q.o[i] + "</span></button>";
  }

  function mcqCard(q, idx, kind) {
    var html = '<article class="qcard" data-q="' + q.id + '" data-kind="' + kind + '">' +
      '<div class="qh"><span class="qn">' + idx + '</span><p class="qt">' + q.q + "</p></div>" +
      (q.ctx ? '<p class="qctx">' + q.ctx + "</p>" : "") +
      (q.img ? '<img class="qimg" src="' + q.img + '" alt="" loading="lazy">' : "") +
      '<div class="opts">';
    for (var i = 0; i < q.o.length; i++) html += optionHtml(q, i, kind);
    html += '</div><p class="why" hidden></p></article>';
    return html;
  }

  function essayCard(q, idx) {
    var html = '<article class="qcard" data-essay="1">' +
      '<div class="qh"><span class="qn">' + idx + '</span><p class="qt">' + q.q + "</p></div>" +
      '<button class="btn" type="button" data-reveal aria-expanded="false">شوف الحل</button>' +
      '<div class="sol" hidden><h4>Worked solution</h4>';
    (q.steps || []).forEach(function (s, i) {
      html += '<div class="step"><span class="n">' + (i + 1) + "</span><div>" + s + "</div></div>";
    });
    if (q.ans) html += '<p class="ans">' + q.ans + "</p>";
    if (q.note) html += '<p class="note">' + q.note + "</p>";
    html += "</div></article>";
    return html;
  }

  function render(id) {
    var doc = DOCS.filter(function (d) { return d.id === id; })[0] || DOCS[0];
    current = doc;
    var host = document.getElementById("doc");
    var out = '<div class="dochead"><h2>' + doc.title + '</h2><span class="meta">' + doc.meta + "</span></div>";
    var lastPart = null;
    out += '<div class="qlist">';
    doc.mcq.forEach(function (q, i) {
      if (q.part && q.part !== lastPart) {
        out += "</div>" + '<div class="sechead"><h3>' + q.part + '</h3><span class="line"></span></div>' + '<div class="qlist">';
        lastPart = q.part;
      }
      out += mcqCard(q, i + 1, "mcq");
    });
    out += "</div>";
    if (doc.tf.length) {
      out += '<div class="sechead"><h3>True or false</h3><span class="line"></span></div><div class="qlist">';
      doc.tf.forEach(function (q, i) { out += mcqCard(q, "T" + (i + 1), "tf"); });
      out += "</div>";
    }
    if (doc.essay.length) {
      out += '<div class="sechead"><h3>Written questions &middot; worked solutions</h3><span class="line"></span></div><div class="qlist">';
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

  function allQuestions(doc) { return doc.mcq.concat(doc.tf); }

  function restore(doc) {
    var st = docState(doc.id);
    Object.keys(st).forEach(function (key) {
      var card = document.querySelector('.qcard[data-q="' + key + '"]');
      if (!card) return;
      var q = allQuestions(doc).filter(function (x) { return x.id === key; })[0];
      if (q) paint(card, q, q.a, st[key]);
    });
  }

  function paint(card, q, picked, correct) {
    card.querySelectorAll(".opt").forEach(function (b, i) {
      b.disabled = true;
      if (i === q.a) b.classList.add("is-right");
      else if (i === picked && !correct) b.classList.add("is-wrong");
      else b.classList.add("is-dim");
    });
    var why = card.querySelector(".why");
    var tag = correct ? '<span class="tag ok">correct</span>' : '<span class="tag no">not this one</span>';
    var text = (q.ow && q.ow[picked]) ? q.ow[picked] : (q.why || "");
    if (!correct && q.ow && q.ow[q.a]) {
      var label = (q.o && q.o[q.a]) ? q.o[q.a] : "The right option";
      text += " <b>" + label + " is the answer.</b> " + q.ow[q.a];
    }
    why.innerHTML = tag + " " + text;
    why.hidden = false;
  }

  function updateScore() {
    var st = docState(current.id), correct = 0;
    Object.keys(st).forEach(function (k) { if (st[k]) correct++; });
    var total = gradeable(current);
    document.getElementById("sc").textContent = correct;
    document.getElementById("tot").textContent = total;
    var answered = Object.keys(st).length;
    document.getElementById("bar").style.width = total ? Math.round(answered / total * 100) + "%" : "0%";
  }

  document.getElementById("picker").innerHTML = DOCS.map(function (d) {
    return '<button type="button" data-id="' + d.id + '" aria-pressed="false">' + d.tab + "</button>";
  }).join("");

  document.getElementById("picker").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-id]");
    if (b) render(b.dataset.id);
  });

  document.getElementById("doc").addEventListener("click", function (e) {
    var rev = e.target.closest("[data-reveal]");
    if (rev) {
      var sol = rev.parentElement.querySelector(".sol");
      var open = sol.hasAttribute("hidden");
      if (open) { sol.removeAttribute("hidden"); rev.textContent = "اخفي الحل"; }
      else { sol.setAttribute("hidden", ""); rev.textContent = "شوف الحل"; }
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
