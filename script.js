
// KATANA Creative Studio
// Interactive experience

document.addEventListener("DOMContentLoaded", () => {

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Reveal sections on scroll
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(
    ".section, .service, .project"
  ).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });

  // Current year
  const year = document.querySelector(".current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  console.log("KATANA Studio initialized.");
});
