/* Safe Sphere — app shell + shared UI helpers.
   Every page sets <body data-page data-title [data-back]> and puts its content in <main id="page">.
   All pages live one folder below /prototype, so "../" is the prototype root. */

(function () {
  "use strict";

  // ---------- Theme (before first paint) ----------
  var THEME_KEY = "ss-theme";
  function storedTheme() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function applyTheme(t) {
    if (t === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }
  var initial = storedTheme() || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initial);

  var D = window.SS_DATA;
  var ROOT = "../";

  var NAV = [
    { id: "home",     label: "Home",       icon: "home",          href: "screens/dashboard.html" },
    { id: "missions", label: "Missions",   icon: "assignment",    href: "screens/missions.html" },
    { id: "map",      label: "Map",        icon: "map",           href: "screens/map.html" },
    { id: "reports",  label: "Reports",    icon: "bar_chart",     href: "screens/reports.html" },
    { id: "training", label: "Training",   icon: "school",        href: "screens/training.html" },
    { id: "help",     label: "Quick help", icon: "support",       href: "screens/quick-help.html" },
    { id: "settings", label: "Settings",   icon: "settings",      href: "screens/settings.html" }
  ];

  var LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--md-sys-color-tertiary)" stroke-width="3"/><circle cx="20" cy="14" r="4" fill="var(--md-sys-color-primary)"/><path d="M8 25c4-3 8-3 12 0s8 3 12 0" fill="none" stroke="var(--md-sys-color-primary)" stroke-width="3" stroke-linecap="round"/></svg>';

  // ---------- Small helpers ----------
  var SS = window.SS = {};
  SS.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  SS.icon = function (name, cls) { return '<span class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true">' + name + "</span>"; };
  SS.ago = function (min) {
    if (min < 60) return min + " min ago";
    if (min < 1440) return Math.round(min / 60) + " h ago";
    return Math.round(min / 1440) + " d ago";
  };
  SS.coords = function (lat, lng) { return lat.toFixed(4) + "° N, " + lng.toFixed(4) + "° E"; };
  SS.mission = function (id) { return D.missions.filter(function (m) { return m.id === id; })[0]; };
  SS.param = function (k) { return new URLSearchParams(location.search).get(k); };

  // ---------- Profile edits (Profile screen), kept in this browser and applied before any page draws ----------
  var PROFILE_KEY = "ss-profile";
  SS.saveProfile = function (p) { try { if (p) localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); else localStorage.removeItem(PROFILE_KEY); } catch (e) {} };
  (function applyProfile() {
    var p; try { p = JSON.parse(localStorage.getItem(PROFILE_KEY)); } catch (e) {}
    if (!p) return;
    var r = D.responder;
    ["name", "email", "phone"].forEach(function (k) { if (p[k]) r[k] = p[k]; });
    if (p.emergencyContact) r.emergencyContact = p.emergencyContact;
    r.initials = r.name.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  })();

  // ---------- Mission state (accept, stage, complete), shared by every screen via the browser ----------
  // Stored as { id: { state, stage, times } } on top of data.js
  var MS_KEY = "ss-missions";
  function msMap() { try { return JSON.parse(localStorage.getItem(MS_KEY)) || {}; } catch (e) { return {}; } }
  (function applyStored() {
    var st = msMap();
    D.missions.forEach(function (m) {
      var o = st[m.id]; if (!o) return;
      m.state = o.state;
      if (o.stage == null) delete m.stage; else m.stage = o.stage;
      if (o.times) m.times = o.times;
      if (o.day) m.day = o.day;
    });
  })();
  function hhmm() { return new Date().toTimeString().slice(0, 5); }
  SS.saveMission = function (m) {
    var st = msMap(); st[m.id] = { state: m.state, stage: m.stage, times: m.times, day: m.day };
    try { localStorage.setItem(MS_KEY, JSON.stringify(st)); } catch (e) {}
  };
  // A responder holds at most 3 active missions; the 4th needs command's approval (decision 2026-10-28)
  SS.MAX_ACTIVE = 3;
  // Furthest along first, then earliest accepted: [0] is the mission Home, Map and Quick help show
  SS.activeMissions = function () {
    return D.missions.filter(function (m) { return m.state === "active"; })
      .sort(function (a, b) { return (b.stage || 0) - (a.stage || 0) || String(a.times && a.times[0]).localeCompare(String(b.times && b.times[0])); });
  };
  // Your numbers for a set of days (ISO dates), counted from mission records + the week's per-day figures,
  // so Home's Today tiles, Reports and Mission history always agree (audit M1)
  SS.stats = function (days) {
    var mine = D.missions.filter(function (m) { return m.state !== "available" && days.indexOf(m.day) > -1; });
    var done = mine.filter(function (m) { return m.state === "completed"; });
    var perDay = D.week.days.filter(function (d) { return days.indexOf(d.day) > -1 && d.alerts != null; });
    var worked = perDay.filter(function (d) { return d.responseMin != null; });
    // Average response per mission: each day's average counts once for every mission accepted that day
    var weight = function (d) { return mine.filter(function (m) { return m.day === d.day; }).length; };
    var wSum = worked.reduce(function (t, d) { return t + weight(d); }, 0);
    var sum = function (arr, k) { return arr.reduce(function (t, x) { return t + (x[k] || 0); }, 0); };
    return {
      alerts: sum(perDay, "alerts"), accepted: mine.length, completed: done.length, rescued: sum(done, "rescued"),
      responseMin: !worked.length ? null : wSum ? Math.round(worked.reduce(function (t, d) { return t + d.responseMin * weight(d); }, 0) / wSum) : Math.round(sum(worked, "responseMin") / worked.length),
      // A zone is the locality (first part of the area), counted once however many missions went there
      fieldMin: sum(perDay, "fieldMin"), zones: SS.zonesOf(mine).length, missions: mine
    };
  };
  // Localities you worked in: [{ name, district, missions: [...] }], most missions first
  SS.zonesOf = function (list) {
    var by = {};
    list.forEach(function (m) {
      var parts = m.area.split(","), name = parts[0].trim();
      (by[name] = by[name] || { name: name, district: (parts[1] || "").trim(), missions: [] }).missions.push(m);
    });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.missions.length - a.missions.length || a.name.localeCompare(b.name); });
  };
  // ---------- Training progress (browser), on top of the data's starting point ----------
  // { lessonId: { done: [sectionIndex…], score: n, completedOn: "29 Oct" } }
  var TR_KEY = "ss-training";
  SS.progress = function (id) {
    var all; try { all = JSON.parse(localStorage.getItem(TR_KEY)); } catch (e) {}
    var p = (all && all[id]) || (D.training.seed[id]) || {};
    return { done: (p.done || []).slice(), score: p.score, completedOn: p.completedOn };
  };
  SS.saveProgress = function (id, p) {
    var all; try { all = JSON.parse(localStorage.getItem(TR_KEY)) || {}; } catch (e) { all = {}; }
    Object.keys(D.training.seed).forEach(function (k) { if (!(k in all)) all[k] = D.training.seed[k]; });
    all[id] = p; try { localStorage.setItem(TR_KEY, JSON.stringify(all)); } catch (e) {}
  };
  // 0–100: sections read count for most of it; passing the check finishes it
  SS.lessonPct = function (id) {
    var L = D.training.lessons[id], p = SS.progress(id);
    if (p.completedOn) return 100;
    return Math.min(95, Math.round(p.done.length / L.sections.length * 100));   // the short check finishes the last 5%
  };

  SS.fmtMin = function (min) { return Math.floor(min / 60) + " h " + (min % 60) + " m"; };
  SS.canAccept = function () { return SS.activeMissions().length < SS.MAX_ACTIVE; };
  SS.accept = function (m) {
    m.state = "active"; m.stage = 0; m.times = [hhmm(), null, null, null]; m.day = D.todayDate;
    if (m.log) m.log.unshift({ t: m.times[0], text: "You accepted the mission", icon: "check_circle" });
    SS.setRequest(m.id, null); SS.saveMission(m);
  };
  SS.unaccept = function (m) {
    m.state = "available"; delete m.stage; m.times = null; delete m.day;
    if (m.log && m.log[0] && m.log[0].text === "You accepted the mission") m.log.shift();
    SS.saveMission(m);
  };

  // 4th-mission requests to command { id: "HH:MM" }
  var RQ_KEY = "ss-requests";
  SS.requests = function () { try { return JSON.parse(localStorage.getItem(RQ_KEY)) || {}; } catch (e) { return {}; } };
  SS.setRequest = function (id, time) { var r = SS.requests(); if (time) r[id] = time; else delete r[id]; try { localStorage.setItem(RQ_KEY, JSON.stringify(r)); } catch (e) {} };
  // The Accept slot on every card and screen: Accept, or Ask command at the limit, or Cancel request once sent
  SS.acceptButton = function (m, opts) {
    opts = opts || {};
    if (SS.requests()[m.id]) return '<button class="btn btn-outlined" data-cancel-request="' + m.id + '">Cancel request</button>';
    if (!SS.canAccept()) return '<button class="btn btn-filled" data-request="' + m.id + '" title="You have ' + SS.MAX_ACTIVE + ' active missions. Ask command to approve this one">' + (opts.icon ? SS.icon("send") : "") + 'Ask command</button>';
    return '<button class="btn btn-filled" data-accept="' + m.id + '">' + (opts.icon ? SS.icon("check") : "") + (opts.label || "Accept") + '</button>';
  };
  function missionsChanged() { document.dispatchEvent(new CustomEvent("ss:missions")); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-request],[data-cancel-request]"); if (!b) return;
    if (b.dataset.request) {
      var id = b.dataset.request;
      SS.setRequest(id, hhmm()); missionsChanged();
      SS.snackbar("You have " + SS.MAX_ACTIVE + " active missions. Request for " + id + " sent to " + D.command.name + ".", "Undo", function () { SS.setRequest(id, null); missionsChanged(); });
    } else {
      SS.setRequest(b.dataset.cancelRequest, null); missionsChanged();
      SS.snackbar("Request cancelled. Command notified.");
    }
  });

  // ---------- Priority / status chips ----------
  SS.priorityChip = function (p) {
    var m = D.priorities[p];
    return '<span class="priority ' + p + '">' + SS.icon(m.icon) + m.label + "</span>";
  };
  SS.statusChip = function (m) {
    if (m.state === "available") return '<span class="status new">New alert</span>';
    if (m.state === "completed") return '<span class="status done">Completed</span>';
    return '<span class="status active">' + D.stages[m.stage] + "</span>";
  };

  // ---------- Mission card (single component, audit C2/C5/M5) ----------
  SS.missionCard = function (m, opts) {
    opts = opts || {};
    var t = D.types[m.type];
    var people = m.people + (m.peoplePlus ? "+" : "") + " people";
    var href = ROOT + "screens/mission-details.html?id=" + m.id;

    // Minimal variant (Home) — vertical, after the Final PDF card:
    // title row, stacked "Label: value" lines, two equal buttons at the bottom
    if (opts.minimal) {
      return '' +
        '<article class="mission minimal ' + m.priority + '" data-id="' + m.id + '">' +
          '<div class="band" aria-hidden="true"></div>' +
          '<div class="body">' +
            '<div class="head"><h3 class="type">' + SS.icon(t.icon) + t.label + "</h3>" + SS.priorityChip(m.priority) + "</div>" +
            '<dl class="facts-v">' +
              "<div><dt>People</dt><dd>" + (m.people + (m.peoplePlus ? "+" : "")) + "</dd></div>" +
              "<div><dt>Location</dt><dd>" + SS.esc(m.area) + "</dd></div>" +
              "<div><dt>Distance</dt><dd>" + m.distanceKm + " km</dd></div>" +
              "<div><dt>Reported</dt><dd>" + SS.ago(m.reportedMin) + "</dd></div>" +
            "</dl>" +
            '<div class="actions-v">' +
              SS.acceptButton(m) +
              '<a class="btn btn-outlined" href="' + href + '">View details</a>' +
            "</div>" +
          "</div>" +
        "</article>";
    }

    var actions = "";
    if (m.state === "available") {
      actions = SS.acceptButton(m, { icon: true }) +
                '<a class="btn btn-text" href="' + ROOT + "screens/mission-details.html?id=" + m.id + '">Details</a>';
    } else if (m.state === "active") {
      actions = '<a class="btn btn-filled" href="' + ROOT + "screens/mission-details.html?id=" + m.id + '">Open mission</a>';
    } else {
      actions = '<a class="btn btn-text" href="' + ROOT + "screens/mission-details.html?id=" + m.id + '">View report</a>';
    }
    return '' +
      '<article class="mission ' + (m.state === "completed" ? "done" : m.priority) + '" data-id="' + m.id + '">' +
        '<div class="band" aria-hidden="true"></div>' +
        '<div class="body">' +
          '<div class="head">' +
            '<h3 class="type">' + SS.icon(t.icon) + t.label + "</h3>" +
            // Completed: urgency is history, so it's quiet text and the band stays neutral
            (m.state === "completed" ? '<span class="body-s muted">' + D.priorities[m.priority].label + " priority</span>" : SS.priorityChip(m.priority)) +
            (opts.status ? SS.statusChip(m) : "") +
            (m.state === "completed" ? '<span class="body-s muted mono" style="margin-left:auto">Mission ID: ' + m.id + "</span>" : "") +
          "</div>" +
          '<div class="facts">' +
            '<span class="fact">' + SS.icon("group") + "<b>" + people + "</b>" + (m.vulnerable ? '<span class="muted">· ' + SS.esc(m.vulnerable) + "</span>" : "") + "</span>" +
            '<span class="fact">' + SS.icon("location_on") + SS.esc(m.area) + "</span>" +
            '<span class="fact">' + SS.icon("apartment") + SS.esc(m.landmark) + "</span>" +
            '<span class="fact">' + SS.icon("near_me") + m.distanceKm + " km</span>" +
            '<span class="fact">' + SS.icon("schedule") + (m.completedLabel || SS.ago(m.reportedMin)) + "</span>" +
          "</div>" +
          (opts.compact ? "" : '<p class="note">' + SS.esc(m.note) + "</p>") +
          '<div class="foot">' + (m.state === "active" ? '<span class="coords mono">' + SS.coords(m.lat, m.lng) + " · " + m.id + "</span>" : "") + actions + "</div>" +
        "</div>" +
      "</article>";
  };

  // ---------- Carousel nav for a .carousel-track ----------
  // Header style (Home alerts): nav = .carousel-nav with a .pos label ("1–3 of 5") + prev/next buttons, disabled at the ends.
  // Overlay style (Map shelters): nav = the .carousel holding two .carousel-arrow buttons, hidden at the ends (as YouTube does).
  // Call update() after re-rendering the track.
  SS.carousel = function (track, nav) {
    var btns = nav.querySelectorAll(nav.classList.contains("carousel") ? ".carousel-arrow" : "button"), pos = nav.querySelector(".pos"), timer;
    var overlay = !pos;
    function step() { var c = track.firstElementChild; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : track.clientWidth; }
    function update() {
      var n = track.classList.contains("is-empty") ? 0 : track.children.length;
      var per = Math.max(1, Math.round(track.clientWidth / step()));
      var first = Math.round(track.scrollLeft / step()), last = Math.min(n, first + per);
      if (overlay) { btns[0].hidden = first <= 0; btns[1].hidden = last >= n; return; }
      pos.textContent = n ? (first + 1) + (last > first + 1 ? "–" + last : "") + " of " + n : "";
      btns[0].disabled = first <= 0;
      btns[1].disabled = last >= n;
      nav.style.visibility = n > per ? "visible" : "hidden";
    }
    function later() { clearTimeout(timer); timer = setTimeout(update, 80); }
    btns[0].addEventListener("click", function () { track.scrollBy({ left: -step() }); setTimeout(update, 450); });
    btns[1].addEventListener("click", function () { track.scrollBy({ left: step() }); setTimeout(update, 450); });
    track.addEventListener("scroll", later);
    track.addEventListener("scrollend", update);
    window.addEventListener("resize", update);
    return { update: update };
  };

  // ---------- Stepper ----------
  SS.stepper = function (m) {
    return '<ol class="stepper" aria-label="Mission progress">' + D.stages.map(function (name, i) {
      var cls = i < m.stage || (m.stage === 3 && i === 3) ? "done" : i === m.stage ? "current" : "";
      var time = (m.times && m.times[i]) || (cls === "current" ? "Now" : "—");
      return '<li class="step ' + cls + '"' + (cls === "current" ? ' aria-current="step"' : "") + '>' +
        '<span class="dot">' + (cls === "done" ? SS.icon("check", "sm") : i + 1) + "</span>" +
        '<span class="name">' + name + "</span><span class=\"time\">" + time + "</span></li>";
    }).join("") + "</ol>";
  };

  // ---------- Snackbar ----------
  var snackTimer;
  SS.snackbar = function (msg, actionLabel, onAction) {
    var el = document.getElementById("snackbar");
    el.innerHTML = '<span>' + SS.esc(msg) + "</span>" + (actionLabel ? '<button class="btn btn-text">' + SS.esc(actionLabel) + "</button>" : "");
    if (actionLabel) el.querySelector("button").onclick = function () { el.classList.remove("open"); onAction && onAction(); };
    el.classList.add("open");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(function () { el.classList.remove("open"); }, 5000);
  };

  // ---------- Dialog ----------
  var lastFocus;
  SS.dialog = function (html, cls) {
    var scrim = document.getElementById("scrim");
    lastFocus = document.activeElement;
    scrim.innerHTML = '<div class="dialog ' + (cls || "") + '" role="dialog" aria-modal="true">' + html + "</div>";
    void scrim.offsetWidth;   // apply the closed state first, so the fade still runs; no dependence on animation frames
    scrim.classList.add("open");
    var first = scrim.querySelector("[autofocus], button, input, textarea, select");
    if (first) setTimeout(function () { first.focus(); }, 50);
    scrim.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", SS.closeDialog); });
    return scrim.querySelector(".dialog");
  };
  SS.closeDialog = function () {
    var scrim = document.getElementById("scrim");
    scrim.classList.remove("open");
    setTimeout(function () { if (!scrim.classList.contains("open")) scrim.innerHTML = ""; }, 300);
    if (lastFocus) lastFocus.focus();
  };

  // ---------- Filter chip menus ----------
  SS.filterMenu = function (wrap, onChange) {
    var chip = wrap.querySelector(".chip");
    var menu = wrap.querySelector(".menu");
    var base = chip.getAttribute("data-label");
    chip.addEventListener("click", function (e) {
      e.stopPropagation();
      document.querySelectorAll(".menu.open").forEach(function (m) { if (m !== menu) m.classList.remove("open"); });
      menu.classList.toggle("open");
    });
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      e.stopPropagation();
      b.setAttribute("aria-checked", b.getAttribute("aria-checked") === "true" ? "false" : "true");
      var on = [].slice.call(menu.querySelectorAll('[aria-checked="true"]')).map(function (x) { return x.dataset.value; });
      chip.classList.toggle("selected", on.length > 0);
      chip.querySelector(".lbl").textContent = on.length ? base + " · " + on.length : base;
      onChange(on);
    });
  };
  document.addEventListener("click", function () { document.querySelectorAll(".menu.open").forEach(function (m) { m.classList.remove("open"); }); });

  // ---------- SOS (press and hold 2 s, audit C1) ----------
  var HOLD_MS = 2000;
  function bindSos(btn) {
    var start = 0, raf = 0, fired = false;
    function tick() {
      var p = Math.min(1, (performance.now() - start) / HOLD_MS);
      btn.style.setProperty("--progress", p);
      if (p >= 1) { fired = true; stop(); sendSos(); return; }
      raf = requestAnimationFrame(tick);
    }
    function begin(e) { if (e && e.repeat) return; e && e.preventDefault(); fired = false; start = performance.now(); btn.classList.add("holding"); raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); btn.classList.remove("holding"); btn.style.setProperty("--progress", 0); }
    function end() {
      var held = performance.now() - start;
      stop();
      if (!fired && held < HOLD_MS) SS.snackbar("Press and hold SOS for 2 seconds to send");
    }
    btn.addEventListener("pointerdown", begin);
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointerleave", function () { if (btn.classList.contains("holding")) stop(); });
    btn.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") begin(e); });
    btn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") end(); });
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }

  function sendSos() {
    var r = D.responder, now = new Date();
    var time = now.toTimeString().slice(0, 5);
    var dlg = SS.dialog(
      '<button class="icon-btn dialog-close" data-close aria-label="Close (SOS stays active)">' + SS.icon("close") + "</button>" +
      '<div class="hero-icon" style="background:var(--ss-sos);color:var(--ss-on-sos)">' + SS.icon("sos", "fill") + "</div>" +
      "<h2>SOS sent</h2>" +
      '<p class="supporting">Your location is being shared live with command until you cancel.</p>' +
      '<dl class="receipt">' +
        "<div><dt>Case ID</dt><dd class=\"mono\" style=\"margin:0\">SOS-2026-0042</dd></div>" +
        "<div><dt>Location</dt><dd style=\"margin:0\" class=\"mono\">" + SS.coords(r.location.lat, r.location.lng) + " ±" + r.location.accuracy + " m</dd></div>" +
        "<div><dt>Sent</dt><dd style=\"margin:0\">" + time + "</dd></div>" +
        '<div><dt>Command</dt><dd style="margin:0" id="sos-ack"><span class="status active">Notifying…</span></dd></div>' +
      "</dl>" +
      '<div class="actions">' +
        '<button class="btn btn-outlined" style="color:var(--md-sys-color-error);margin-right:auto" id="sos-cancel">Cancel — false alarm</button>' +
        '<a class="btn btn-filled" autofocus href="tel:' + D.command.phone.replace(/\s/g, "") + '">' + SS.icon("call") + "Call command</a>" +
      "</div>", "center");
    setTimeout(function () {
      var ack = document.getElementById("sos-ack");
      if (ack) ack.innerHTML = '<span class="status done">Acknowledged · ' + SS.esc(D.command.officer) + "</span>";
    }, 2200);
    dlg.querySelector("#sos-cancel").addEventListener("click", function () {
      SS.dialog(
        "<h2>Cancel SOS?</h2>" +
        '<p class="supporting">Command will be told this was a false alarm and live location sharing will stop.</p>' +
        '<div class="actions"><button class="btn btn-text" id="keep">Keep SOS active</button><button class="btn btn-error" id="confirm-cancel">Cancel SOS</button></div>');
      document.getElementById("keep").onclick = sendSos;
      document.getElementById("confirm-cancel").onclick = function () { SS.closeDialog(); SS.snackbar("SOS cancelled. Command notified."); };
    });
  }

  // ---------- Availability (one switch, in the top bar) ----------
  var AVAIL_KEY = "ss-available";
  function getAvail() { try { return localStorage.getItem(AVAIL_KEY) !== "0"; } catch (e) { return true; } }
  function setAvail(v) { try { localStorage.setItem(AVAIL_KEY, v ? "1" : "0"); } catch (e) {} }
  SS.isAvailable = getAvail;
  // One place to change availability (top-bar switch and Settings both call it)
  SS.setAvailable = function (on, quiet) {
    setAvail(on);
    var box = document.getElementById("avail"), lbl = document.getElementById("avail-lbl");
    if (box) box.checked = on;
    if (lbl) lbl.textContent = on ? "Available" : "Unavailable";
    if (!quiet) SS.snackbar(on ? "You're available. Location sharing is on." : "You won't receive new alerts. Location sharing paused.");
    document.dispatchEvent(new CustomEvent("ss:availability", { detail: on }));
  };

  // ---------- Appearance (Settings): "light" | "dark" | "system" ----------
  SS.themePref = function () { return storedTheme() || "system"; };
  SS.setTheme = function (pref) {
    try { if (pref === "system") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, pref); } catch (e) {}
    var t = pref === "system" ? (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : pref;
    applyTheme(t);
    document.dispatchEvent(new CustomEvent("ss:theme", { detail: t }));
  };

  // ---------- Acknowledged command requests { id: "14:32" } (Notifications, Navigation briefing) ----------
  var ACK_KEY = "ss-ack";
  SS.acks = function () { try { return JSON.parse(localStorage.getItem(ACK_KEY)) || {}; } catch (e) { return {}; } };
  SS.setAck = function (id, time) { var a = SS.acks(); if (time) a[id] = time; else delete a[id]; try { localStorage.setItem(ACK_KEY, JSON.stringify(a)); } catch (e) {} };

  // ---------- Field reports: seed `report` on the mission ("due" or a submitted object), overridden by reports saved in this browser ----------
  var REPORT_KEY = "ss-reports";
  SS.reports = function () { try { return JSON.parse(localStorage.getItem(REPORT_KEY)) || {}; } catch (e) { return {}; } };
  SS.saveReport = function (id, rep) { var all = SS.reports(); if (rep) all[id] = rep; else delete all[id]; try { localStorage.setItem(REPORT_KEY, JSON.stringify(all)); } catch (e) {} };
  SS.report = function (m) { var saved = SS.reports()[m.id]; return saved || (typeof m.report === "object" ? m.report : null); };
  SS.reportState = function (m) { var r = SS.report(m); return r && r.submitted ? "submitted" : r ? "draft" : m.state === "completed" ? "due" : "none"; };

  // ---------- SOS hold, exposed so Quick help can offer a second SOS button ----------
  SS.bindSos = function (btn) { bindSos(btn); };

  // ---------- Notifications read state (per viewer, browser only) ----------
  // Stored as { id: true|false } overrides on top of each item's seed `read` flag
  var READ_KEY = "ss-read";
  SS.readMap = function () { try { var m = JSON.parse(localStorage.getItem(READ_KEY)); return m && typeof m === "object" && !Array.isArray(m) ? m : {}; } catch (e) { return {}; } };
  SS.setReadMap = function (m) { try { localStorage.setItem(READ_KEY, JSON.stringify(m)); } catch (e) {} SS.updateBell(); };
  SS.setRead = function (id, on) { var m = SS.readMap(); m[id] = !!on; SS.setReadMap(m); };
  SS.isRead = function (n) { var m = SS.readMap(); return n.id in m ? m[n.id] : !!n.read; };
  SS.unreadCount = function () { return D.notifications.filter(function (n) { return !SS.isRead(n); }).length; };
  SS.updateBell = function () {
    var b = document.getElementById("bell"), n = SS.unreadCount();
    if (!b) return;
    b.setAttribute("aria-label", "Notifications" + (n ? ", " + n + " unread" : ""));
    var badge = document.getElementById("bell-n");
    badge.textContent = n; badge.hidden = !n;
  };

  // ---------- Shell ----------
  // Dialog scrim + snackbar, needed on every page (including ones without the app shell)
  function addOverlays() {
    var extra = document.createElement("div");
    extra.innerHTML = '<div class="scrim" id="scrim"></div><div class="snackbar" id="snackbar" role="status" aria-live="polite"></div>';
    while (extra.firstChild) document.body.appendChild(extra.firstChild);
    document.getElementById("scrim").addEventListener("click", function (e) { if (e.target.id === "scrim") SS.closeDialog(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.getElementById("scrim").classList.contains("open")) SS.closeDialog(); });
  }

  function buildShell() {
    var body = document.body;
    // Signed-out pages (Sign in): no rail, top bar or SOS; just the page, dialogs and snackbars
    if (body.dataset.shell === "none") { addOverlays(); return; }
    var page = body.dataset.page, title = body.dataset.title || "", back = body.dataset.back;
    var main = document.getElementById("page");
    main.classList.add("content");

    var rail = '<nav class="rail" aria-label="Main">' +
      '<a class="rail-logo" href="' + ROOT + 'index.html" title="Safe Sphere prototype index">' + LOGO + "</a>" +
      '<div class="rail-nav">' + NAV.map(function (n) {
        return '<a class="rail-item state' + (n.id === page ? " active" : "") + '" href="' + ROOT + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + '><span class="pill">' + SS.icon(n.icon) + "</span>" + n.label + "</a>";
      }).join("") + "</div>" +
      '<div class="rail-spacer"></div>' +
      '<button class="sos-fab" id="sos" aria-label="SOS. Press and hold for 2 seconds to send"><span class="ring"></span>SOS</button>' +
      '<span class="sos-label">Hold 2 s</span>' +
      "</nav>";

    var avail = getAvail();
    var top = '<header class="top-bar">' +
      '<h1 class="title">' + (back ? '<a class="icon-btn" href="' + back + '" aria-label="Back">' + SS.icon("arrow_back") + "</a>" : "") + SS.esc(title) + "</h1>" +
      '<div class="actions">' +
        '<span class="sync" id="sync" title="Connection status"><span class="dot"></span><span>Live · synced <b id="sync-s">4</b> s ago</span></span>' +
        '<label class="switch" title="Receive new mission alerts"><input type="checkbox" id="avail"' + (avail ? " checked" : "") + '><span class="track"><span class="thumb">' + SS.icon("check") + '</span></span><span id="avail-lbl">' + (avail ? "Available" : "Unavailable") + "</span></label>" +
        '<a class="icon-btn" id="bell" href="' + ROOT + 'screens/notifications.html">' + SS.icon("notifications") + '<span class="badge" id="bell-n"></span></a>' +
        '<a class="avatar' + (page === "profile" ? ' active" aria-current="page' : "") + '" href="' + ROOT + 'screens/profile.html" aria-label="Profile, ' + SS.esc(D.responder.name) + '">' + D.responder.initials + "</a>" +
      "</div></header>";

    var app = document.createElement("div");
    app.className = "app";
    app.innerHTML = rail + '<div class="main">' + top + "</div>";
    body.insertBefore(app, main);
    app.querySelector(".main").appendChild(main);

    addOverlays();

    bindSos(document.getElementById("sos"));

    SS.updateBell();

    document.getElementById("avail").addEventListener("change", function (e) { SS.setAvailable(e.target.checked); });

    // Live sync counter (audit C5: show data freshness)
    var s = 4;
    setInterval(function () { s = s >= 15 ? 1 : s + 1; var el = document.getElementById("sync-s"); if (el) el.textContent = s; }, 1000);
  }

  // ---------- Leaflet map helper ----------
  SS.map = function (el, opts) {
    if (!window.L) { el.innerHTML = '<div class="empty">' + SS.icon("map") + "<p>Map needs an internet connection.</p></div>"; return null; }
    var r = D.responder.location;
    var map = L.map(el, { zoomControl: false, attributionControl: false, scrollWheelZoom: false }).setView([r.lat, r.lng], opts && opts.zoom || 13);
    L.control.zoom({ position: "bottomright" }).addTo(map);   // top-left is kept free for map chips
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16, attribution: "Tiles &copy; Esri — Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
    }).addTo(map);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 }).addTo(map);

    // Credits sit behind a small ⓘ button. Esri and OpenStreetMap terms still require them, so they must stay reachable.
    var Credit = L.Control.extend({
      options: { position: "bottomleft" },
      onAdd: function (mp) {
        var box = L.DomUtil.create("div", "map-credit");
        box.innerHTML =
          '<button type="button" class="map-credit-btn" aria-label="Map credits" aria-expanded="false">' + SS.icon("info") + "</button>" +
          '<div class="map-credit-pop" role="note" hidden>' +
            '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a> · Tiles &copy; Esri — Esri, HERE, Garmin, &copy; ' +
            '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</div>';
        var btn = box.firstChild, pop = box.lastChild;
        function set(open) { pop.hidden = !open; btn.setAttribute("aria-expanded", open); }
        btn.addEventListener("click", function () { set(pop.hidden); });
        mp.on("click movestart", function () { set(false); });
        box.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); btn.focus(); } });
        L.DomEvent.disableClickPropagation(box);
        return box;
      }
    });
    new Credit().addTo(map);
    function pin(cls, icon) { return L.divIcon({ className: "", html: '<div class="pin ' + cls + '">' + (icon ? SS.icon(icon) : "") + "</div>", iconSize: [28, 28], iconAnchor: cls === "me" ? [9, 9] : cls === "hazard" ? [12, 12] : cls === "shelter" ? [14, 14] : [4, 28] }); }
    // youLabel: keep "You" visible (Mission details); elsewhere it shows on hover
    L.marker([r.lat, r.lng], { icon: pin("me"), title: "You" }).addTo(map).bindTooltip("You", opts && opts.youLabel ? { permanent: true, direction: "right", offset: [10, 0] } : {});
    return { map: map, pin: pin };
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildShell);
  else buildShell();
})();
