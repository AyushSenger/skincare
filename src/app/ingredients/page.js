"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";

const ingredients = [
  {
    id: "rose",
    name: "Rose PDRN",
    category: "Cellular Signalling",
    origin: "Damascus Rose Extracts",
    desc: "Polydeoxyribonucleotide (PDRN) is typically extracted from salmon sperm for wound healing in clinics. We pioneered a completely ethical, botanical alternative extracted from the Damascus Rose. Rose PDRN works at a molecular level to signal the skin's fibroblasts to produce collagen and elastin, restoring the architectural integrity of damaged barriers without the inflammation associated with retinol.",
    stats: "Promotes 45% faster epidermal turnover.",
    image: "/ingredient_rose.png",
  },
  {
    id: "ectoin",
    name: "Ectoin (Extremolytes)",
    category: "Environmental Defense",
    origin: "Desert Halophilic Bacteria",
    desc: "Ectoin is an amino acid derivative found in microorganisms that survive in lethal, extreme environments like salt lakes and deserts. When applied to the skin in urban environments, it creates an invisible, hydro-protective shield around cells. This barrier neutralizes the effects of PM2.5 pollution, blue light, and massive temperature fluctuations (45°C heat to A/C environments).",
    stats: "Reduces pollution-induced cellular stress by 82%.",
    image: "/ingredient_ectoin.png",
  },
  {
    id: "chlorophyll",
    name: "Phyto-Chlorophyll",
    category: "Oxidative Neutralization",
    origin: "Alfalfa & Green Botanicals",
    desc: "More than just the pigment that makes plants green, bio-available Chlorophyll is a powerhouse of antioxidants and vitamins (A, C, E, and K). It acts as an aggressive detoxifying agent, oxygenating the deepest layers of the epidermis. This drastically reduces cortisol-induced acne and rapidly clears away the dull, gray pallor caused by heavy city smog.",
    stats: "Accelerates wound healing and neutralizes free radicals.",
    image: "/ingredient_chlorophyll.png",
  }
];

export default function IngredientsPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "10%", top: "20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <p className="label fade-up d1">The Dictionary</p>
          <div className="divider fade-up d1" />
          <h1 className="display fade-up d2" style={{ maxWidth: 840 }}>
            Ingredient<br /><em style={{ color: "var(--rose)" }}>Glossary</em>
          </h1>
          <p className="fade-up d3" style={{ maxWidth: 540, marginTop: 20, fontSize: "1.05rem" }}>
            The absolute purity of nature, directed by extreme clinical laboratory precision. Discover the active molecules repairing your ecosystem.
          </p>
        </div>
      </section>

      {/* ── INGREDIENTS LIST ── */}
      <section className="section" style={{ background: "white", paddingBottom: 120 }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: 120 }}>
            {ingredients.map((ing, i) => {
              const isEven = i % 2 === 0;
              return (
                <div 
                  key={ing.id} 
                  style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
                    gap: 60, 
                    alignItems: "center",
                    direction: isEven ? "ltr" : "rtl"
                  }}
                >
                  {/* IMAGE */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ 
                      width: "100%", 
                      aspectRatio: "4/5", 
                      borderRadius: "var(--radius-xl)", 
                      overflow: "hidden", 
                      boxShadow: "var(--shadow-md)",
                      direction: "ltr"
                    }}
                  >
                    <img src={ing.image} alt={ing.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </motion.div>

                  {/* CONTENT */}
                  <div style={{ direction: "ltr" }}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    >
                      <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--rose)", marginBottom: 8 }}>
                        {ing.category}
                      </p>
                      <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "3rem", lineHeight: 1.1, color: "var(--charcoal)", marginBottom: 12 }}>
                        {ing.name}
                      </h2>
                      <p style={{ fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: 24 }}>
                        Derived from: {ing.origin}
                      </p>
                      <div className="divider" style={{ marginBottom: 24 }} />
                    </motion.div>

                    <motion.p 
                      style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 32 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      {ing.desc}
                    </motion.p>

                    <motion.div 
                      style={{ background: "var(--blush-50)", padding: "20px 24px", borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--gold)" }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    >
                      <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", color: "var(--charcoal)", margin: 0 }}>
                        <strong style={{ color: "var(--gold-dark)" }}>Clinical Fact:</strong> {ing.stats}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section dark-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>The Science In Action</p>
          <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 20 }}>
            Experience Molecular<br /><em style={{ color: "var(--rose-light)" }}>Signalling.</em>
          </h2>
          <p className="reveal d3" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 28px" }}>
            Explore the Collection and discover how we combine these hero ingredients into seamless, minimalistic daily rituals.
          </p>
          <div className="reveal d4">
            <Link href="/products" className="btn btn-primary">Explore The Collection</Link>
          </div>
        </div>
      </section>
    </>
  );
}
