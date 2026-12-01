(function () {
  "use strict";

  var config = window.PW_CONFIG || {};

  /* ---------- Google Analytics 4 ---------- */
  if (config.ga4Id) {
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(config.ga4Id);
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", config.ga4Id);
  }

  /* ---------- Meta Pixel ---------- */
  if (config.metaPixelId) {
    /* Código base oficial de Meta */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", config.metaPixelId);
    window.fbq("track", "PageView");
  }

  /* ---------- Clics en WhatsApp ---------- */
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest('a[href*="wa.me/"]');
    if (!link) return;
    var ubicacion = link.getAttribute("data-cta") || "sin-ubicacion";

    if (typeof window.gtag === "function") {
      window.gtag("event", "clic_whatsapp", {
        ubicacion: ubicacion,
        transport_type: "beacon",
      });
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "Contact", { content_name: ubicacion });
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    /* Encabezado con borde al hacer scroll */
    var header = document.querySelector(".header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Año en el pie */
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());

    /* Animación de entrada al aparecer en pantalla */
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  });
})();
