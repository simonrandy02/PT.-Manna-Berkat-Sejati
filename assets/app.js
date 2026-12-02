(function () {
  "use strict";

  var header = document.getElementById("header");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (item, index) {
      item.style.transitionDelay = Math.min(index % 4, 3) * 60 + "ms";
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-in"); });
  }

  var counters = document.querySelectorAll("[data-count]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var plain = el.getAttribute("data-format") === "year";
    function render(value) {
      el.textContent = (plain ? String(value) : value.toLocaleString("id-ID")) + suffix;
    }
    if (reduceMotion) {
      render(target);
      return;
    }
    var duration = 1400;
    var start = null;
    function frame(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      render(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (counter) { counterObserver.observe(counter); });
  } else {
    counters.forEach(animateCounter);
  }

  var filters = document.querySelectorAll(".filter");
  var products = document.querySelectorAll(".product");
  var emptyState = document.getElementById("emptyState");

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      filters.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });

      var visible = 0;
      products.forEach(function (product) {
        var match = filter === "all" || product.getAttribute("data-cat") === filter;
        product.classList.toggle("is-hidden", !match);
        if (match) {
          visible += 1;
          product.classList.add("is-in");
        }
      });

      if (emptyState) emptyState.hidden = visible !== 0;
    });
  });

  var form = document.getElementById("quoteForm");
  var messageField = document.getElementById("pesan");
  var nameField = document.getElementById("nama");

  document.querySelectorAll("[data-product]").forEach(function (button) {
    button.addEventListener("click", function () {
      var product = button.getAttribute("data-product");
      if (messageField) {
        messageField.value = "Saya ingin meminta harga untuk: " + product + ".";
      }
      var section = document.getElementById("kontak");
      if (section) section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setTimeout(function () {
        if (nameField) nameField.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 600);
      showToast("Produk ditambahkan ke permintaan penawaran");
    });
  });

  if (form) {
    var success = document.getElementById("formSuccess");
    var successText = document.getElementById("successText");
    var submitBtn = document.getElementById("submitBtn");

    function fieldWrap(input) {
      return input.closest(".field");
    }

    function setError(input, message) {
      var wrap = fieldWrap(input);
      var error = wrap ? wrap.querySelector("[data-error-for]") : null;
      if (wrap) wrap.classList.toggle("has-error", Boolean(message));
      if (error) error.textContent = message || "";
    }

    function validate() {
      var valid = true;
      var name = document.getElementById("nama");
      var instansi = document.getElementById("instansi");
      var telepon = document.getElementById("telepon");
      var email = document.getElementById("email");

      if (!name.value.trim()) {
        setError(name, "Nama wajib diisi.");
        valid = false;
      } else if (name.value.trim().length < 2) {
        setError(name, "Nama terlalu pendek.");
        valid = false;
      } else {
        setError(name, "");
      }

      if (!instansi.value.trim()) {
        setError(instansi, "Nama perusahaan atau instansi wajib diisi.");
        valid = false;
      } else {
        setError(instansi, "");
      }

      var phoneValue = telepon.value.replace(/[^0-9]/g, "");
      if (!phoneValue) {
        setError(telepon, "Nomor telepon wajib diisi.");
        valid = false;
      } else if (phoneValue.length < 8) {
        setError(telepon, "Nomor telepon terlalu pendek.");
        valid = false;
      } else {
        setError(telepon, "");
      }

      var emailValue = email.value.trim();
      if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
        setError(email, "Format email belum benar.");
        valid = false;
      } else {
        setError(email, "");
      }

      return valid;
    }

    ["nama", "instansi", "telepon", "email"].forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener("input", function () {
        if (fieldWrap(input) && fieldWrap(input).classList.contains("has-error")) {
          setError(input, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        var firstError = form.querySelector(".has-error input");
        if (firstError) firstError.focus();
        showToast("Periksa kembali data yang belum lengkap");
        return;
      }

      var name = document.getElementById("nama").value.trim();
      var instansi = document.getElementById("instansi").value.trim();

      submitBtn.disabled = true;
      submitBtn.textContent = "Mengirim...";

      setTimeout(function () {
        if (successText) {
          successText.textContent = "Terima kasih, " + name + ". Tim kami akan menghubungi " + instansi + " untuk konfirmasi stok dan penawaran harga.";
        }
        if (success) success.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Kirim permintaan";
        form.reset();
        showToast("Permintaan penawaran berhasil dikirim");
      }, 700);
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
