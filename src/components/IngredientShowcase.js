"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const products = [
  {
    name: "Solar-Resilience 0.68",
    sub: "SPF 60+ · PA ++++ · Green-Correcting Veil",
    img: "/product_sunscreen_1775545303664.png",
    claim: "Combines 4–5 clinical steps — colour correction, UV defence, anti-pollution, hydration, and barrier support — in one breathable formula.",
    actives: ["Chlorophyll (Green Correction)", "Niacinamide", "Broad-Spectrum UV Filters", "Ectoin", "Hyaluronic Acid"],
    color: "#8a8a60",
  },
  {
    name: "Oxygenating Pore-Reset 4.5",
    sub: "Tri-Acid Micro-Bubble Cleanser · pH 4.5",
    img: "/product_cleanser_1775545320810.png",
    claim: "Dissolves impurities and liquefies sebum with micro-bubbles while three acids reset pore size and restore your skin's natural acid mantle.",
    actives: ["Lactic Acid", "Mandelic Acid", "Salicylic Acid", "Micro-Bubble Complex", "Aloe Vera"],
    color: "#7a8090",
  },
  {
    name: "Glow-Signal TXA Serum 4.0",
    sub: "TXA · NAG · Chlorophyll Brightening Base",
    img: "/product_serum_1775545341722.png",
    claim: "Signals cells at the DNA level to correct pigmentation at the source. Chlorophyll simultaneously shields against city-level oxidative stress.",
    actives: ["Tranexamic Acid (TXA)", "N-Acetyl Glucosamine (NAG)", "Chlorophyll", "Vitamin C Derivative", "Kojic Acid"],
    color: "#7a9066",
  },
  {
    name: "Glow-TXA Capsule Crème 4.0",
    sub: "Big Four · Active-Burst Repair Matrix",
    img: "/product_moisturizer_1775545358765.png",
    claim: "Four powerhouse actives in micro-capsules that burst on contact — delivering precision, irritation-free repair with every application.",
    actives: ["TXA Micro-Capsules", "Ceramides", "Panthenol", "Squalane", "Niacinamide"],
    color: "#906678",
  },
  {
    name: "Extremolyte Shield 7.0",
    sub: "Rose PDRN · DNA-Signal Moisturiser",
    img: "/skincare_ritual_1775545447599.png",
    claim: "The cornerstone formula. Rose PDRN + Ectoin Extremolyte treat Cortisol damage AND stimulate Collagen repair simultaneously.",
    actives: ["Rose PDRN", "Ectoin (Extremolyte)", "Bakuchiol", "Tripeptide Complex", "Rose Hip Oil"],
    color: "#b07080",
  },
  {
    name: "HA Mandelic Toner 3X",
    sub: "Sebum-Liquefying · Pore-Refining Toner",
    img: "/product_toner_1775545408994.png",
    claim: "Triple-weight Hyaluronic Acid ensures zero hydration compromise while Mandelic Acid resurfaces texture and Zinc PCA controls sebum.",
    actives: ["HA (Triple-Weight)", "Mandelic Acid", "Niacinamide", "Zinc PCA", "Willow Bark"],
    color: "#608080",
  },
  {
    name: "Calm-Signal 0.0",
    sub: "Pure Rose Internal Reset Infusion",
    img: "/rose_tea_ritual_1775545428796.png",
    claim: "Our signature complimentary ritual. A pure rose petal tea — therapeutic reset for the nervous system. Included with every Rosabaé order.",
    actives: ["Dried Rose Petals", "Adaptogenic Herbs", "Rose Hip", "Lavender", "Chamomile"],
    color: "#b07080",
  },
];

// Random float molecules
const molecules = [
  { top: "12%", left: "8%",  dur: "3.2s", tx: "8px",  ty: "-12px" },
  { top: "25%", left: "88%", dur: "4.1s", tx: "-10px", ty: "-18px" },
  { top: "60%", left: "5%",  dur: "3.8s", tx: "14px",  ty: "-8px"  },
  { top: "75%", left: "92%", dur: "5.0s", tx: "-8px",  ty: "-14px" },
  { top: "45%", left: "50%", dur: "4.5s", tx: "10px",  ty: "-20px" },
  { top: "85%", left: "35%", dur: "3.5s", tx: "-12px", ty: "-10px" },
];

export default function IngredientShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="ingredient-showcase">
      {/* Floating molecule dots */}
      {molecules.map((m, i) => (
        <div key={i} className="molecule-dot" style={{ top: m.top, left: m.left, "--dur": m.dur, "--tx": m.tx, "--ty": m.ty }} />
      ))}

      <div className="container" style={{ position: "relative", zIndex: 5 }}>
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ marginBottom: 50, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}
        >
          <div>
            <p className="label" style={{ color: "var(--rose)" }}>Inside Every Formula</p>
            <div style={{ width: 56, height: 2, background: "linear-gradient(90deg, var(--rose), var(--rose-light))", borderRadius: 2, margin: "14px 0 20px" }} />
            <h2 className="headline" style={{ color: "var(--charcoal)" }}>
              The Ingredient<br /><em style={{ color: "var(--rose)" }}>Intelligence</em>
            </h2>
            <p style={{ maxWidth: 460, fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: 14 }}>
              Every bioactive is chosen for a reason. Hover to expand the panel and explore the molecular strategy behind each formula.
            </p>
          </div>
        </motion.div>

        {/* Dynamic Interactive Accordion */}
        <div className="ing-accordion">
          {products.map((p, i) => {
            const isActive = activeIdx === i;
            return (
              <motion.div 
                layout
                key={p.name} 
                className={`ing-panel ${isActive ? "active" : ""}`}
                onMouseEnter={() => setActiveIdx(i)}
                style={{ borderTop: `3px solid ${p.color}80` }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              >
                {/* COLLAPSED STATE */}
                <AnimatePresence>
                  {!isActive && (
                    <motion.div 
                      key="collapsed"
                      className="ing-panel-collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="num">{String(i + 1).padStart(2, "0")}</div>
                      <div className="vert-text">{p.name.split(" ")[0]}</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* EXPANDED STATE */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      key="expanded"
                      className="ing-panel-expanded"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      style={{ pointerEvents: 'auto' }}
                    >
                      {/* Floating Image with Breathing Aura */}
                      <div className="ing-card-img">
                        <div className="ing-aura" style={{
                          position: "absolute", top: "50%", left: "50%",
                          width: "60%", height: "60%", borderRadius: "50%",
                          background: `radial-gradient(circle, ${p.color}55 0%, transparent 70%)`
                        }} />
                        <motion.img 
                          src={p.img} 
                          alt={p.name} 
                          layoutId={`ing-img-${i}`}
                          transition={{ type: "spring", stiffness: 150, damping: 20 }}
                        />
                      </div>

                      <div className="ing-card-number">{String(i + 1).padStart(2, "0")}</div>

                      {/* Glass Content */}
                      <motion.div 
                        className="ing-card-content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <div className="ing-card-name">{p.name}</div>
                        <div className="ing-card-sub">{p.sub}</div>

                        <div className="ing-chips">
                          {p.actives.map((a) => (
                            <span key={a} className="ing-chip">{a}</span>
                          ))}
                        </div>

                        <div className="ing-claim">{p.claim}</div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom quote */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ textAlign: "center", marginTop: 70 }}
        >
          <p style={{
            fontFamily: "var(--font-heading)", fontStyle: "italic",
            fontSize: "clamp(1.1rem,2vw,1.5rem)", color: "var(--charcoal-mid)",
            maxWidth: 680, margin: "0 auto",
          }}>
            &ldquo;We don&apos;t just formulate products — we architect molecular conversations between the skin and its environment.&rdquo;
          </p>
          <p style={{ marginTop: 12, fontSize: "0.75rem", color: "var(--rose-dark)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            — Rosabae Beauté, Molecular Phytology
          </p>
        </motion.div>
      </div>
    </section>
  );
}
