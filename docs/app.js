/* EQ — The Emotional Intelligence Lab · application logic.
   Educational content lives in data.js. All personal data stays in localStorage. */
(function () {
  "use strict";
  var DATA = window.EQ_DATA;
  var DIMS = ["awareness", "regulation", "empathy", "communication", "decision"];
  var DIM_LABELS = { awareness: "Self-awareness", regulation: "Self-regulation", empathy: "Empathy", communication: "Communication", decision: "Decision-making" };
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var KEY = "eq_lab_v1";

  /* ── State ── */
  function blankState() { return { lessonsDone: [], journal: [], challengesDone: {}, assessmentHistory: [], scenarioBest: {} }; }
  var state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || blankState(); } catch (e) { state = blankState(); }
  ["lessonsDone", "journal", "assessmentHistory", "scenarioBest", "challengesDone"].forEach(function (k) {
    if (!state[k]) state[k] = k === "lessonsDone" || k === "journal" || k === "assessmentHistory" ? [] : {};
  });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function dayOfYear(d) { var s = new Date(d.getFullYear(), 0, 0); return Math.floor((d - s) / 86400000); }
  function fmtDate(iso) { var d = new Date(iso); return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) + " · " + d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }); }

  /* ── Toast & heart burst ── */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3400);
  }
  function burst(x, y) {
    if (REDUCED) return;
    var layer = $("#burstLayer"), colours = ["#C4604A", "#E59A87", "#BE9638", "#D98BA6", "#9B8AC4"];
    for (var i = 0; i < 14; i++) {
      var s = document.createElement("span");
      s.className = "burst-heart"; s.textContent = "♥";
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.color = colours[i % colours.length];
      s.style.fontSize = (13 + Math.random() * 17) + "px";
      s.style.setProperty("--dx", (Math.random() * 260 - 130) + "px");
      s.style.setProperty("--dy", (Math.random() * -220 - 30) + "px");
      s.style.setProperty("--rot", (Math.random() * 260 - 130) + "deg");
      layer.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 1500); })(s);
    }
  }
  function burstFrom(el) {
    if (!el) return burst(window.innerWidth / 2, window.innerHeight * 0.7);
    var r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
  }

  /* ── Router ── */
  var VIEWS = ["home", "academy", "simulator", "journal", "assessment", "progress"];
  var currentView = "home";
  function showView(name) {
    if (VIEWS.indexOf(name) < 0) name = "home";
    currentView = name;
    $all(".view").forEach(function (v) { v.classList.toggle("active", v.id === "view-" + name); });
    $all("[data-nav]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === name); });
    $("#burger").setAttribute("aria-expanded", "false");
    $(".nav-links").classList.remove("open");
    updateNav();
    if (name === "progress") renderDashboard();
    if (name === "journal") renderJournal();
    window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
  }
  function updateNav() {
    var nav = $("#topnav");
    var scrolled = currentView !== "home" || window.scrollY > 50;
    nav.classList.toggle("scrolled", scrolled);
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  function route() { showView((location.hash || "#home").slice(1)); }
  window.addEventListener("hashchange", route);
  $all("a[data-nav]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var name = a.getAttribute("data-nav");
      if ((location.hash || "#home").slice(1) === name) { e.preventDefault(); showView(name); }
      if (name === "academy" && a.getAttribute("data-lesson")) selectLesson(a.getAttribute("data-lesson"));
    });
  });
  $("#burger").addEventListener("click", function () {
    var open = $(".nav-links").classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* ── Reveal on scroll ── */
  if ("IntersectionObserver" in window && !REDUCED) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $all(".reveal").forEach(function (el) { io.observe(el); });
  } else { $all(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  /* ── Floating hearts canvas (hero) ── */
  (function hearts() {
    var canvas = $("#heartCanvas"); if (!canvas) return;
    var ctx = canvas.getContext("2d"), W, H, parts = [];
    function resize() {
      var hero = $("#hero"); W = canvas.width = hero.clientWidth; H = canvas.height = hero.clientHeight;
    }
    function spawn(n) {
      parts = [];
      for (var i = 0; i < n; i++) {
        parts.push({ x: Math.random() * W, y: Math.random() * H, s: 6 + Math.random() * 15,
          vy: -(0.18 + Math.random() * 0.45), vx: Math.sin(i) * 0.22, a: 0.12 + Math.random() * 0.3,
          rot: Math.random() * 0.7 - 0.35, ph: Math.random() * 6.28, c: ["#F0A58E", "#E7CE8F", "#D98BA6", "#C4B5E8"][i % 4] });
      }
    }
    function drawHeart(x, y, s, rot) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 24, s / 24);
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.bezierCurveTo(-11, -2, -9, -12, 0, -5);
      ctx.bezierCurveTo(9, -12, 11, -2, 0, 8);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.y += p.vy; p.x += p.vx + Math.sin(t / 1600 + p.ph) * 0.25;
        if (p.y < -24) { p.y = H + 24; p.x = Math.random() * W; }
        if (p.x < -24) p.x = W + 24; if (p.x > W + 24) p.x = -24;
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        drawHeart(p.x, p.y, p.s, p.rot);
      });
      ctx.globalAlpha = 1;
      if (!REDUCED) requestAnimationFrame(frame);
    }
    resize(); spawn(window.innerWidth < 700 ? 22 : 38); frame(0);
    var rto; window.addEventListener("resize", function () { clearTimeout(rto); rto = setTimeout(function () { resize(); spawn(34); if (REDUCED) frame(0); }, 180); });
  })();

  /* ── Home: pillars ── */
  function renderPillars() {
    $("#pillarGrid").innerHTML = DATA.lessons.map(function (l) {
      var done = state.lessonsDone.indexOf(l.id) >= 0;
      return '<button class="pillar-card accent-' + l.accent + '" data-lesson-open="' + l.id + '">' +
        '<span class="pillar-num">' + l.num + ' · ' + esc(l.level) + '</span>' +
        '<span class="pillar-glyph">' + l.glyph + '</span>' +
        '<h3>' + esc(l.title) + '</h3><p>' + esc(l.tagline) + '</p>' +
        '<span class="pillar-meta"><span>' + l.minutes + ' min lesson</span>' +
        (done ? '<span class="pillar-done">Completed ♥</span>' : '<span>Open lesson →</span>') + '</span></button>';
    }).join("");
    $all("[data-lesson-open]").forEach(function (b) {
      b.addEventListener("click", function () {
        location.hash = "academy"; selectLesson(b.getAttribute("data-lesson-open"));
        showView("academy");
      });
    });
  }

  /* ── Academy ── */
  var currentLesson = DATA.lessons[0].id;
  function renderLessonList() {
    $("#lessonList").innerHTML = DATA.lessons.map(function (l) {
      var done = state.lessonsDone.indexOf(l.id) >= 0;
      return '<button class="lesson-tab' + (l.id === currentLesson ? " active" : "") + '" data-lesson="' + l.id + '" role="tab" aria-selected="' + (l.id === currentLesson) + '">' +
        '<span class="lt-num">' + l.num + '</span><span><span class="lt-title">' + l.glyph + ' ' + esc(l.title) + '</span>' +
        '<span class="lt-sub">' + esc(l.level) + ' · ' + l.minutes + ' min</span></span>' +
        (done ? '<span class="lt-check" aria-label="completed">♥</span>' : '') + '</button>';
    }).join("");
    $all("[data-lesson]").forEach(function (b) { b.addEventListener("click", function () { selectLesson(b.getAttribute("data-lesson")); }); });
    var n = state.lessonsDone.length;
    $("#lessonCount").textContent = n + "/5";
    $("#lessonRing").style.strokeDashoffset = (326.7 * (1 - n / 5)).toFixed(1);
    $("#academyMsg").textContent = n === 0 ? "Your journey begins with a single pillar."
      : n < 5 ? "Beautiful — " + n + " of 5 pillars explored. Keep going gently."
      : "All five pillars explored. Now the practice becomes the path. ♥";
  }
  function selectLesson(id) {
    var l = DATA.lessons.filter(function (x) { return x.id === id; })[0] || DATA.lessons[0];
    currentLesson = l.id;
    renderLessonList();
    var done = state.lessonsDone.indexOf(l.id) >= 0;
    var quizHtml = l.quiz.map(function (q, qi) {
      var opts = q.options.map(function (o, oi) {
        return '<button class="quiz-opt" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button>';
      }).join("");
      return '<div class="quiz-q"><p>Q' + (qi + 1) + '. ' + esc(q.q) + '</p><div class="quiz-opts">' + opts +
        '</div><div class="quiz-explain" id="qexp-' + qi + '" hidden></div></div>';
    }).join("");
    $("#lessonDetail").innerHTML =
      '<div class="ld-head"><div><p class="eyebrow ey-dark" style="margin-bottom:8px">Pillar ' + l.num + ' · ' + esc(l.level) + ' · ' + l.minutes + ' min</p>' +
      '<h3 style="font-size:2rem;margin:0">' + l.glyph + ' ' + esc(l.title) + '</h3></div>' +
      '<span class="ld-badge">' + (done ? "♥ Completed" : "In progress") + '</span></div>' +
      '<p style="margin-top:14px;font-family:Fraunces,serif;font-style:italic;font-size:1.15rem;color:var(--ink)">' + esc(l.tagline) + '</p>' +
      '<div class="ld-objective"><strong>Learning objective — </strong>' + esc(l.objective) + '</div>' +
      '<h3>What is it?</h3><p>' + esc(l.intro) + '</p>' +
      '<h3>The psychology</h3><p>' + esc(l.psychology) + '</p>' +
      '<div class="example-box"><strong>' + esc(l.exampleTitle) + '.</strong> ' + esc(l.example) + '</div>' +
      '<h3>Why it matters</h3><ul class="matters">' + l.matters.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join("") + '</ul>' +
      '<h3>In this lesson</h3><div class="topics">' + l.topics.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join("") + '</div>' +
      '<h3>Try it today</h3><ol class="practice-list">' + l.practice.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ol>' +
      '<h3>Reflect</h3><div class="reflect-box">“' + esc(l.reflection) + '”</div>' +
      '<h3>Knowledge check</h3><p style="margin-bottom:4px">No grades here — just honest noticing. Explanations appear either way.</p>' + quizHtml +
      '<div class="lesson-foot"><button class="btn ' + (done ? "btn-ink" : "btn-rose") + '" id="completeLesson">' +
      (done ? "♥ Completed — reread anytime" : "Mark this lesson complete ♥") + '</button>' +
      (done ? '<span class="done-note">Saved on this device.</span>' : '') + '</div>';
    $all(".quiz-opt", $("#lessonDetail")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = +btn.getAttribute("data-q"), oi = +btn.getAttribute("data-o"), q = l.quiz[qi];
        $all('.quiz-opt[data-q="' + qi + '"]', $("#lessonDetail")).forEach(function (b, idx) {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        var ex = $("#qexp-" + qi);
        ex.hidden = false;
        ex.innerHTML = (oi === q.answer ? "<strong>Exactly.</strong> " : "<strong>Not quite — and that's useful.</strong> ") + esc(q.explain);
      });
    });
    $("#completeLesson").addEventListener("click", function () {
      if (state.lessonsDone.indexOf(l.id) < 0) {
        state.lessonsDone.push(l.id); save(); burstFrom(this);
        toast("Lesson complete — beautifully done. ♥");
      } else { toast("Already completed — revisiting is its own practice."); }
      renderPillars(); selectLesson(l.id);
    });
  }

  /* ── Daily challenge (home) ── */
  var todayKey = dateKey();
  var todayIdx = dayOfYear(new Date()) % DATA.challenges.length;
  function renderToday() {
    $("#todayDate").textContent = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    $("#todayText").textContent = DATA.challenges[todayIdx];
    var done = !!state.challengesDone[todayKey];
    $("#todayCard").classList.toggle("done", done);
    var btn = $("#todayDone");
    btn.textContent = done ? "Done today ♥ — well done" : "Mark as done ♥";
    btn.disabled = done;
  }
  $("#todayDone").addEventListener("click", function () {
    state.challengesDone[todayKey] = true; save(); renderToday(); burstFrom(this);
    toast("Challenge complete. Small practice, real change. ♥");
  });

  /* ── Simulator ── */
  var sim = null;
  function dimBars(scores, max) {
    return '<div class="dim-bars">' + DIMS.map(function (d) {
      var pct = Math.round((scores[d] || 0) / max * 100);
      return '<div class="dim-row"><span>' + DIM_LABELS[d] + '</span><span class="track"><span class="fill" style="width:' + pct + '%"></span></span><span class="val">' + (scores[d] || 0) + '/' + max + '</span></div>';
    }).join("") + "</div>";
  }
  function renderSimPicker() {
    $("#simPicker").innerHTML = DATA.scenarios.map(function (s) {
      var best = state.scenarioBest[s.id];
      return '<button class="sim-card' + (sim && sim.scenario.id === s.id ? " active" : "") + '" data-sim="' + s.id + '">' +
        '<span class="glyph">' + s.glyph + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.subtitle) + '</p>' +
        (best ? '<p class="best">Best score ♥ ' + best.total + ' / ' + (s.steps.length * 3 * 5) + '</p>' : '<p class="best">Not yet explored</p>') + '</button>';
    }).join("");
    $all("[data-sim]").forEach(function (b) { b.addEventListener("click", function () { startScenario(b.getAttribute("data-sim")); }); });
  }
  function simPlaceholder() {
    $("#simStage").innerHTML = '<div class="sim-stage"><div class="sim-placeholder"><span class="big-heart">♥</span>' +
      '<h3>Choose a moment above to step inside it.</h3><p style="margin-top:8px">There are no wrong people here — only more or less aware responses.</p></div></div>';
  }
  function startScenario(id) {
    var s = DATA.scenarios.filter(function (x) { return x.id === id; })[0];
    sim = { scenario: s, step: 0, scores: { awareness: 0, regulation: 0, empathy: 0, communication: 0, decision: 0 }, answered: false };
    renderSimPicker(); renderSimStep();
    $("#simStage").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  }
  function renderSimStep() {
    var s = sim.scenario, step = s.steps[sim.step], max = s.steps.length * 3;
    var progress = s.steps.map(function (_, i) { return '<span class="' + (i <= sim.step ? "on" : "") + '"></span>'; }).join("");
    $("#simStage").innerHTML =
      '<div class="sim-stage"><div class="sim-stage-head"><p class="eyebrow ey-light" style="margin-bottom:8px">' + s.glyph + ' ' + esc(s.subtitle) + '</p>' +
      '<h3>' + esc(s.title) + '</h3><p>' + esc(s.situation) + '</p></div>' +
      '<div class="sim-body"><div class="sim-progress">' + progress + '</div>' +
      '<p class="sim-prompt">' + esc(step.prompt) + '</p>' +
      '<div class="sim-choices" id="simChoices">' +
      step.choices.map(function (c, i) { return '<button class="sim-choice" data-choice="' + i + '">' + esc(c.text) + '</button>'; }).join("") +
      '</div><div id="simFeedback"></div></div></div>';
    $all("[data-choice]").forEach(function (b) {
      b.addEventListener("click", function () { answerSim(+b.getAttribute("data-choice"), b); });
    });
  }
  function answerSim(i, btn) {
    if (!sim || sim.answered) return;
    sim.answered = true;
    var s = sim.scenario, step = s.steps[sim.step], choice = step.choices[i];
    DIMS.forEach(function (d) { sim.scores[d] += (choice.scores[d] || 0); });
    $all("[data-choice]").forEach(function (b) { b.disabled = true; b.style.opacity = b === btn ? "1" : ".45"; if (b === btn) b.style.borderColor = "var(--rose)"; });
    var last = sim.step === s.steps.length - 1;
    $("#simFeedback").innerHTML =
      '<div class="sim-feedback"><h4>♥ Honest feedback</h4><p>' + esc(choice.feedback) + '</p>' +
      dimBars(sim.scores, s.steps.length * 3) +
      '<div class="sim-foot"><button class="btn btn-rose" id="simNext">' + (last ? "See the debrief ♥" : "Continue the moment →") + '</button></div></div>';
    $("#simNext").addEventListener("click", function () {
      if (last) finishSim(); else { sim.step++; sim.answered = false; renderSimStep(); }
    });
    $("#simFeedback").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
  }
  function finishSim() {
    var s = sim.scenario, total = DIMS.reduce(function (a, d) { return a + sim.scores[d]; }, 0);
    var maxTotal = s.steps.length * 15;
    var prev = state.scenarioBest[s.id];
    if (!prev || total > prev.total) { state.scenarioBest[s.id] = { total: total, dims: Object.assign({}, sim.scores), at: new Date().toISOString() }; save(); }
    var sorted = DIMS.slice().sort(function (a, b) { return sim.scores[b] - sim.scores[a]; });
    $("#simStage").innerHTML =
      '<div class="sim-stage"><div class="sim-stage-head"><p class="eyebrow ey-light" style="margin-bottom:8px">Debrief · ' + esc(s.title) + '</p>' +
      '<h3>You scored ' + total + ' / ' + maxTotal + '</h3><p>Your strongest dimension here: <strong style="color:var(--gold-soft)">' + DIM_LABELS[sorted[0]] + '</strong>. ' +
      'Your growth edge: <strong style="color:var(--gold-soft)">' + DIM_LABELS[sorted[4]] + '</strong> — every moment offers it.</p></div>' +
      '<div class="sim-body"><div class="debrief-box"><h3>What this moment teaches</h3><p>' + esc(s.debrief) + '</p></div>' +
      dimBars(sim.scores, s.steps.length * 3) +
      '<div class="sim-foot"><button class="btn btn-rose" id="simReplay">Replay this moment</button>' +
      '<button class="btn btn-ink" id="simAnother">Choose another moment</button>' +
      '<a class="btn btn-ink" href="#journal" style="text-decoration:none">Journal about it ♥</a></div></div></div>';
    burstFrom($("#simStage")); toast("Simulation complete — reflection is where it settles in. ♥");
    $("#simReplay").addEventListener("click", function () { startScenario(s.id); });
    $("#simAnother").addEventListener("click", function () { sim = null; renderSimPicker(); simPlaceholder(); window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" }); });
    renderSimPicker();
    $("#simStage").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  }

  /* ── Journal ── */
  var selectedEmotion = null;
  function renderEmotionGrid() {
    $("#emotionGrid").innerHTML = DATA.emotions.map(function (e) {
      return '<button type="button" class="emotion-btn' + (selectedEmotion === e.name ? " selected" : "") + '" data-emotion="' + esc(e.name) + '" role="radio" aria-checked="' + (selectedEmotion === e.name) + '" style="--ec:' + e.color + '">' +
        '<span class="e-emoji">' + e.emoji + '</span>' + esc(e.name) + '</button>';
    }).join("");
    $all("[data-emotion]").forEach(function (b) {
      b.addEventListener("click", function () {
        selectedEmotion = b.getAttribute("data-emotion");
        var em = DATA.emotions.filter(function (x) { return x.name === selectedEmotion; })[0];
        renderEmotionGrid();
        $("#emotionNote").textContent = "“" + em.note + "”";
        $("#journalError").hidden = true;
      });
    });
  }
  function renderJournal() {
    var list = state.journal.slice().sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    $("#entriesList").innerHTML = list.length ? list.map(function (e) {
      function row(label, val) { return val ? '<p><b>' + label + ':</b> ' + esc(val) + '</p>' : ''; }
      return '<article class="entry"><div class="entry-head"><span class="e-emoji">' + e.emoji + '</span><strong>' + esc(e.emotion) + '</strong>' +
        '<span class="intensity">intensity ' + e.intensity + '/10</span><time>' + fmtDate(e.at) + '</time></div>' +
        row("What happened", e.situation) + row("Possible triggers", e.trigger) + row("I thought", e.thought) +
        row("I responded by", e.response) + row("Alternative response", e.alternative) +
        '<button class="entry-del" data-del="' + e.id + '">Delete entry</button></article>';
    }).join("") : '<p class="empty">Nothing here yet. Your future self will thank you for starting.</p>';
    $all("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.journal = state.journal.filter(function (e) { return String(e.id) !== b.getAttribute("data-del"); });
        save(); renderJournal(); toast("Entry deleted. Your journal, your rules.");
      });
    });
    renderPatterns(list);
  }
  function renderPatterns(list) {
    var body = $("#patternBody");
    if (!list.length) { body.innerHTML = '<p class="empty">Save your first entry and patterns will appear here — most-felt emotions, common triggers, and your rhythm over time.</p>'; return; }
    var counts = {}, triggers = {};
    list.forEach(function (e) {
      counts[e.emotion] = (counts[e.emotion] || 0) + 1;
      String(e.trigger || "").split(",").map(function (t) { return t.trim().toLowerCase(); }).filter(Boolean).forEach(function (t) { triggers[t] = (triggers[t] || 0) + 1; });
    });
    var topEmotions = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 5);
    var maxE = Math.max.apply(null, topEmotions.map(function (k) { return counts[k]; }));
    var topTriggers = Object.keys(triggers).sort(function (a, b) { return triggers[b] - triggers[a]; }).slice(0, 5);
    var maxT = topTriggers.length ? triggers[topTriggers[0]] : 1;
    var avg = (list.reduce(function (a, e) { return a + (+e.intensity || 0); }, 0) / list.length).toFixed(1);
    body.innerHTML =
      '<div class="pat-sub">Most-felt emotions · ' + list.length + ' entr' + (list.length === 1 ? "y" : "ies") + ' · avg intensity ' + avg + '/10</div>' +
      topEmotions.map(function (name) {
        var em = DATA.emotions.filter(function (x) { return x.name === name; })[0] || { emoji: "♥", color: "#C4604A" };
        return '<div class="pat-row"><span>' + em.emoji + ' ' + esc(name) + '</span><span class="track"><span class="fill" style="width:' + Math.round(counts[name] / maxE * 100) + '%;background:' + em.color + '"></span></span><span class="n">×' + counts[name] + '</span></div>';
      }).join("") +
      (topTriggers.length ? '<div class="pat-sub">Common triggers</div>' + topTriggers.map(function (t) {
        return '<div class="pat-row"><span>' + esc(t) + '</span><span class="track"><span class="fill" style="width:' + Math.round(triggers[t] / maxT * 100) + '%;background:var(--gold)"></span></span><span class="n">×' + triggers[t] + '</span></div>';
      }).join("") : '<p class="empty" style="margin-top:14px">Add triggers to entries and recurring patterns will surface here.</p>');
  }
  $("#jIntensity").addEventListener("input", function () { $("#intensityOut").textContent = this.value; });
  $("#journalForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!selectedEmotion) { $("#journalError").hidden = false; $("#emotionGrid").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" }); return; }
    var em = DATA.emotions.filter(function (x) { return x.name === selectedEmotion; })[0];
    state.journal.push({
      id: Date.now(), at: new Date().toISOString(), emotion: em.name, emoji: em.emoji,
      intensity: +$("#jIntensity").value,
      situation: $("#jSituation").value.trim(), trigger: $("#jTrigger").value.trim(),
      thought: $("#jThought").value.trim(), response: $("#jResponse").value.trim(), alternative: $("#jAlternative").value.trim()
    });
    save();
    ["jSituation", "jTrigger", "jThought", "jResponse", "jAlternative"].forEach(function (id) { $("#" + id).value = ""; });
    $("#jIntensity").value = 5; $("#intensityOut").textContent = "5";
    renderJournal(); burstFrom(e.target.querySelector(".btn-rose"));
    toast("Entry saved — privately, on this device only. ♥");
  });

  /* ── Assessment ── */
  var answers = new Array(DATA.assessment.length).fill(null);
  function renderAssessment() {
    $("#assessmentQuestions").innerHTML = DATA.assessment.map(function (q, qi) {
      var btns = [1, 2, 3, 4, 5].map(function (v) {
        return '<button type="button" data-aq="' + qi + '" data-val="' + v + '" class="' + (answers[qi] === v ? "sel" : "") + '" aria-pressed="' + (answers[qi] === v) + '">' + v + '</button>';
      }).join("");
      return '<div class="aq-card"><p class="aq-pillar">' + esc(DATA.pillarNames[q.pillar]) + '</p><p>' + esc(q.text) + '</p>' +
        '<div class="aq-scale">' + btns + '</div><div class="aq-scale-labels"><span>1 · Not yet true</span><span>5 · Deeply true</span></div></div>';
    }).join("");
    $all("[data-aq]").forEach(function (b) {
      b.addEventListener("click", function () {
        answers[+b.getAttribute("data-aq")] = +b.getAttribute("data-val");
        $("#assessmentError").hidden = true; renderAssessment();
      });
    });
  }
  $("#assessmentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (answers.some(function (a) { return a === null; })) {
      $("#assessmentError").hidden = false;
      var first = $(".aq-card:not(:has(.sel))") || $("#assessmentQuestions");
      first.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
      return;
    }
    var per = [0, 0, 0, 0, 0], counts = [0, 0, 0, 0, 0];
    DATA.assessment.forEach(function (q, i) { per[q.pillar] += answers[i]; counts[q.pillar]++; });
    var scores = per.map(function (sum, i) { return Math.round(sum / (counts[i] * 5) * 100); });
    var overall = Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / 5);
    state.assessmentHistory.push({ at: new Date().toISOString(), scores: scores, overall: overall });
    save();
    var maxI = scores.indexOf(Math.max.apply(null, scores)), minI = scores.indexOf(Math.min.apply(null, scores));
    var lesson = DATA.lessons[minI];
    $("#assessmentResults").innerHTML =
      '<div class="result-card"><p class="eyebrow ey-light" style="margin-bottom:6px">Your reflective profile</p>' +
      '<h3>Where you stand <em>today</em></h3><div class="resultOverall">' + overall + '<span style="font-size:1.3rem;color:rgba(251,245,236,.6)"> / 100</span></div>' +
      '<p style="color:rgba(251,245,236,.75);font-size:.92rem">A snapshot for learning — not a verdict on who you are.</p>' +
      '<div class="dim-bars" style="margin-top:26px">' + scores.map(function (s, i) {
        return '<div class="dim-row"><span>' + esc(DATA.pillarNames[i]) + '</span><span class="track"><span class="fill" style="width:' + s + '%"></span></span><span class="val">' + s + '</span></div>';
      }).join("") + '</div>' +
      '<div class="result-insights">' +
      '<div class="ri"><h4>♥ Your strength right now</h4><p><strong>' + esc(DATA.pillarNames[maxI]) + '</strong> — the pillar you lean on most. Notice how it shows up this week; strengths used consciously become gifts to others.</p></div>' +
      '<div class="ri"><h4>🌱 Your gentle growth edge</h4><p><strong>' + esc(DATA.pillarNames[minI]) + '</strong>. ' + esc(DATA.pillarTips[minI]) + '</p></div></div>' +
      '<div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn-cream" id="goGrowthLesson">Open the ' + esc(lesson.title) + ' lesson →</button>' +
      '<button class="btn btn-ghost-light" id="retake">Retake assessment</button></div></div>';
    $("#assessmentResults").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    burstFrom($("#assessmentResults .result-card"));
    toast("Profile revealed — saved privately on this device. ♥");
    $("#goGrowthLesson").addEventListener("click", function () { location.hash = "academy"; selectLesson(lesson.id); showView("academy"); });
    $("#retake").addEventListener("click", function () {
      answers = new Array(DATA.assessment.length).fill(null);
      $("#assessmentResults").innerHTML = ""; renderAssessment();
      window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
    });
  });

  /* ── Dashboard ── */
  function renderDashboard() {
    var lessons = state.lessonsDone.length;
    var scenDone = Object.keys(state.scenarioBest).length;
    var lastA = state.assessmentHistory[state.assessmentHistory.length - 1];
    var week = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      week.push({ label: "SMTWTFS"[d.getDay()], on: !!state.challengesDone[dateKey(d)] });
    }
    var totalActivity = lessons + scenDone + state.journal.length + state.assessmentHistory.length + Object.keys(state.challengesDone).length;
    var encourage = totalActivity === 0 ? "Every expert in being human was once a beginner who opened a journal. Start anywhere — even one minute counts."
      : lessons === 5 ? "All five pillars explored. The lessons taught you the map; daily practice now walks the territory. ♥"
      : "Notice the direction, not the speed. Showing up imperfectly, repeatedly, is exactly how this grows.";
    $("#dashboard").innerHTML =
      '<div class="dash-grid">' +
      '<div class="dash-card"><h3>🪞 Learning Academy</h3><p class="dash-big">' + lessons + '<span style="font-size:1.2rem;color:var(--muted)"> / 5</span></p><p>Lessons completed</p>' +
      '<div class="dim-row"><span>Progress</span><span class="track"><span class="fill" style="width:' + (lessons * 20) + '%"></span></span><span class="val">' + (lessons * 20) + '%</span></div></div>' +
      '<div class="dash-card"><h3>🎭 Simulator</h3><p class="dash-big">' + scenDone + '<span style="font-size:1.2rem;color:var(--muted)"> / 4</span></p><p>Moments explored</p>' +
      '<p style="margin-top:10px">' + (scenDone ? Object.keys(state.scenarioBest).map(function (k) {
        var s = DATA.scenarios.filter(function (x) { return x.id === k; })[0];
        return s ? esc(s.title) + ' — best ♥ ' + state.scenarioBest[k].total : '';
      }).filter(Boolean).join("<br>") : "Four real-life moments are waiting in the Simulator.") + '</p></div>' +
      '<div class="dash-card"><h3>❤️ Emotion Journal</h3><p class="dash-big">' + state.journal.length + '</p><p>Private entries saved</p>' +
      (state.journal.length ? '<p style="margin-top:10px">Latest: ' + esc(state.journal[state.journal.length - 1].emoji + " " + state.journal[state.journal.length - 1].emotion) + '</p>' : '<p style="margin-top:10px">Your first honest entry is one minute away.</p>') + '</div>' +
      '<div class="dash-card"><h3>🧭 Latest Assessment</h3>' +
      (lastA ? '<p class="dash-big">' + lastA.overall + '<span style="font-size:1.2rem;color:var(--muted)"> / 100</span></p>' +
        lastA.scores.map(function (s, i) { return '<div class="dim-row"><span>' + esc(DATA.pillarNames[i]) + '</span><span class="track"><span class="fill" style="width:' + s + '%"></span></span><span class="val">' + s + '</span></div>'; }).join("") +
        '<p style="margin-top:10px;font-size:.85rem">Taken ' + esc(fmtDate(lastA.at)) + (state.assessmentHistory.length > 1 ? ' · attempt #' + state.assessmentHistory.length : '') + '</p>'
        : '<p class="dash-big">—</p><p>Take the 15-question assessment to see your five-dimension profile.</p>') + '</div>' +
      '<div class="dash-card"><h3>🌱 Daily Challenges</h3><p class="dash-big">' + Object.keys(state.challengesDone).length + '</p><p>Days practised</p>' +
      '<p style="margin-top:8px;font-size:.85rem;color:var(--muted)">This week</p><div class="week-dots">' + week.map(function (w) { return '<span class="' + (w.on ? "on" : "") + '">' + w.label + '</span>'; }).join("") + '</div></div>' +
      '<div class="dash-card"><h3>♥ Your path so far</h3><p style="margin-top:6px">' +
      (state.lessonsDone.length ? 'Pillars explored: <strong>' + state.lessonsDone.map(function (id) { var l = DATA.lessons.filter(function (x) { return x.id === id; })[0]; return l ? l.glyph + ' ' + esc(l.title) : ''; }).filter(Boolean).join(', ') + '</strong>.' : 'No lessons yet — the Academy&rsquo;s first pillar is a lovely place to begin.') +
      '</p><p style="margin-top:12px"><a class="btn btn-rose btn-sm" href="#academy" style="text-decoration:none">Continue learning →</a></p></div>' +
      '</div>' +
      '<p class="encourage">“' + encourage + '”</p>' +
      '<div class="danger-zone"><button class="btn-danger" id="resetAll">Erase all my data on this device</button>' +
      '<p style="font-size:.85rem;color:var(--muted);margin-top:10px">Journal entries, progress, and assessment history — gone permanently. This cannot be undone.</p></div>';
    var reset = $("#resetAll");
    if (reset) reset.addEventListener("click", function () {
      if (window.confirm("Erase everything EQ has saved on this device? This cannot be undone.")) {
        state = blankState(); save();
        selectedEmotion = null; answers = new Array(DATA.assessment.length).fill(null);
        renderPillars(); renderLessonList(); selectLesson(currentLesson); renderToday(); renderEmotionGrid(); renderJournal(); renderAssessment(); renderSimPicker(); simPlaceholder(); sim = null;
        $("#assessmentResults").innerHTML = "";
        renderDashboard(); toast("All local data erased. A clean page — start whenever you wish.");
      }
    });
    $all("#dashboard a[data-nav]").forEach(function (a) { /* hash routing handles it */ });
  }

  /* ── Init ── */
  renderPillars();
  renderLessonList();
  selectLesson(DATA.lessons[0].id);
  renderToday();
  renderSimPicker();
  simPlaceholder();
  renderEmotionGrid();
  renderJournal();
  renderAssessment();
  route();
  updateNav();
})();
