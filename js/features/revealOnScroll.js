import { REDUCED_MOTION_QUERY } from "../constants.js";

const REVEAL_CLASS = "reveal-init";
const VISIBLE_CLASS = "reveal-visible";
const REVEAL_THRESHOLD = 0.08;

export function initRevealOnScroll() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add(VISIBLE_CLASS);
        observer.unobserve(entry.target);
      });
    },
    { threshold: REVEAL_THRESHOLD, rootMargin: "0px 0px -8% 0px" },
  );

  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add(REVEAL_CLASS);
    observer.observe(section);
  });
}
