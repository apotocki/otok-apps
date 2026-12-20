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
})();
