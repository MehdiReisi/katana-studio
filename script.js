// KATANA Creative Studio
// Interactive experience + Supabase connection

document.addEventListener("DOMContentLoaded", () => {
  // Initialize the Supabase browser client when the CDN and public config are available.
  if (window.supabase && window.KATANA_CONFIG) {
    window.katanaSupabase = window.supabase.createClient(
      window.KATANA_CONFIG.supabaseUrl,
      window.KATANA_CONFIG.supabasePublishableKey
    );
    console.info("KATANA: Supabase client initialized.");
  } else {
    console.warn("KATANA: Supabase client or public configuration is unavailable.");
  }

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Reveal sections on scroll
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(".section, .service, .project").forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Current year
  const year = document.querySelector(".current-year");
  if (year) year.textContent = new Date().getFullYear();

  console.log("KATANA Studio initialized.");
});
