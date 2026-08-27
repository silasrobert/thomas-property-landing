// Thomas Property — landing page interactions.
(function () {
  "use strict";

  // --- Footer year ---
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // --- Mobile nav toggle ---
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Render listings ---
  var grid = document.getElementById("listing-grid");
  if (grid && typeof LISTINGS !== "undefined") {
    grid.innerHTML = LISTINGS.map(function (l) {
      return (
        '<article class="card">' +
        '<div class="card-media" style="background-image:' + l.gradient + '">' +
        '<span class="card-tag">' + l.tag + "</span></div>" +
        '<div class="card-body">' +
        '<p class="card-price">' + l.price + "</p>" +
        '<h3 class="card-title">' + l.title + "</h3>" +
        '<p class="card-location">' + l.location + "</p>" +
        '<div class="card-meta">' +
        "<span>🛏 " + l.beds + " bd</span>" +
        "<span>🛁 " + l.baths + " ba</span>" +
        "<span>📐 " + l.sqft.toLocaleString() + " sqft</span>" +
        "</div></div></article>"
      );
    }).join("");
  }

  // --- Contact form validation ---
  var form = document.getElementById("contact-form");
  if (form && typeof validateField === "function") {
    var success = document.getElementById("form-success");

    function showError(name, msg) {
      var field = form.querySelector('[name="' + name + '"]');
      var slot = form.querySelector('[data-error-for="' + name + '"]');
      if (slot) slot.textContent = msg;
      if (field) field.parentElement.classList.toggle("invalid", Boolean(msg));
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = ["name", "email", "message"];
      var valid = true;
      fields.forEach(function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        var msg = validateField(name, el ? el.value : "");
        showError(name, msg);
        if (msg) valid = false;
      });
      if (valid) {
        form.reset();
        if (success) success.hidden = false;
      } else if (success) {
        success.hidden = true;
      }
    });

    form.addEventListener("input", function (e) {
      var name = e.target.name;
      if (["name", "email", "message"].indexOf(name) !== -1) {
        showError(name, validateField(name, e.target.value));
      }
    });
  }
})();
