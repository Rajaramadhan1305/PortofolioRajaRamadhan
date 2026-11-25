(function () {
  const SECTION_LABELS = {
    profil: "Profil & Karya",
    "front-end-stack": "Front-End Web & Mobile",
    karya: "Karya",
    kontak: "Kontak"
  };

  function setupProfilePhotoFallback() {
    const img = document.getElementById("profile-photo");
    const fallback = document.getElementById("profile-photo-fallback");
    if (!img || !fallback) return;

    const showFallback = () => {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
    };

    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  }

  function syncNavWithScroll(sectionId) {
    const label = document.getElementById("header-active-section");
    if (label && SECTION_LABELS[sectionId]) {
      label.textContent = SECTION_LABELS[sectionId];
    }

    document.querySelectorAll(".desktop-nav-link").forEach((link) => {
      const active = link.getAttribute("data-target") === sectionId;
      link.classList.toggle("text-sky-400", active);
      link.classList.toggle("font-semibold", active);
      link.classList.toggle("text-slate-300", !active);
    });

    document.querySelectorAll(".bottom-nav-link").forEach((link) => {
      const current = link.getAttribute("data-target") === sectionId;
      if (current) {
        link.className =
          "bottom-nav-link flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[44px] text-sky-400 font-semibold";
      } else {
        link.className =
          "bottom-nav-link flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[44px] text-slate-400 hover:text-sky-300";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupProfilePhotoFallback();

    const sections = document.querySelectorAll(".section-anchor");
    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target.id) {
              syncNavWithScroll(entry.target.id);
            }
          });
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: 0.05 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  });
})();