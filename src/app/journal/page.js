"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";

const articles = [
  {
    id: 1,
    title: "The Science of Silence: Cortisol and Your Skin Barrier",
    category: "Clinical Research",
    date: "August 12, 2026",
    image: "/journal_cortisol.png",
    excerpt: "How modern urban stress breaks down lipid structures, and why traditional moisturizers are failing to address the true root cause of inflammation.",
    height: "100%",
  },
  {
    id: 2,
    title: "Formulating for Mumbai Heat and Delhi Dust",
    category: "Urban Adaptation",
    date: "July 28, 2026",
    image: "/journal_climate.png",
    excerpt: "The Indian metro climate requires a completely different approach to barrier defense. Discover how we built the Extremolyte Shield to adapt to 45°C fluctuations.",
    height: "100%",
  },
  {
    id: 3,
    title: "Why Rose PDRN is the Future of Cellular Repair",
    category: "Ingredient Intelligence",
    date: "July 12, 2026",
    image: "/journal_pdrn.png",
    excerpt: "Moving beyond surface hydration into the era of bio-signalling. How plant-derived DNA fragments teach your cells to repair themselves.",
    height: "100%",
  }
];

export default function JournalPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -40, top: "10%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <p className="label fade-up d1">The Editorial</p>
          <div className="divider fade-up d1" />
          <h1 className="display fade-up d2" style={{ maxWidth: 840 }}>
            The Rosabae<br /><em style={{ color: "var(--rose)" }}>Journal</em>
          </h1>
          <p className="fade-up d3" style={{ maxWidth: 540, marginTop: 20, fontSize: "1.05rem" }}>
            A deep dive into the intersection of extreme botanical science, modern urban stress, and perfectly engineered dermal homeostasis.
          </p>
        </div>
      </section>

      {/* ── JOURNAL GRID ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
            gap: "56px 40px" 
          }}>
            {articles.map((article, i) => (
              <motion.div 
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div style={{ 
                  width: "100%", 
                  aspectRatio: "3/4", 
                  borderRadius: "var(--radius-xl)", 
                  overflow: "hidden", 
                  marginBottom: 28,
                  position: "relative"
                }}>
                  <motion.img 
                    src={article.image} 
                    alt={article.title} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  <div style={{
                    position: "absolute", top: 16, left: 16,
                    background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)",
                    padding: "6px 14px", borderRadius: "99px",
                    fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--charcoal)"
                  }}>
                    {article.category}
                  </div>
                </div>
                
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.08em", marginBottom: 12 }}>
                  {article.date}
                </p>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.75rem", lineHeight: 1.1, color: "var(--charcoal)", marginBottom: 16 }}>
                  {article.title}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 24, flex: 1 }}>
                  {article.excerpt}
                </p>
                <div>
                  <MagneticButton href="#" className="btn btn-outline" style={{ padding: "10px 24px", fontSize: "0.68rem" }}>
                    Read Article
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section dark-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>Stay Informed</p>
          <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 20 }}>
            <em style={{ color: "var(--rose-light)" }}>Intelligence</em> Delivered.
          </h2>
          <p className="reveal d3" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 28px" }}>
            Subscribe to the Journal for weekly insights on ingredient science, market truths, and navigating urban stress.
          </p>
          <form className="newsletter-form reveal d4" style={{ margin: "0 auto" }} onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="newsletter-input" aria-label="Email address" />
            <MagneticButton type="submit" className="btn btn-primary">Subscribe</MagneticButton>
          </form>
        </div>
      </section>
    </>
  );
}
