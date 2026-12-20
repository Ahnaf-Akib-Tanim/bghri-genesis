/* BGHRI — site scripts */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Current year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Sticky header shadow + back-to-top ---------- */
  var header = $(".site-header");
  var toTop = $(".back-to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Mobile navigation ---------- */
  var toggle = $(".nav-toggle");
  var drawer = $(".mobile-nav");
  function setNav(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var first = $("a, button", drawer); if (first) first.focus(); }
    else toggle.focus();
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", function () { setNav(true); });
    $$("[data-close-nav]", drawer).forEach(function (el) { el.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("is-open")) setNav(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -60px 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
  // Reveal anything already on screen (e.g. when the page opens at an #anchor)
  function revealVisible() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add("in");
    });
  }
  window.addEventListener("load", revealVisible);
  window.addEventListener("hashchange", function () { setTimeout(revealVisible, 50); });

  /* ---------- Filterable lists (courses / workshops) ---------- */
  $$("[data-filter-list]").forEach(function (wrap) {
    var tabs = $$("[data-filter]", wrap);
    var items = $$("[data-category]", wrap);
    var search = $("[data-search]", wrap);
    var empty = $(".empty-state", wrap);
    var active = "all";

    var param = new URLSearchParams(window.location.search).get("type");
    if (param && tabs.some(function (t) { return t.dataset.filter === param; })) active = param;

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (it) {
        var okCat = active === "all" || it.dataset.category.split(" ").indexOf(active) > -1;
        var okText = !q || it.textContent.toLowerCase().indexOf(q) > -1;
        var show = okCat && okText;
        it.hidden = !show;
        if (show) shown++;
      });
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.filter === active)); });
      if (empty) empty.classList.toggle("show", shown === 0);
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        active = t.dataset.filter;
        var url = new URL(window.location.href);
        if (active === "all") url.searchParams.delete("type"); else url.searchParams.set("type", active);
        history.replaceState(null, "", url);
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    apply();
  });

  /* ---------- Form validation ---------- */
  function validateField(field) {
    var input = $("input, select, textarea", field);
    if (!input) return true;
    var ok = input.checkValidity();
    field.classList.toggle("has-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    return ok;
  }

  $$("form[data-validate]").forEach(function (form) {
    var fields = $$(".field", form);
    fields.forEach(function (f) {
      var input = $("input, select, textarea", f);
      if (!input) return;
      input.addEventListener("blur", function () { if (input.value) validateField(f); });
      input.addEventListener("input", function () { if (f.classList.contains("has-error")) validateField(f); });
    });

    $$("[data-required-group]", form).forEach(function (g) {
      g.addEventListener("change", function () {
        var err = $(".error", g.parentElement);
        if (err && $$("input", g).some(function (i) { return i.checked; })) err.style.display = "none";
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (f) { if (!validateField(f) && !firstBad) firstBad = f; });
      $$("[data-required-group]", form).forEach(function (g) {
        var checked = $$("input", g).some(function (i) { return i.checked; });
        var err = $(".error", g.parentElement);
        if (err) err.style.display = checked ? "none" : "block";
        if (!checked && !firstBad) firstBad = g;
      });
      if (firstBad) {
        var el = $("input, select, textarea", firstBad);
        if (el) el.focus();
        return;
      }

      var mode = form.dataset.validate;
      if (mode === "mailto") {
        var data = new FormData(form);
        var subject = "[Website] " + (data.get("topic") || "General enquiry") + " — " + (data.get("name") || "");
        var body = "Name: " + data.get("name") + "\nPhone: " + (data.get("phone") || "") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message");
        window.location.href = "mailto:info.bghri@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }

      var success = $(form.dataset.success || ".form-success");
      if (success) {
        form.hidden = true;
        success.classList.add("show");
        success.setAttribute("tabindex", "-1");
        success.focus();
      }
    });
  });

  /* ---------- Certificate verification (front-end demo) ----------
     Replace `lookupCertificate` with a call to the real certificate API. */
  var vForm = $("#verify-form");
  if (vForm) {
    var demoRecords = {
      "BGHRI-DEMO-0001": {
        name: "Sample Participant",
        program: "Master Physician Course on General Practice (MCGP)",
        issued: "Sample date",
        status: "Valid"
      }
    };
    function lookupCertificate(id) {
      return new Promise(function (resolve) {
        setTimeout(function () { resolve(demoRecords[id] || null); }, 500);
      });
    }

    vForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#cert-id");
      var id = input.value.trim().toUpperCase();
      var out = $("#verify-result");
      var btn = $("button[type=submit]", vForm);
      if (!id) { input.focus(); input.closest(".field").classList.add("has-error"); return; }
      input.closest(".field").classList.remove("has-error");
      btn.disabled = true; btn.dataset.label = btn.dataset.label || btn.innerHTML; btn.textContent = "Checking…";

      lookupCertificate(id).then(function (rec) {
        btn.disabled = false; btn.innerHTML = btn.dataset.label;
        out.classList.add("show");
        $("#res-valid").hidden = !rec;
        $("#res-invalid").hidden = !!rec;
        if (rec) {
          $("#r-id").textContent = id;
          $("#r-name").textContent = rec.name;
          $("#r-program").textContent = rec.program;
          $("#r-issued").textContent = rec.issued;
          $("#r-status").textContent = rec.status;
        } else {
          $("#r-bad-id").textContent = id;
        }
        out.focus();
      });
    });
  }
})();
