document.addEventListener("DOMContentLoaded", () => {

  // =====================
  // NAV SCROLL (SAFE)
  // =====================
  const nav = document.querySelector("nav");
  const mobileNav = document.querySelector("nav.mobile-nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      nav?.classList.add("scrolled");
      mobileNav?.classList.add("scrolled");
    } else {
      nav?.classList.remove("scrolled");
      mobileNav?.classList.remove("scrolled");
    }
  });

  // =====================
  // MOBILE MENU
  // =====================
  const menuIcon = document.querySelector(".menu-icon");
  const closeIcon = document.querySelector(".close-icon");
  const mobileMenu = document.querySelector(".mobile-menu-container");

  menuIcon?.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });

  closeIcon?.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });

  // =====================
  // LOAD JSON (DYNAMIC)
  // =====================
  fetch("data.json")
    .then(res => res.json())
    .then(data => {

      /* -------- HERO -------- */
      document.querySelector(".hero-section h1").innerHTML =
        data.hero.title.replace("Game Dev", "<br/>Game Dev");

      document.querySelector(".hero-section p").innerText =
        data.hero.description;

      document.querySelector(".students-enrolled h3").innerText =
        data.hero.students;

      document.querySelector(".overall-rating h3").innerText =
        data.hero.rating;

      /* -------- TESTIMONIALS -------- */
      const testimonialCards = document.querySelectorAll(".testimonial-card");

      testimonialCards.forEach((card, index) => {
        const t = data.testimonials[index];
        if (!t) return;

        card.querySelector(".content").innerText = t.message;
        card.querySelector(".info h4").innerText = t.name;
        card.querySelector(".company").innerText = t.company;
        card.querySelector("img").src = t.image;
      });

      /* -------- COURSES -------- */
      const courseCards = document.querySelectorAll(".course-card");

      courseCards.forEach((card, index) => {
        const c = data.courses[index];
        if (!c) return;

        card.querySelector("img").src = c.image;
        card.querySelector("h3").innerText = c.title;
        card.querySelector(".duration").innerText = c.duration;
      });

    })
    .catch(err => console.error("JSON load error:", err));
});
