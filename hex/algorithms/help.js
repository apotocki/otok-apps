/* Generated from resources/algorithms-help.xml by tools/help/gen_help.py - do not edit. */
(function () {
  var d = document.documentElement;
  function stored(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  // the language: the same page (its query and anchor kept) in another language that has it
  var lang = document.getElementById("lang");
  if (lang) lang.addEventListener("change", function () {
    location.href = "../" + lang.value + "/" + d.getAttribute("data-page") + ".html" + location.search + location.hash;
  });
  // the theme: "auto" (the system's) or the visitor's; a choice here replaces the app's for the session too
  var theme = document.getElementById("theme");
  if (theme) {
    theme.value = stored(sessionStorage, "otok-theme") || stored(localStorage, "otok-theme") || "auto";
    theme.addEventListener("change", function () {
      try {
        sessionStorage.removeItem("otok-theme");
        if (theme.value === "auto") localStorage.removeItem("otok-theme");
        else localStorage.setItem("otok-theme", theme.value);
      } catch (e) {}
      if (theme.value === "auto") d.removeAttribute("data-theme"); else d.setAttribute("data-theme", theme.value);
    });
  }
  // the index's search: the name, the short text and the keywords (the English ones too), case and accents ignored
  var find = document.getElementById("find");
  if (find) {
    var norm = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
    var items = [].slice.call(document.querySelectorAll("ul.algs li"));
    items.forEach(function (li) {
      // the name, the short text (apart: <br> joins them in textContent) and the keywords
      var parts = [].map.call(li.childNodes, function (n) { return n.textContent; });
      li.dataset.text = norm(parts.join(" ") + " " + (li.dataset.keywords || ""));
    });
    var none = document.getElementById("none");
    var apply = function () {
      var words = norm(find.value).split(/\s+/).filter(Boolean), shown = 0;
      items.forEach(function (li) {
        var ok = words.every(function (w) { return li.dataset.text.indexOf(w) >= 0; });
        li.classList.toggle("hidden", !ok);
        if (ok) shown++;
      });
      [].forEach.call(document.querySelectorAll("main section.group"), function (s) {
        s.classList.toggle("hidden", !s.querySelector("li:not(.hidden)"));
      });
      none.classList.toggle("hidden", shown > 0);
    };
    find.addEventListener("input", apply);
    find.parentNode.classList.remove("hidden");
  }
  // the examples' values: a button after each puts its text into the clipboard, a check mark for a moment
  var examples = document.getElementById("examples");
  if (examples) {
    var svg = function (path) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + "</svg>"; };
    var icon = svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V6a2 2 0 0 1 2-2h9v1"/>');
    var check = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
    // where the clipboard's API isn't there or refuses: a text field's selection
    var byField = function (s) {
      var f = document.createElement("textarea"), ok = false;
      f.value = s; f.readOnly = true;
      f.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(f);
      f.focus({ preventScroll: true }); f.setSelectionRange(0, s.length);
      try { ok = document.execCommand("copy"); } catch (e) {}
      f.remove();
      return ok;
    };
    [].forEach.call(examples.querySelectorAll(".cp"), function (v) {
      var b = document.createElement("button"), timer;
      var label = function (s) { b.title = s; b.setAttribute("aria-label", s); };
      b.type = "button"; b.className = "copy"; b.innerHTML = icon; label(examples.dataset.copy);
      var done = function () {
        b.innerHTML = check; b.classList.add("done"); label(examples.dataset.copied);
        clearTimeout(timer);
        timer = setTimeout(function () {
          b.innerHTML = icon; b.classList.remove("done"); label(examples.dataset.copy);
        }, 1500);
      };
      b.addEventListener("click", function () {
        var s = v.textContent, other = function () { if (byField(s)) { b.focus({ preventScroll: true }); done(); } };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, other);
        else other();
      });
      if (v.tagName === "PRE") {
        var box = document.createElement("div");
        box.className = "copy-box"; v.parentNode.insertBefore(box, v); box.appendChild(v); box.appendChild(b);
      } else v.parentNode.insertBefore(b, v.nextSibling);
    });
  }
})();
