"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");

  const springConfig = { damping: 25, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseEnter = () => setVisible(true);
    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const grow = (e) => {
      setHovered(true);
      const el = e.currentTarget;
      if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.closest('a') || el.closest('button')) {
        setText("Click");
      } else if (el.classList.contains("ing-panel")) {
        setText("Explore");
      } else if (el.classList.contains("hero-carousel")) {
        setText("Drag");
      } else {
        setText("");
      }
    };
    const shrink = () => {
      setHovered(false);
      setText("");
    };

    const targets = document.querySelectorAll(
      "a, button, .pillar-card, .product-card, .ing-card, .solution-card, .ing-panel, .hero-carousel"
    );
    
    targets.forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
      });
    };
  }, [pathname]);

  const dotWidth = hovered ? (text ? 80 : 48) : 16;
  const dotHeight = hovered ? 48 : 16;
  const borderRadius = hovered && text ? 24 : 50;

  return (
    <motion.div
      className="cursor-wrapper"
      style={{
        x: cursorX,
        y: cursorY,
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        className="cursor-dot"
        animate={{
          width: dotWidth,
          height: dotHeight,
          borderRadius: borderRadius,
          x: "-50%",
          y: "-50%",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        <AnimatePresence>
          {hovered && text && (
            <motion.span
              className="cursor-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              {text}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
