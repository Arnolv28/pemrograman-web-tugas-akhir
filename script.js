/* =========================================================
   Script Portofolio Arnolv Aprilla Habibie
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initSmoothScroll();
  initRevealOnScroll();
  initContactForm();
});

/* ---------- 1. Navbar berubah saat di-scroll ---------- */
function initNavbarScroll() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- 2. Smooth scroll + tutup menu mobile setelah klik ---------- */
function initSmoothScroll() {
  const navCollapse = document.getElementById("navbarMain");
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      // Tutup menu hamburger di layar kecil
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
}

/* ---------- 3. Animasi muncul saat elemen masuk layar ---------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- 4. Validasi formulir kontak + integrasi mailto ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const alertBox = document.getElementById("formAlert");
  const EMAIL_TO = "arnolv.habibie28@gmail.com";

  const fields = {
    nama: {
      el: document.getElementById("nama"),
      error: document.getElementById("namaError"),
      validate: (v) => v.length >= 3,
    },
    email: {
      el: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    },
    subjek: {
      el: document.getElementById("subjek"),
      error: document.getElementById("subjekError"),
      validate: (v) => v.length > 0,
    },
    pesan: {
      el: document.getElementById("pesan"),
      error: document.getElementById("pesanError"),
      validate: (v) => v.length >= 10,
    },
  };

  // Validasi per field saat pengguna selesai mengisi (blur) dan saat mengetik
  // setelah field pernah bermasalah
  Object.values(fields).forEach((field) => {
    field.el.addEventListener("blur", () => checkField(field));
    field.el.addEventListener("input", () => {
      if (field.el.classList.contains("is-invalid")) checkField(field);
    });
  });

  function checkField(field) {
    const value = field.el.value.trim();
    const isValid = field.validate(value);

    field.el.classList.toggle("is-invalid", !isValid);
    field.el.classList.toggle("is-valid", isValid && value.length > 0);
    return isValid;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.values(fields).map(checkField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      const firstInvalid = Object.values(fields).find((f) =>
        f.el.classList.contains("is-invalid")
      );
      firstInvalid?.el.focus();
      return;
    }

    const nama = fields.nama.el.value.trim();
    const email = fields.email.el.value.trim();
    const subjek = fields.subjek.el.value.trim();
    const pesan = fields.pesan.el.value.trim();

    const body = `Halo Arnolv,\n\nSaya ${nama} (${email}).\n\n${pesan}`;
    const mailtoLink =
      `mailto:${EMAIL_TO}` +
      `?subject=${encodeURIComponent(subjek)}` +
      `&body=${encodeURIComponent(body)}`;

    showAlert(alertBox);
    window.location.href = mailtoLink;

    form.reset();
    Object.values(fields).forEach((f) =>
      f.el.classList.remove("is-valid", "is-invalid")
    );
  });
}

/* ---------- Notifikasi sukses ---------- */
function showAlert(alertBox) {
  if (!alertBox) return;

  alertBox.classList.remove("d-none");

  clearTimeout(showAlert.timer);
  showAlert.timer = setTimeout(() => {
    alertBox.classList.add("d-none");
  }, 6000);
}
