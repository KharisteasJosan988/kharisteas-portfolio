// NAVBAR
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

// MOBILE NAV
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// FEATURE TABS
const tabs = document.querySelectorAll(".feature-tab");
const panels = document.querySelectorAll(".feature-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((btn) => btn.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.getElementById(tab.dataset.tab);
    if (panel) panel.classList.add("active");
  });
});

// COUNTER ANIMATION
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const prefix = el.dataset.prefix || "";
  const decimals = parseInt(el.dataset.decimal) || 0;
  const useComma = el.dataset.comma === "true";
  const duration = 1800;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    let val = eased * target;
    val = decimals > 0 ? val.toFixed(decimals) : Math.round(val);
    if (useComma) val = Number(val).toLocaleString();
    el.textContent = prefix + val + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// SCROLL REVEAL
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement.querySelectorAll(
            ".fade-up:not(.visible)",
          );
          const idx = Array.from(siblings).indexOf(entry.target);
          setTimeout(
            () => entry.target.classList.add("visible"),
            Math.max(0, idx) * 100,
          );
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
  );

  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  document
    .querySelectorAll(".stat-number[data-target]")
    .forEach((el) => counterObserver.observe(el));
} else {
  document
    .querySelectorAll(".fade-up")
    .forEach((el) => el.classList.add("visible"));
  document.querySelectorAll(".stat-number[data-target]").forEach((el) => {
    const t = parseFloat(el.dataset.target);
    const s = el.dataset.suffix || "";
    const p = el.dataset.prefix || "";
    const d = parseInt(el.dataset.decimal) || 0;
    let v = d > 0 ? t.toFixed(d) : t;
    if (el.dataset.comma === "true") v = Number(v).toLocaleString();
    el.textContent = p + v + s;
  });
}

// CERTIFICATE MODAL
const certificateModal = document.getElementById("certificateModal");
const openCertificate = document.getElementById("openCertificate");
const closeCertificate = document.querySelector(".close-certificate");

openCertificate.addEventListener("click", () => {
  certificateModal.classList.add("active");
  document.body.style.overflow = "hidden";
});

function closePDF() {
  certificateModal.classList.remove("active");
  document.body.style.overflow = "";
}

closeCertificate.addEventListener("click", closePDF);

certificateModal.addEventListener("click", function (e) {
  if (e.target === certificateModal) closePDF();
});

// IMAGE GALLERY MODAL
const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const imageModalClose = document.querySelector(".modal-close");
const nextBtn = document.querySelector(".modal-next");
const prevBtn = document.querySelector(".modal-prev");
const counter = document.querySelector(".modal-counter");
let currentImages = [];
let currentIndex = 0;

document.querySelectorAll(".privacy-grid").forEach((grid) => {
  const images = [...grid.querySelectorAll(".project-image")];
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      currentImages = images;
      currentIndex = index;
      updateGallery();
      imageModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });
});

function updateGallery() {
  modalImg.src = currentImages[currentIndex].src;
  counter.innerHTML = currentIndex + 1 + " / " + currentImages.length;
}

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateGallery();
};

prevBtn.onclick = () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = currentImages.length - 1;
  updateGallery();
};

imageModalClose.onclick = () => {
  imageModal.classList.remove("active");
  document.body.style.overflow = "";
};

imageModal.onclick = (e) => {
  if (e.target === imageModal) {
    imageModal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

// EXPERIENCE MODALS — FIX: was incorrectly reading dataset.imageModal; correct attribute is data-modal
document.querySelectorAll(".exp-detail-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const modalId = button.dataset.modal;
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });
});

document.querySelectorAll(".close-exp-modal").forEach((close) => {
  close.addEventListener("click", () => {
    close.closest(".experience-modal").classList.remove("active");
    document.body.style.overflow = "";
  });
});

// MODAL GALLERY SCROLL (experience)
document.querySelectorAll(".gallery-wrapper").forEach((wrapper) => {
  const gallery = wrapper.querySelector(".modal-gallery");
  wrapper.querySelector(".next").addEventListener("click", () => {
    gallery.scrollBy({ left: gallery.clientWidth, behavior: "smooth" });
  });
  wrapper.querySelector(".prev").addEventListener("click", () => {
    gallery.scrollBy({ left: -gallery.clientWidth, behavior: "smooth" });
  });
});

// GLOBAL KEYBOARD & BACKDROP CLOSE
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePDF();
    if (imageModal.classList.contains("active")) imageModalClose.click();
    document.querySelectorAll(".experience-modal.active").forEach((m) => {
      m.classList.remove("active");
      document.body.style.overflow = "";
    });
  }
  if (!imageModal.classList.contains("active")) return;
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});

window.addEventListener("click", (e) => {
  document.querySelectorAll(".experience-modal").forEach((modal) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
});
