"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Observe all reveal elements
    const selectors = ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade, .line-reveal";
    const elements = document.querySelectorAll(selectors);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Counter animation for stat numbers
  useEffect(() => {
    const counters = document.querySelectorAll("[data-count]");

    counters.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const isFloat = String(target).includes(".");
      const duration = 1800;
      const step = 16;
      const increment = (target / duration) * step;
      let current = 0;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const interval = setInterval(() => {
                current += increment;
                if (current >= target) {
                  current = target;
                  clearInterval(interval);
                }
                el.textContent = isFloat
                  ? current.toFixed(1)
                  : Math.floor(current).toLocaleString();
              }, step);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
    });
  }, [pathname]);

  // Parallax for hero background
  useEffect(() => {
    const heroBg = document.querySelector(".hero-bg");
    if (!heroBg) return;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight * 1.5) {
        heroBg.style.transform = `translateY(${scrolled * 0.25}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return null;
}
