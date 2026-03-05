// Custom Cursor Logic
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");
const interactables = document.querySelectorAll(
  "a, button, .project-card, .nav-link, .social-links a",
);

// Only run custom cursor logic on standard non-touch devices
if (window.innerWidth > 768) {
  window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Custom dot follows exact mouse position
    if (cursorDot) {
      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;
    }

    // Custom outline interpolates position for smooth trailing effect
    if (cursorOutline) {
      cursorOutline.animate(
        {
          left: `${posX}px`,
          top: `${posY}px`,
        },
        { duration: 500, fill: "forwards" },
      );
    }
  });

  interactables.forEach((interactive) => {
    interactive.addEventListener("mouseenter", () => {
      if (cursorOutline) cursorOutline.classList.add("hover");
    });

    interactive.addEventListener("mouseleave", () => {
      if (cursorOutline) cursorOutline.classList.remove("hover");
    });
  });
}

// Scrolled Header styling
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Reveal Elements on Scroll Object
const revealElements = document.querySelectorAll(".reveal, .reveal-up");

const revealCallback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      // Stop observing once revealed so it doesn't animate out and in over and over
      observer.unobserve(entry.target);
    }
  });
};

const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach((el) => revealObserver.observe(el));

// Smooth scroll for anchor links natively
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
