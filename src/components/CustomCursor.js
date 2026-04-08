"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    let raf;
    let mx = 0, my = 0, rx = 0, ry = 0;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      // Dot snaps immediately
      d.style.left = mx + "px";
      d.style.top = my + "px";
    };

    // Ring lerps toward dot
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      rx = lerp(rx, mx, 0.14);
      ry = lerp(ry, my, 0.14);
      r.style.left = rx + "px";
      r.style.top = ry + "px";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Hover expand on interactive elements
    const grow = () => { r.classList.add("cursor-grow"); d.classList.add("cursor-dot-hide"); };
    const shrink = () => { r.classList.remove("cursor-grow"); d.classList.remove("cursor-dot-hide"); };
    const targets = document.querySelectorAll("a, button, .pillar-card, .product-card, .ing-card, .solution-card");
    targets.forEach((el) => { el.addEventListener("mouseenter", grow); el.addEventListener("mouseleave", shrink); });

    // Hide on leave, show on enter
    const hide = () => { d.style.opacity = "0"; r.style.opacity = "0"; };
    const show = () => { d.style.opacity = "1"; r.style.opacity = "1"; };
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", show);
    window.addEventListener("mousemove", move);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", show);
      targets.forEach((el) => { el.removeEventListener("mouseenter", grow); el.removeEventListener("mouseleave", shrink); });
    };
  }, [pathname]);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
