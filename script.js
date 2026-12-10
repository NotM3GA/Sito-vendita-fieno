// Fienù — menu mobile, carosello e animazioni leggere
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile accessibile
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
      navLinks.classList.toggle("is-open", open);
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Apri il menu");
      navLinks.classList.remove("is-open");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Apri il menu");
        navLinks.classList.remove("is-open");
      }
    });
  }

  // Carosello: su desktop mostra quattro immagini, su mobile una alla volta.
  const slides = Array.from(document.querySelectorAll(".gallery-slide"));
  const dots = Array.from(document.querySelectorAll(".gallery-dot"));
  const previous = document.getElementById("gallery-prev");
  const next = document.getElementById("gallery-next");
  let active = 0;
  const mobile = window.matchMedia("(max-width: 700px)");
  function showSlide(index) {
    if (!slides.length) return;
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === active);
      slide.setAttribute("aria-hidden", mobile.matches ? String(i !== active) : "false");
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === active);
      if (i === active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }
  previous?.addEventListener("click", () => showSlide(active - 1));
  next?.addEventListener("click", () => showSlide(active + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
  mobile.addEventListener?.("change", () => showSlide(active));
  showSlide(0);

  // Header compatto quando si scorre la pagina.
  const header = document.querySelector(".site-header");
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Comparsa progressiva durante lo scroll; fallback per browser meno recenti.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
});