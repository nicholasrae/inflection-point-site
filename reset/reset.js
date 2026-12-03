/*
 * The First-Day Reset. Everything stays in this tab: no network requests, no
 * storage, no tracking. Plans come from suggester.js (a port of the app's
 * FirstDayPlanSuggester); images are drawn with Canvas and downloaded locally.
 */
(function () {
  "use strict";

  var S = window.IPSuggester, STARTERS = window.IPStarters;
  if (!S || !STARTERS) return;

  var SERIF = 'ui-serif, "New York", "Iowan Old Style", Georgia, serif';
  var SANS = 'Manrope, "Helvetica Neue", Arial, sans-serif';
  var COLORS = { bg: "#080807", card: "#121211", text: "#f5f1e8", muted: "#b3b0a7", dim: "#939188",
    amber: "#ffb800", line: "#32322d", dot: "#FFF2D1" };

  var state = {
    area: "health",
    start: "",
    direction: "",
    built: null,          // { area, start, direction } the plan was built from
    quests: [],
    questIndex: 0,
    goal: "", quest: "", question: "",
    edited: { goal: false, quest: false, question: false }
  };

  function $(id) { return document.getElementById(id); }
  function trim(t) { return (t || "").replace(/^\s+|\s+$/g, ""); }

  // ---- Steps ----------------------------------------------------------------
  var STEPS = ["intro", "area", "direction", "plan"];
  function show(step) {
    STEPS.forEach(function (name) { $("step-" + name).hidden = name !== step; });
    window.scrollTo(0, 0);
    var heading = $("step-" + step).querySelector("h1, h2");
    if (heading && step !== "intro") heading.focus({ preventScroll: true });
  }

  // ---- Life areas and starter chips ---------------------------------------
  function renderAreas() {
    var list = $("area-list");
    list.textContent = "";
    STARTERS.areas.forEach(function (area) {
      var label = document.createElement("label");
      label.className = "reset-area";
      var input = document.createElement("input");
      input.type = "radio";
      input.name = "life-area";
      input.value = area.id;
      input.checked = area.id === state.area;
      input.addEventListener("change", function () {
        if (!input.checked) return;
        state.area = area.id;
        renderChips();
        updateDirectionLabel();
      });
      var span = document.createElement("span");
      span.textContent = area.label;
      label.appendChild(input);
      label.appendChild(span);
      list.appendChild(label);
    });
  }

  function areaLabel(id) {
    for (var i = 0; i < STARTERS.areas.length; i++) if (STARTERS.areas[i].id === id) return STARTERS.areas[i].label;
    return "";
  }

  function updateDirectionLabel() {
    $("direction-label").textContent = "In " + areaLabel(state.area).toLowerCase() +
      ", what do you want to move toward? Describe a change that matters to you.";
  }

  function renderChipGroup(containerId, items, textareaId, onPick) {
    var container = $(containerId);
    var field = $(textareaId);
    container.textContent = "";
    items.forEach(function (item) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "reset-chip";
      chip.textContent = item.label;
      chip.setAttribute("aria-pressed", String(trim(field.value) === item.text));
      chip.setAttribute("aria-label", item.label + ". Fills in: " + item.text);
      chip.addEventListener("click", function () {
        field.value = item.text;
        onPick(item.text);
        Array.prototype.forEach.call(container.children, function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      });
      container.appendChild(chip);
    });
  }

  function renderChips() {
    renderChipGroup("start-chips", STARTERS.startingPoint[state.area], "answer-start", function (text) {
      state.start = text; validate();
    });
    renderChipGroup("direction-chips", STARTERS.direction[state.area], "answer-direction", function (text) {
      state.direction = text; validate();
    });
  }

  function syncChipState(containerId, value) {
    Array.prototype.forEach.call($(containerId).children, function (chip) {
      var pressed = chip.getAttribute("aria-label").split(". Fills in: ")[1] === trim(value);
      chip.setAttribute("aria-pressed", String(pressed));
    });
  }

  // ---- Answers --------------------------------------------------------------
  function hintFor(value) {
    var t = trim(value);
    if (t.length > 0 && !S.isLongEnough(t)) return "Add a few more letters to continue.";
    return "";
  }
  function validate() {
    $("to-direction").disabled = !S.isLongEnough(state.start);
    $("to-plan").disabled = !(S.isLongEnough(state.start) && S.isLongEnough(state.direction));
    $("start-hint").textContent = hintFor(state.start);
    $("direction-hint").textContent = hintFor(state.direction);
  }

  // ---- Plan -----------------------------------------------------------------
  function buildPlan() {
    var key = { area: state.area, start: trim(state.start), direction: trim(state.direction) };
    var changed = !state.built || state.built.area !== key.area || state.built.start !== key.start ||
      state.built.direction !== key.direction;
    var s = S.suggestion(key.area, key.start, key.direction);
    if (changed) {
      state.quests = s.questOptions;
      if (!state.edited.quest) { state.questIndex = 0; state.quest = state.quests[0]; }
    }
    if (changed || !state.goal) { if (!state.edited.goal) state.goal = s.goal; }
    if (changed || !state.question) { if (!state.edited.question) state.question = s.reflectionPrompt; }
    state.built = key;
    renderPlan();
  }

  function renderPlan() {
    var copyStatus = $("copy-status");
    if (copyStatus) copyStatus.textContent = "";
    $("plan-goal").textContent = state.goal;
    $("plan-quest").textContent = state.quest;
    $("plan-question").textContent = state.question;
    $("quest-count").textContent = state.edited.quest ? "· your own" : "· " + (state.questIndex + 1) + " of " + state.quests.length;
    scheduleDraw();
  }

  var FIELDS = { goal: { text: "plan-goal", editor: "edit-goal" },
    quest: { text: "plan-quest", editor: "edit-quest" },
    question: { text: "plan-question", editor: "edit-question" } };

  /** Applies an editor's text as it is typed, so previews and downloads never lag behind. */
  function applyEdit(field) {
    var value = trim($(FIELDS[field].editor).value);
    if (!value || value === state[field]) return;
    state[field] = value;
    state.edited[field] = true;
    renderPlan();
  }

  function toggleEdit(field, button) {
    var f = FIELDS[field], editor = $(f.editor), text = $(f.text);
    if (editor.hidden) {
      editor.value = state[field];
      editor.hidden = false;
      text.hidden = true;
      button.textContent = "Done";
      button.setAttribute("aria-expanded", "true");
      editor.focus();
    } else {
      applyEdit(field);
      editor.hidden = true;
      text.hidden = false;
      button.textContent = "Edit";
      button.setAttribute("aria-expanded", "false");
      renderPlan();
      button.focus();
    }
  }

  /** Closes any open editor, keeping its text. */
  function closeEditors() {
    Object.keys(FIELDS).forEach(function (field) {
      if (!$(FIELDS[field].editor).hidden) toggleEdit(field, document.querySelector('[data-edit="' + field + '"]'));
    });
  }

  function swapQuest() {
    if (!state.quests.length) return;
    var editorOpen = !$("edit-quest").hidden;
    if (editorOpen) toggleEdit("quest", document.querySelector('[data-edit="quest"]'));
    state.questIndex = (state.edited.quest ? 0 : state.questIndex + 1) % state.quests.length;
    state.quest = state.quests[state.questIndex];
    state.edited.quest = false;
    renderPlan();
  }

  // ---- Drawing --------------------------------------------------------------
  function markPath() {
    var p = new Path2D();
    p.moveTo(182, 808);
    p.bezierCurveTo(465, 808, 481, 659.1, 526, 516);
    p.bezierCurveTo(571, 372.9, 595, 220, 840, 220);
    return p;
  }
  /** The Variant C mark: curve, knockout ring, dot. Drawn over an opaque background. */
  function drawMark(ctx, x, y, size, background, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.translate(x, y);
    var s = size / 800;
    ctx.scale(s, s);
    ctx.translate(-112, -112);
    ctx.translate(512, 512); ctx.scale(1.08, 1.08); ctx.translate(-512, -512);
    var g = ctx.createLinearGradient(200, 820, 830, 210);
    g.addColorStop(0, "#FFAD00"); g.addColorStop(0.5, "#FFD64D"); g.addColorStop(1, "#FFF7E6");
    ctx.strokeStyle = g;
    ctx.lineWidth = 57;
    ctx.lineCap = "round";
    ctx.stroke(markPath());
    ctx.fillStyle = background;
    ctx.beginPath(); ctx.arc(526, 516, 83.79, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.dot;
    ctx.beginPath(); ctx.arc(526, 516, 59.85, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function setSpacing(ctx, px) { if ("letterSpacing" in ctx) ctx.letterSpacing = px + "px"; }

  function wrap(ctx, text, maxWidth) {
    var words = text.split(/\s+/).filter(Boolean), lines = [], line = "";
    words.forEach(function (word) {
      var test = line ? line + " " + word : word;
      if (ctx.measureText(test).width <= maxWidth || !line) { line = test; } else { lines.push(line); line = word; }
    });
    if (line) lines.push(line);
    // Break any single word that is still too wide.
    return lines.reduce(function (out, l) {
      if (ctx.measureText(l).width <= maxWidth) { out.push(l); return out; }
      var chunk = "";
      Array.from(l).forEach(function (ch) {
        if (ctx.measureText(chunk + ch).width > maxWidth && chunk) { out.push(chunk); chunk = ch; } else { chunk += ch; }
      });
      if (chunk) out.push(chunk);
      return out;
    }, []);
  }

  /** Lays out kicker + text blocks; shrinks text until everything fits the height. */
  function layoutBlocks(ctx, blocks, width, maxHeight, scaleStart) {
    for (var scale = scaleStart || 1; scale > 0.5; scale -= 0.04) {
      var total = 0, laid = [];
      blocks.forEach(function (b, i) {
        var size = Math.round(b.size * scale);
        ctx.font = b.font.replace("{size}", size + "px");
        var lines = wrap(ctx, b.text, width);
        var lineHeight = Math.round(size * b.leading);
        var h = b.kickerSize + b.kickerGap + lines.length * lineHeight;
        laid.push({ b: b, size: size, lines: lines, lineHeight: lineHeight, height: h });
        total += h + (i < blocks.length - 1 ? b.after : 0);
      });
      if (total <= maxHeight) return { laid: laid, total: total };
    }
    return { laid: laid, total: total };
  }

  /** Draws laid-out blocks from (x, y). With `centre`, x is the column's centre line. */
  function drawBlocks(ctx, layout, x, y, centre) {
    ctx.textAlign = centre ? "center" : "left";
    layout.laid.forEach(function (item) {
      var b = item.b;
      ctx.font = "700 " + b.kickerSize + "px " + SANS;
      setSpacing(ctx, b.kickerSize * 0.14);
      ctx.fillStyle = COLORS.amber;
      ctx.textBaseline = "top";
      ctx.fillText(b.kicker.toUpperCase(), x, y);
      setSpacing(ctx, 0);
      y += b.kickerSize + b.kickerGap;
      ctx.font = b.font.replace("{size}", item.size + "px");
      ctx.fillStyle = b.color;
      item.lines.forEach(function (line) {
        ctx.fillText(line, x, y + (item.lineHeight - item.size) / 2);
        y += item.lineHeight;
      });
      y += b.after;
    });
    ctx.textAlign = "left";
  }

  function planBlocks(sizes) {
    return [
      { kicker: "1-year goal", text: state.goal, font: "600 {size} " + SERIF, size: sizes.goal, leading: 1.22,
        color: COLORS.text, kickerSize: sizes.kicker, kickerGap: sizes.kickerGap, after: sizes.after },
      { kicker: "Today's quest", text: state.quest, font: "600 {size} " + SANS, size: sizes.quest, leading: 1.3,
        color: COLORS.text, kickerSize: sizes.kicker, kickerGap: sizes.kickerGap, after: sizes.after },
      { kicker: "Tonight's question", text: state.question, font: "italic 500 {size} " + SERIF, size: sizes.question,
        leading: 1.3, color: COLORS.dot, kickerSize: sizes.kicker, kickerGap: sizes.kickerGap, after: 0 }
    ];
  }

  function drawCard(canvas) {
    var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height, M = 88;
    ctx.fillStyle = COLORS.bg; ctx.fillRect(0, 0, W, H);
    var glow = ctx.createRadialGradient(W, 0, 0, W, 0, W * 0.9);
    glow.addColorStop(0, "rgba(255,184,0,0.10)"); glow.addColorStop(1, "rgba(255,184,0,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    // Header
    drawMark(ctx, M - 6, 74, 76, COLORS.bg);
    ctx.textBaseline = "middle";
    ctx.fillStyle = COLORS.text;
    ctx.font = "700 24px " + SANS; setSpacing(ctx, 3.4);
    ctx.fillText("INFLECTION POINT", M + 84, 112);
    ctx.fillStyle = COLORS.amber; ctx.textAlign = "right";
    ctx.fillText("FIRST-DAY RESET", W - M, 112);
    ctx.textAlign = "left"; setSpacing(ctx, 0);
    // Title
    ctx.textBaseline = "top";
    ctx.fillStyle = COLORS.text;
    ctx.font = "600 70px " + SERIF;
    ctx.fillText("My first-day plan", M, 210);
    ctx.fillStyle = COLORS.amber; ctx.fillRect(M, 316, 72, 3);
    // Plan
    var top = 372, bottom = H - 150;
    // Short plans grow to fill the card; long ones shrink until they fit.
    var layout = layoutBlocks(ctx, planBlocks({ goal: 54, quest: 44, question: 44, kicker: 24, kickerGap: 18, after: 52 }),
      W - 2 * M, bottom - top, 1.32);
    drawBlocks(ctx, layout, M, top + Math.max(0, (bottom - top - layout.total) * 0.35));
    // Footer
    ctx.strokeStyle = COLORS.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, H - 112); ctx.lineTo(W - M, H - 112); ctx.stroke();
    ctx.textBaseline = "middle";
    ctx.font = "600 26px " + SANS; ctx.fillStyle = COLORS.muted;
    ctx.fillText("inflectionpoint.me/reset", M, H - 64);
    ctx.textAlign = "right"; ctx.fillStyle = COLORS.dim;
    ctx.fillText("Plan → Act → Reflect", W - M, H - 64);
    ctx.textAlign = "left";
  }

  function drawWallpaper(canvas) {
    var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    // The default Photos crop on iPhone 17 Pro enlarged the image and moved
    // the artwork up and right. Leave room for that crop and a full widget row.
    var column = Math.round(W * 0.43), cx = Math.round(W * 0.46);
    ctx.fillStyle = COLORS.bg; ctx.fillRect(0, 0, W, H);
    var glow = ctx.createRadialGradient(cx, H * 0.64, 0, cx, H * 0.64, W);
    glow.addColorStop(0, "rgba(255,184,0,0.07)"); glow.addColorStop(1, "rgba(255,184,0,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    var bandTop = Math.round(H * 0.60), bandBottom = Math.round(H * 0.84);
    var markSize = 56, markGap = 25;
    var textHeight = bandBottom - bandTop - markGap - markSize;
    var layout = layoutBlocks(ctx, planBlocks({ goal: 40, quest: 34, question: 32, kicker: 21, kickerGap: 10, after: 23 }),
      column, textHeight, 1.12);
    // Long plans can reach the font-size floor. Scale the entire text block
    // in that case so its last line and the mark stay inside the same band.
    var scale = Math.min(1, textHeight / layout.total);
    var blockHeight = layout.total * scale;
    var blockTop = bandTop + (textHeight - blockHeight) / 2;
    ctx.save();
    ctx.translate(cx, blockTop);
    ctx.scale(scale, scale);
    drawBlocks(ctx, layout, 0, 0, true);
    ctx.restore();
    drawMark(ctx, cx - markSize / 2, blockTop + blockHeight + markGap, markSize, COLORS.bg, 0.9);
  }

  /** Redraws both previews. Synchronous (a few milliseconds), so it also works in background tabs. */
  /** Bumped on every redraw; an image encoded for an older plan is never used. */
  var planVersion = 0;
  function scheduleDraw() {
    if (!state.goal) return;
    planVersion++;
    drawCard($("preview-card"));
    drawWallpaper($("preview-wallpaper"));
    encodeSoon(planVersion);
  }

  // Images are encoded ahead of time so a tap can open the share sheet
  // immediately (iOS requires the share to start within the tap). Each image
  // is tagged with the plan version it was drawn from; a stale one is dropped.
  var blobs = { version: -1, card: null, wallpaper: null }, encodeTimer = null;
  function encodeSoon(version) {
    blobs = { version: version, card: null, wallpaper: null };
    clearTimeout(encodeTimer);
    encodeTimer = setTimeout(function () {
      ["card", "wallpaper"].forEach(function (which) {
        $(which === "card" ? "preview-card" : "preview-wallpaper").toBlob(function (b) {
          if (version === planVersion && blobs.version === version) blobs[which] = b;
        }, "image/png");
      });
    }, 250);
  }

  function isTouchDevice() { return navigator.maxTouchPoints > 0; }

  function canShareFile(file) {
    return isTouchDevice() && typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
  }

  function saveViaLink(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /** iPhone/iPad fallback when the share sheet isn't available: a long-pressable image. */
  var panelUrl = null;
  function showSavePanel(blob, which) {
    if (panelUrl) URL.revokeObjectURL(panelUrl);
    panelUrl = URL.createObjectURL(blob);
    var img = $("save-panel-img");
    img.src = panelUrl;
    img.alt = which === "card" ? "Your Reset Card" : "Your Lock Screen wallpaper";
    img.className = "save-panel-img" + (which === "card" ? "" : " save-panel-img-tall");
    $("save-panel").hidden = false;
    $("save-panel").scrollIntoView({ block: "start" });
    $("save-panel-close").focus({ preventScroll: true });
    $("download-status").textContent = "";
  }
  function hideSavePanel() {
    $("save-panel").hidden = true;
    $("save-panel-img").removeAttribute("src");
    if (panelUrl) { URL.revokeObjectURL(panelUrl); panelUrl = null; }
  }

  function deliver(blob, which, filename) {
    var status = $("download-status");
    if (!blob) { status.textContent = "Your browser couldn't create the image. Try a screenshot instead."; return; }
    var file = new File([blob], filename, { type: "image/png" });
    if (canShareFile(file)) {
      status.textContent = "Choose Save Image to add it to Photos.";
      navigator.share({ files: [file] }).then(function () {
        status.textContent = "Done. The image was made on your device.";
      }, function (error) {
        if (error && error.name === "AbortError") { status.textContent = ""; return; }
        showSavePanel(blob, which);
      });
      return;
    }
    if (isTouchDevice()) { showSavePanel(blob, which); return; }
    saveViaLink(blob, filename);
    status.textContent = "Saved " + filename + ". It was made on your device.";
  }

  function download(which, filename, retried) {
    closeEditors();
    var version = planVersion;
    if (blobs.version === version && blobs[which]) { deliver(blobs[which], which, filename); return; }
    var canvas = $(which === "card" ? "preview-card" : "preview-wallpaper");
    if (which === "card") drawCard(canvas); else drawWallpaper(canvas);
    canvas.toBlob(function (blob) {
      if (version !== planVersion) {
        // The plan changed while this image was encoding: never deliver it.
        if (!retried) download(which, filename, true);
        return;
      }
      if (blobs.version === version) blobs[which] = blob;
      deliver(blob, which, filename);
    }, "image/png");
  }

  // ---- Copy plan text -------------------------------------------------------
  function planText() {
    return "1-year goal: " + state.goal + "\nToday's quest: " + state.quest + "\nTonight's question: " + state.question;
  }
  function copyWithSelection(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "copy-buffer";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }
  function copyPlan() {
    closeEditors();
    var text = planText(), status = $("copy-status");
    function done(ok) {
      status.textContent = ok ? "Copied. Paste it when you build your plan in the app."
        : "Couldn't copy here. Select the plan text above instead.";
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(copyWithSelection(text)); });
    } else {
      done(copyWithSelection(text));
    }
  }

  // ---- Wiring ---------------------------------------------------------------
  function init() {
    renderAreas();
    renderChips();
    updateDirectionLabel();
    validate();

    var startButton = document.querySelector('#step-intro [data-go="area"]');
    startButton.hidden = false;

    Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (b) {
      b.addEventListener("click", function () { closeEditors(); show(b.getAttribute("data-go")); });
    });
    $("answer-start").addEventListener("input", function (e) {
      state.start = e.target.value; validate(); syncChipState("start-chips", state.start);
    });
    $("answer-direction").addEventListener("input", function (e) {
      state.direction = e.target.value; validate(); syncChipState("direction-chips", state.direction);
    });
    $("to-direction").addEventListener("click", function () { if (S.isLongEnough(state.start)) show("direction"); });
    $("to-plan").addEventListener("click", function () {
      if (!(S.isLongEnough(state.start) && S.isLongEnough(state.direction))) return;
      buildPlan(); show("plan");
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-edit]"), function (b) {
      b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", function () { toggleEdit(b.getAttribute("data-edit"), b); });
    });
    $("swap-quest").addEventListener("click", swapQuest);
    $("save-panel-close").addEventListener("click", hideSavePanel);
    $("copy-plan").addEventListener("click", copyPlan);
    $("download-card").addEventListener("click", function () { download("card", "inflection-point-reset-card.png"); });
    $("download-wallpaper").addEventListener("click", function () { download("wallpaper", "inflection-point-lock-screen.png"); });
    Object.keys(FIELDS).forEach(function (field) {
      $(FIELDS[field].editor).addEventListener("input", function () { applyEdit(field); });
    });
    $("start-over").addEventListener("click", function () {
      closeEditors();
      state.start = ""; state.direction = ""; state.built = null; state.quests = []; state.questIndex = 0;
      state.goal = ""; state.quest = ""; state.question = "";
      state.edited = { goal: false, quest: false, question: false };
      $("answer-start").value = ""; $("answer-direction").value = "";
      $("download-status").textContent = "";
      renderChips(); validate(); show("area");
    });
    // Redraw once the self-hosted font is ready so the images use it.
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load("700 24px Manrope"), document.fonts.load("600 44px Manrope")])
        .then(scheduleDraw, scheduleDraw);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
