(() => {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Navratan child menu: tap to open on touch / small screens
  document.querySelectorAll(".nav-links .has-sub > a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const parent = link.parentElement;
      if (!parent) return;
      const isTouch = window.matchMedia("(hover: none), (max-width: 900px)").matches;
      if (!isTouch) return;
      // First tap opens submenu; second tap (when already open) follows the link.
      if (!parent.classList.contains("is-open")) {
        event.preventDefault();
        document.querySelectorAll(".nav-links .has-sub.is-open").forEach((el) => {
          if (el !== parent) el.classList.remove("is-open");
        });
        parent.classList.add("is-open");
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(".nav-links .has-sub")) return;
    document.querySelectorAll(".nav-links .has-sub.is-open").forEach((el) => {
      el.classList.remove("is-open");
    });
  });
})();
