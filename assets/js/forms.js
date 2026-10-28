/* Safe Sphere — shared field forms (Request backup, Report hazard) + confirmation receipt.
   Used by Mission details, Navigation briefing and Quick help, so each form is identical everywhere.
   Load after app.js. Every form follows the pattern: short dialog → receipt with what was sent,
   a reference ID, the status and a way back (audit M8). */

(function () {
  "use strict";
  var D = window.SS_DATA, SS = window.SS;
  var F = SS.forms = {};
  function $(s) { return document.querySelector(s); }
  function now() { return new Date().toTimeString().slice(0, 5); }
  var seq = { BKP: 318, HZD: 91 };
  function ref(p) { return p + "-2026-" + String(seq[p]++).padStart(4, "0"); }

  // ----- Chip select (multi) -----
  F.chipSelect = function (name, items) {
    return '<div class="chip-row chip-select" data-name="' + name + '">' + items.map(function (i) {
      return '<button type="button" class="chip" aria-pressed="false" data-value="' + i[0] + '">' + SS.icon(i[1]) + i[0] + '</button>';
    }).join("") + '</div>';
  };
  F.bindChips = function (root, single) {
    root.querySelectorAll(".chip-select .chip").forEach(function (c) {
      c.onclick = function () {
        if (single) c.parentNode.querySelectorAll(".chip").forEach(function (x) { if (x !== c) x.setAttribute("aria-pressed", "false"); });
        c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
      };
    });
  };
  F.picked = function (root) { return [].slice.call(root.querySelectorAll('.chip[aria-pressed="true"]')).map(function (c) { return c.dataset.value; }); };

  // ----- Photo attach: up to 3 thumbnails with remove; stays in the browser (prototype) -----
  // Markup: <div class="photos" id="ID"> … </div>. Returns { list } so callers can count photos.
  F.photos = function (box, max) {
    max = max || 3;
    var state = { list: [] };
    box.innerHTML = '<input type="file" accept="image/*" capture="environment" multiple hidden>' +
      '<button class="btn btn-outlined" type="button" data-add>' + SS.icon("photo_camera") + '<span>Add photo</span></button>';
    var input = box.querySelector("input"), add = box.querySelector("[data-add]");
    function draw() {
      box.querySelectorAll(".thumb").forEach(function (n) { n.remove(); });
      state.list.forEach(function (p, i) {
        var t = document.createElement("span"); t.className = "thumb";
        t.innerHTML = '<img alt="Photo ' + (i + 1) + '" src="' + p.url + '"><button type="button" aria-label="Remove photo ' + (i + 1) + '" data-i="' + i + '">' + SS.icon("close") + '</button>';
        box.insertBefore(t, add);
      });
      add.hidden = state.list.length >= max;
      add.lastChild.textContent = state.list.length ? "Add another" : "Add photo";
    }
    add.onclick = function () { input.click(); };
    input.onchange = function (e) {
      [].slice.call(e.target.files).forEach(function (f) { if (state.list.length < max) state.list.push({ url: URL.createObjectURL(f), name: f.name }); });
      e.target.value = ""; draw();
    };
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".thumb button"); if (!b) return;
      URL.revokeObjectURL(state.list[+b.dataset.i].url); state.list.splice(+b.dataset.i, 1); draw();
    });
    return state;
  };

  // ----- Confirmation receipt -----
  // rows: [[label, html], …]; back: { label, href? } (no href = just close)
  F.receipt = function (title, icon, rows, back) {
    back = back || { label: "Done" };
    SS.dialog(
      '<div class="hero-icon" style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container)">' + SS.icon(icon) + '</div>' +
      '<h2>' + title + '</h2>' +
      '<dl class="receipt">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd style="margin:0">' + r[1] + '</dd></div>'; }).join("") + '</dl>' +
      '<div class="actions">' + (back.href ? '<a class="btn btn-filled" href="' + back.href + '">' + back.label + '</a>' : '<button class="btn btn-filled" data-close>' + back.label + '</button>') + '</div>', "center");
  };

  // ----- Request backup -----
  // opts: { mission?, onSent(need, refId), back }
  F.backup = function (opts) {
    opts = opts || {};
    var m = opts.mission, r = D.responder.location;
    var dlg = SS.dialog(
      '<h2>Request backup</h2>' +
      '<p class="supporting">Sent to ' + D.command.name + (m ? ' with this mission and your live location attached.' : ' with your live location attached.') + '</p>' +
      '<dl class="receipt">' + (m ? '<div><dt>Mission</dt><dd class="mono" style="margin:0">' + m.id + '</dd></div>' : "") +
        '<div><dt>Location</dt><dd class="mono" style="margin:0">' + (m ? SS.coords(m.lat, m.lng) : SS.coords(r.lat, r.lng)) + '</dd></div></dl>' +
      '<div class="stack-sm"><span class="label-l">What do you need?</span>' +
        F.chipSelect("need", [["Boat", "directions_boat"], ["Medical team", "medical_services"], ["Ambulance", "ambulance"], ["More responders", "group"], ["Supplies", "inventory_2"]]) + '</div>' +
      '<div class="field"><textarea id="f-msg" placeholder="e.g. Water rising fast, need a second boat"></textarea><label for="f-msg">Message to command (optional)</label></div>' +
      '<div class="actions"><button class="btn btn-text" data-close>Cancel</button><button class="btn btn-filled" id="f-send">' + SS.icon("send") + 'Send request</button></div>');
    F.bindChips(dlg);
    $("#f-send").onclick = function () {
      var need = F.picked(dlg);
      if (!need.length) { SS.snackbar("Choose at least one thing you need."); return; }
      var id = ref("BKP");
      F.receipt("Backup requested", "group_add", [["Reference", '<span class="mono">' + id + '</span>'], ["Requested", need.join(", ")], ["Sent to", D.command.name + " · " + now()], ["Status", '<span class="status active">Awaiting acknowledgement</span>']], opts.back);
      if (opts.onSent) opts.onSent(need, id);
    };
  };

  // ----- Report hazard -----
  // opts: { onSent(types, refId), back }
  F.hazard = function (opts) {
    opts = opts || {};
    var r = D.responder.location;
    var dlg = SS.dialog(
      '<h2>Report a hazard</h2>' +
      '<p class="supporting">Pinned at your current location. It will appear on every responder\'s map once command verifies it.</p>' +
      '<div class="stack-sm"><span class="label-l">Hazard type</span>' +
        F.chipSelect("hazard", [["Flooded road", "flood"], ["Road blocked", "block"], ["Bridge damaged", "warning"], ["Live wires", "bolt"], ["Strong current", "waves"]]) + '</div>' +
      '<div class="field"><textarea id="f-hz" placeholder="e.g. Water knee-deep at the market junction"></textarea><label for="f-hz">Details (optional)</label></div>' +
      '<div class="photos" id="f-photos"></div>' +
      '<div class="actions"><button class="btn btn-text" data-close>Cancel</button><button class="btn btn-filled" id="f-send-hz">Report hazard</button></div>');
    F.bindChips(dlg);
    var photos = F.photos($("#f-photos"));
    $("#f-send-hz").onclick = function () {
      var hz = F.picked(dlg);
      if (!hz.length) { SS.snackbar("Choose a hazard type."); return; }
      var id = ref("HZD");
      F.receipt("Hazard reported", "report", [["Reference", '<span class="mono">' + id + '</span>'], ["Type", hz.join(", ")], ["Photos", photos.list.length ? photos.list.length + " attached" : "None"], ["Location", '<span class="mono">' + SS.coords(r.lat, r.lng) + '</span>'], ["Status", '<span class="status active">Pending verification</span>']], opts.back);
      if (opts.onSent) opts.onSent(hz, id);
    };
  };
})();
