"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    label: "India's First Molecular Phytology Brand",
    headline: ["The Science", "of Calm."],
    headlineAccentColor: "#f0c4cc",
    tagline: '"The Science of Calm. The Spirit of The Rose."',
    body: "We don't just apply ingredients — we signal cells. Intelligent molecular formulations that restore both skin and mind to Homeostasis in just 2–3 steps.",
    cta1: { text: "Explore Collection", href: "/products" },
    cta2: { text: "Our Science", href: "/solutions" },
    img: "/hero_banner_1775545287815.png",
    overlay: "linear-gradient(105deg, rgba(20,10,14,0.72) 0%, rgba(20,10,14,0.45) 50%, rgba(20,10,14,0.15) 100%)",
    stats: [{ n: "7", l: "Products" }, { n: "2–3", l: "Steps" }, { n: "100%", l: "Silicone-Free" }],
  },
  {
    label: "SPF 60+ · PA ++++ · Silicone-Free · PM2.5 Shield",
    headline: ["Your Shield", "Against The City."],
    headlineAccentColor: "#f0c4cc",
    tagline: null,
    body: "Solar-Resilience 0.68 — a Green-Correcting Broad Spectrum veil combining 4–5 clinical steps in one breathable formula. Defends against UVA/UVB, blue light, and urban pollution.",
    cta1: { text: "Shop Solar-Resilience", href: "/products" },
    cta2: { text: "All Products", href: "/products" },
    img: "/product_sunscreen_1775545303664.png",
    overlay: "linear-gradient(105deg, rgba(15,8,10,0.75) 0%, rgba(15,8,10,0.48) 50%, rgba(15,8,10,0.12) 100%)",
    actives: ["Chlorophyll (Green Correction)", "Niacinamide", "Broad-Spectrum UV Filters", "Ectoin"],
    stats: [{ n: "SPF 60+", l: "UV Protection" }, { n: "PA ++++", l: "UVA Shield" }, { n: "0.68", l: "Silicone Index" }],
  },
  {
    label: "Rose PDRN · DNA-Signalling Molecular Technology",
    headline: ["Cortisol &", "Collagen."],
    headlineAccentColor: "#f0c4cc",
    tagline: '"The only moisturiser treating stress and skin simultaneously."',
    body: "Extremolyte Shield Concentrate 7.0 — Rose PDRN + Ectoin Extremolyte target DNA-level repair, treating the root causes of modern skin aging from the inside out.",
    cta1: { text: "The Hero Formula", href: "/products" },
    cta2: { text: "Learn The Science", href: "/solutions" },
    img: "/skincare_ritual_1775545447599.png",
    overlay: "linear-gradient(105deg, rgba(18,8,12,0.72) 0%, rgba(18,8,12,0.44) 50%, rgba(18,8,12,0.12) 100%)",
    actives: ["Rose PDRN", "Ectoin (Extremolyte)", "Bakuchiol", "Tripeptide Complex"],
    stats: [{ n: "PDRN", l: "DNA Signalling" }, { n: "7.0", l: "Formula Code" }, { n: "2-in-1", l: "Cortisol+Collagen" }],
  },
  {
    label: "TXA · NAG · Chlorophyll · Urban Oxidative Defence",
    headline: ["Bright From", "Within."],
    headlineAccentColor: "#f0c4cc",
    tagline: '"Signal cells, don\'t surface-coat them."',
    body: "Glow-Signal TXA Serum 4.0 — Tranexamic Acid and N-Acetyl Glucosamine signal pigment correction at the source. Chlorophyll shields against city oxidative stress.",
    cta1: { text: "Shop Glow-Signal", href: "/products" },
    cta2: { text: "Key Actives", href: "/solutions" },
    img: "/product_serum_1775545341722.png",
    overlay: "linear-gradient(105deg, rgba(10,14,10,0.72) 0%, rgba(10,14,10,0.44) 50%, rgba(10,14,10,0.12) 100%)",
    actives: ["Tranexamic Acid (TXA)", "N-Acetyl Glucosamine (NAG)", "Chlorophyll", "Vitamin C derivative"],
    stats: [{ n: "TXA 4%", l: "Pigment Signal" }, { n: "NAG", l: "Cell Renewal" }, { n: "4.0", l: "Formula Series" }],
  },
  {
    label: "Calm-Signal 0.0 · The Internal Reset",
    headline: ["Steep. Sip.", "Reset."],
    headlineAccentColor: "#f0c4cc",
    tagline: '"A calm mind is the prerequisite for glowing skin."',
    body: "Every Rosabaé order includes our Signature Rose Petal Tea — a Pure Rose Internal Reset Infusion. Because we treat Cortisol and Collagen. The skin with PDRN. The soul with Petals.",
    cta1: { text: "The Full Ritual", href: "/products" },
    cta2: { text: "About Rosabae", href: "/about" },
    img: "/rose_tea_ritual_1775545428796.png",
    overlay: "linear-gradient(105deg, rgba(20,10,14,0.72) 0%, rgba(20,10,14,0.45) 50%, rgba(20,10,14,0.15) 100%)",
    actives: ["Dried Rose Petals", "Adaptogenic Herbs", "Rose Hip", "Calming Botanicals"],
    stats: [{ n: "∞", l: "Every Order" }, { n: "Free", l: "Complimentary" }, { n: "0.0", l: "Calm Signal" }],
  },
];

const INTERVAL = 6000;

const slideVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  enter: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  center: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const fadeUp = {
  enter: { opacity: 0, y: 30, filter: "blur(8px)" },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, filter: "blur(8px)", transition: { duration: 0.6 } }
};

const kenBurns = {
  enter: { scale: 1.15 },
  center: { scale: 1, transition: { duration: 10, ease: "easeOut" } },
  exit: { scale: 1.05, transition: { duration: 1.2 } }
};

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const timeoutRef = useRef(null);

  const go = useCallback((idx) => {
    setCurrent(idx);
    setProgressKey((k) => k + 1);
  }, []);

  const next = useCallback(() => go((current + 1) % slides.length), [current, go]);
  const goTo = useCallback((i) => go(i), [go]);

  useEffect(() => {
    if (paused) return;
    timeoutRef.current = setTimeout(next, INTERVAL);
    return () => clearTimeout(timeoutRef.current);
  }, [current, paused, next]);

  // Drag/swipe support
  const dragStart = useRef(null);
  const handleMouseDown = (e) => { dragStart.current = e.clientX; };
  const handleMouseUp = (e) => {
    if (!dragStart.current) return;
    const delta = e.clientX - dragStart.current;
    if (delta < -50) next();
    else if (delta > 50) go((current - 1 + slides.length) % slides.length);
    dragStart.current = null;
  };

  const s = slides[current];

  return (
    <section
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="carousel-slide active"
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          {/* Full-bleed background image with Ken Burns */}
          <motion.div variants={kenBurns} className="carousel-bg-img" style={{ transformOrigin: "center" }}>
            <img src={s.img} alt={s.headline.join(" ")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </motion.div>

          <div className="carousel-slide-overlay" style={{ background: s.overlay }} />

          {/* Text content overlaid on image using staggered framer-motion */}
          <div className="carousel-content">
            <div className="container">
              <motion.div className="carousel-text-block" variants={staggerContainer}>
                <motion.p variants={fadeUp} className="label cs-label" style={{ marginBottom: 16, color: "rgba(240,196,204,0.9)" }}>
                  {s.label}
                </motion.p>

                <motion.h1 variants={fadeUp} className="display cs-head" style={{ lineHeight: 1.0, color: "#fff" }}>
                  {s.headline[0]}<br />
                  <em style={{ color: s.headlineAccentColor, fontStyle: "italic" }}>
                    {s.headline[1]}
                  </em>
                </motion.h1>

                {s.tagline && (
                  <motion.p variants={fadeUp} className="cs-body" style={{
                    fontFamily: "var(--font-heading)", fontStyle: "italic",
                    color: "rgba(240,196,204,0.85)", fontSize: "1.05rem", marginTop: 16, lineHeight: 1.5,
                  }}>
                    {s.tagline}
                  </motion.p>
                )}

                <motion.p variants={fadeUp} className="cs-body" style={{
                  fontSize: "clamp(0.9rem,1.6vw,1.05rem)", maxWidth: 520,
                  marginTop: 20, color: "rgba(255,255,255,0.78)", lineHeight: 1.8,
                }}>
                  {s.body}
                </motion.p>

                {s.actives && (
                  <motion.div variants={fadeUp} className="cs-body" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                    {s.actives.map((a) => (
                      <span key={a} style={{
                        fontSize: "0.67rem", fontWeight: 500, padding: "5px 13px",
                        borderRadius: "9999px", background: "rgba(240,196,204,0.12)",
                        color: "rgba(240,196,204,0.9)", border: "1px solid rgba(240,196,204,0.28)",
                        letterSpacing: "0.05em", backdropFilter: "blur(8px)",
                      }}>{a}</span>
                    ))}
                  </motion.div>
                )}

                <motion.div variants={fadeUp} className="cs-ctas" style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
                  <Link href={s.cta1.href} className="btn btn-primary">{s.cta1.text}</Link>
                  <Link href={s.cta2.href} className="btn btn-ghost">{s.cta2.text}</Link>
                </motion.div>

                <motion.div variants={fadeUp} className="cs-ctas" style={{
                  display: "flex", gap: 40, marginTop: 52, paddingTop: 24,
                  borderTop: "1px solid rgba(255,255,255,0.15)",
                }}>
                  {s.stats.map((st) => (
                    <div key={st.l}>
                      <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.7rem", color: s.headlineAccentColor, lineHeight: 1 }}>{st.n}</div>
                      <div style={{ fontSize: "0.66rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginTop: 6 }}>{st.l}</div>
                    </div>
                  ))}
                </motion.div>

              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      {!paused && <div key={progressKey} className="carousel-progress" style={{ animationDuration: `${INTERVAL}ms` }} />}

      {/* Arrow buttons */}
      <button
        className="carousel-arrow carousel-arrow-left"
        onClick={() => go((current - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
      >‹</button>
      <button
        className="carousel-arrow carousel-arrow-right"
        onClick={next}
        aria-label="Next slide"
      >›</button>

      {/* Dots */}
      <div className="carousel-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`carousel-dot${i === current ? " active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="carousel-counter" style={{ zIndex: 10 }}>
        <strong>0{current + 1}</strong> / 0{slides.length}
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" style={{ zIndex: 10 }}>
        <div className="scroll-mouse" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
