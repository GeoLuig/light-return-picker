// Project page: soft fade-in of the sections and the Copy button of the citation. No libraries.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  var parts = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    parts.forEach(function (p) { io.observe(p); });
  } else {
    parts.forEach(function (p) { p.classList.add("visible"); });
  }

  // some browsers do not start a muted autoplay video until asked
  var v = document.getElementById("teaser");
  if (v && v.paused) { var pr = v.play(); if (pr && pr.catch) { pr.catch(function () {}); } }

  // datasets page: the download links stay off until class="is-draft" is removed from the body
  if (document.body.classList.contains("is-draft")) {
    document.querySelectorAll(".zenodo-link").forEach(function (l) {
      l.removeAttribute("href"); l.setAttribute("aria-disabled", "true");
    });
  }

  var btn = document.getElementById("copy-bibtex");
  var txt = document.getElementById("bibtex-text");
  if (btn && txt) {
    btn.addEventListener("click", function () {
      var s = txt.innerText;
      var ok = function () { btn.textContent = "Copied"; btn.classList.add("done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(s).then(ok, function () { fallback(s); ok(); });
      } else { fallback(s); ok(); }
    });
  }
  function fallback(s) {
    var ta = document.createElement("textarea");
    ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
});
