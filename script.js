(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.getElementById("menu-mobile");

  document.getElementById("annee").textContent = new Date().getFullYear();

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (open) {
      mobileMenu.hidden = false;
      document.body.style.overflow = "hidden";
    } else {
      mobileMenu.hidden = true;
      document.body.style.overflow = "";
    }
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  var sections = Array.prototype.map.call(navLinks, function (link) {
    return document.querySelector(link.getAttribute("href"));
  });
  if ("IntersectionObserver" in window && sections.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { if (section) navIo.observe(section); });
  }

  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
  });

  var form = document.getElementById("form-reservation");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var lines = [
      "Objet : " + (data.get("objet") || "Demande"),
      "",
      "Nom : " + (data.get("nom") || ""),
      "E-mail : " + (data.get("email") || ""),
      "Téléphone : " + (data.get("telephone") || ""),
      "Arrivée : " + (data.get("arrivee") || "-"),
      "Départ : " + (data.get("depart") || "-"),
      "Chambres : " + (data.get("chambres") || "1"),
      "Personnes : " + (data.get("personnes") || "2"),
      "",
      "Message :",
      (data.get("message") || "")
    ];
    var subject = "Demande de réservation — " + (data.get("nom") || "La Roselière");
    window.location.href = "mailto:contact@laroseliere.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  });
})();
