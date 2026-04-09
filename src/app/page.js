"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroCarousel from "@/components/HeroCarousel";
import IngredientShowcase from "@/components/IngredientShowcase";
import MagneticButton from "@/components/MagneticButton";

const pillars = [
  { num: "I",   title: "Molecular Signaling",   take: '"We don\'t just add moisture; we add information."',   desc: "Using Rose PDRN and Ectoin (Extremolytes), we bridge raw botanical power with high-tech lab precision." },
  { num: "II",  title: "Urban Adaptation",       take: '"Skincare designed for the toxicity of the modern metro."', desc: "Products engineered for Indian humidity, dust, and the emotional pace of modern life." },
  { num: "III", title: "Biomimetic Integrity",   take: '"Respecting the skin\'s architecture, not masking it."',  desc: "Biomimetic messengers that teach skin to repair itself — silicone-free, intelligence-first." },
  { num: "IV",  title: "Ethical Phyto-Logic",    take: '"The power of the plant, directed by the precision of the lab."', desc: "We pair high-performance clinicals with a sensory rose ritual to return skin and mind to Homeostasis." },
];

const featuredProducts = [
  { name: "Solar-Resilience 0.68",             secondary: "SPF 60+ | PA ++++ | Silicone-Free",           desc: "Multi-tasking sun shield combining 4–5 clinical steps into one breathable, silicone-free veil.",                         price: "₹950",   badge: "Bestseller",   img: "/product_sunscreen_1775545303664.png" },
  { name: "Glow-Signal TXA Serum 4.0",         secondary: "Chlorophyll, NAG & TXA Brightening Base",      desc: "DNA-level brightening — reducing pigmentation while defending against urban oxidative stress.",                         price: "₹1,150", badge: "New Launch",   img: "/product_serum_1775545341722.png"     },
  { name: "Extremolyte Shield Concentrate 7.0", secondary: "Rose PDRN Face Moisturiser",                  desc: "Treats Cortisol and Collagen simultaneously with Rose PDRN molecular signalling.",                                     price: "₹1,350", badge: "Hero Formula", img: "/skincare_ritual_1775545447599.png"  },
];

const solutions = [
  { icon: "🧬", title: "Cognitive Formulation",               desc: "Bioavailable actives the skin recognises at a cellular level — deep communication rather than surface coating." },
  { icon: "🌿", title: "Ancestral Logic × Future Lab",        desc: "Engineered for Mumbai's humidity, Delhi's dust, and the emotional pace of modern India." },
  { icon: "✦",  title: "Skintelligence Clarity",              desc: "No 10-step overwhelm. Intentional routines that understand the skin's biological clock." },
  { icon: "🌸", title: "Emotional Rituals & Equilibrium",     desc: "Every Rosabaé order includes our Signature Rose Petal Tea — a therapeutic break for the nervous system." },
];

const brochureStats = [
  { num: "7",    suffix: "",   label: "Bioactive Products",       sub: "Each a precision tool"          },
  { num: "2026", suffix: "",   label: "Founded in Delhi",          sub: "India's First Mol. Phytology"  },
  { num: "100",  suffix: "%",  label: "Silicone-Free",             sub: "No compromise on integrity"    },
  { num: "3",    suffix: "",   label: "Step Max Routine",          sub: "Dermal minimalism"              },
];

const brandVoice = [
  { icon: "🌿", title: "The Sage",       desc: "Wise, grounded in nature, calm — the emotional anchor of the brand." },
  { icon: "🏛️", title: "The Architect",  desc: "Precise, technical, structural — the scientific rigour behind every formula." },
  { icon: "✨", title: "The Result",      desc: "Clinical Elegance. Scientific truths delivered with high-fashion aesthetics." },
];

export default function Home() {
  return (
    <>
      {/* ── HERO CAROUSEL ── */}
      <HeroCarousel />

      {/* ── MARQUEE ── */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[
            "Molecular Phytology","Rose PDRN","Radical Simplification","Dermal Homeostasis",
            "Urban Adaptation","Biomimetic Integrity","Ethical Phyto-Logic","Skintelligence Clarity",
            "India's First","Science of Calm","Spirit of the Rose","Before Anyone Else",
            "Molecular Phytology","Rose PDRN","Radical Simplification","Dermal Homeostasis",
            "Urban Adaptation","Biomimetic Integrity","Ethical Phyto-Logic","Skintelligence Clarity",
            "India's First","Science of Calm","Spirit of the Rose","Before Anyone Else",
          ].map((item, i) => (
            <span key={i} className="marquee-item">{item}<span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      {/* ── ABOUT INTRO ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img reveal-scale">
              <img src="/about_skincare_1775545379480.png" alt="Rosabae skincare model" />
              <div className="about-badge">
                <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}>EST.</span>
                <span style={{ fontSize: "1.4rem", fontWeight: 600 }}>2026</span>
                <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em" }}>DELHI</span>
              </div>
            </div>
            <div>
              <p className="label reveal d1">About Rosabae</p>
              <div className="divider line-reveal" />
              <h2 className="headline reveal d2" style={{ marginBottom: 20 }}>High-Science.<br /><em>Emotion-Led.</em></h2>
              <p className="reveal d3" style={{ marginBottom: 16 }}>
                Rosabae Beauté is built on the belief that skin is not a surface to be corrected
                but a <strong>living ecosystem to be nurtured</strong>. We blend bio-genic wisdom with clinical
                innovation, creating skincare that restores both the skin&apos;s architecture and the
                consumer&apos;s emotional equilibrium.
              </p>
              <p className="reveal d4" style={{ marginBottom: 28 }}>
                We redefine everyday skincare as an act of devotion — a quiet, sensory ritual
                where science meets soul.
              </p>
              <ul className="name-list reveal d5">
                <li><strong>The Rose:</strong>&ensp;Ancient phyto-intelligence and natural nurture.</li>
                <li><strong>The Beauté:</strong>&ensp;Advanced biotechnology and clinical precision.</li>
                <li><strong>The Bae:</strong>&ensp;Affection, closeness, and lifelong biological commitment.</li>
              </ul>
              <div className="reveal d6" style={{ marginTop: 32 }}>
                <MagneticButton href="/about" className="btn btn-outline">Our Full Story</MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND PILLARS ── */}
      <section className="section" style={{ background: "var(--blush-50)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -80, top: "50%", transform: "translateY(-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="section-header reveal" style={{ textAlign: "center" }}>
            <p className="label">The Brand DNA</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">The Rosabaé Pillars</h2>
            <p style={{ maxWidth: 560, margin: "16px auto 0", fontSize: "0.95rem" }}>
              Four foundational commitments that define every formula, every ritual, every result.
            </p>
          </div>
          <div className="pillars-grid">
            {pillars.map((p, i) => (
              <div key={p.num} className={`pillar-card reveal d${i + 1}`}>
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-title">{p.title}</div>
                <div className="pillar-take">{p.take}</div>
                <p className="pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE FORMULATION LAB ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="about-grid" style={{ direction: "rtl" }}>
            <motion.div 
              className="about-img" 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src="/lab_botanical.png" alt="Aesthetic botanical skincare lab" />
            </motion.div>
            <div style={{ direction: "ltr" }}>
              <motion.p 
                className="label" 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.8 }}
              >
                Clinical Methodology
              </motion.p>
              <div className="divider" style={{ background: "var(--rose)" }} />
              <motion.h2 
                className="headline" 
                style={{ marginBottom: 20 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                The Formulation <br /><em>Laboratory.</em>
              </motion.h2>
              <motion.p 
                style={{ marginBottom: 16 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Traditional botanical extracts die on the surface of the skin. Using advanced <strong>bio-fermentation and micro-encapsulation</strong>, we shrink powerful phyto-compounds down to a molecular size the skin can actually recognize.
              </motion.p>
              <motion.p 
                style={{ marginBottom: 28 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                The result? Active ingredients that bypass the lipid barrier to signal cellular repair from the inside out — maintaining 100% molecular integrity without the use of irritating chemical carriers.
              </motion.p>
              <motion.div 
                style={{ marginTop: 32 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <MagneticButton href="/solutions" className="btn btn-outline">Explore Our Process</MagneticButton>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INGREDIENT SHOWCASE ── */}
      <IngredientShowcase />

      {/* ── FEATURED PRODUCTS ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="section-header reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <p className="label">Our Collection</p>
              <div className="divider line-reveal" />
              <h2 className="headline">Featured Products</h2>
            </div>
            <MagneticButton href="/products" className="btn btn-outline" style={{ marginBottom: 8 }}>View All 7 →</MagneticButton>
          </div>
          <div className="products-grid">
            {featuredProducts.map((p, i) => (
              <div key={p.name} className={`product-card reveal d${i + 1}`}>
                <div className="product-img">
                  <img src={p.img} alt={p.name} />
                  <span className="product-badge">{p.badge}</span>
                </div>
                <div className="product-body">
                  <div className="product-name">{p.name}</div>
                  <div className="product-secondary">{p.secondary}</div>
                  <p className="product-desc">{p.desc}</p>
                  <div className="product-footer">
                    <span className="product-price">{p.price}</span>
                    <MagneticButton href="/products" className="btn btn-primary" style={{ padding: "9px 20px", fontSize: "0.72rem" }}>Explore</MagneticButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND VOICE ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 52 }}>
            <p className="label">Brand Voice</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">The Sage-Architect</h2>
            <p style={{ maxWidth: 560, margin: "14px auto 0", fontSize: "0.95rem" }}>
              Rosabae speaks with <strong>Clinical Elegance</strong> — scientific truths delivered with high-fashion aesthetics. Never aggressive, always authoritative.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
            {brandVoice.map((v, i) => (
              <div key={v.title} className={`solution-card reveal d${i + 1}`} style={{ textAlign: "center" }}>
                <div className="sol-icon" style={{ margin: "0 auto 20px", fontSize: "1.8rem", width: 60, height: 60 }}>{v.icon}</div>
                <div className="sol-title">{v.title}</div>
                <p style={{ fontSize: "0.875rem" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR SOLUTIONS ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: "center" }}>
            <p className="label">Why Rosabae</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Our Solutions</h2>
            <p style={{ maxWidth: 580, margin: "16px auto 0" }}>
              The modern world is a stress test. The heat, the pollution, the noise.
              Rosabaé is the <em style={{ color: "var(--rose)" }}>&ldquo;Silence.&rdquo;</em>
            </p>
          </div>
          <div className="solutions-grid">
            {solutions.map((s, i) => (
              <div key={s.title} className={`solution-card reveal d${i + 1}`}>
                <div className="sol-icon">{s.icon}</div>
                <div className="sol-title">{s.title}</div>
                <p style={{ fontSize: "0.875rem" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ textAlign: "center", marginTop: 48 }}>
            <MagneticButton href="/solutions" className="btn btn-primary">Deep Dive Into The Science</MagneticButton>
          </div>
        </div>
      </section>

      {/* ── CLINICAL EFFICACY ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="about-grid">
            <div>
              <motion.p 
                className="label" 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.8 }}
              >
                Proven Results
              </motion.p>
              <div className="divider line-reveal" style={{ background: "var(--gold)" }} />
              <motion.h2 
                className="headline" 
                style={{ marginBottom: 20 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Clinical <br /><em style={{ color: "var(--rose-dark)" }}>Efficacy.</em>
              </motion.h2>
              <motion.p 
                style={{ marginBottom: 28 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                In a 4-week independent clinical trial involving 120 subjects living in high-pollution urban metro environments, our molecular signalling formulas demonstrated unprecedented barrier recovery.
              </motion.p>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { p: "94%", label: "felt reduced cortisol-induced inflammation in 48 hours." },
                  { p: "88%", label: "saw improved skin luminosity and texture." },
                  { p: "100%", label: "experienced zero irritation on active breakouts." }
                ].map((stat, i) => (
                  <motion.div 
                    key={stat.p}
                    style={{ display: "flex", gap: 20, alignItems: "center" }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + (i * 0.15) }}
                  >
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", color: "var(--rose)", lineHeight: 1, minWidth: 100 }}>
                      {stat.p}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "var(--charcoal-mid)", lineHeight: 1.5, flex: 1 }}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div 
              className="about-img" 
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }} 
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src="/glowing_skin.png" alt="Glowing healthy skin" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section style={{ background: "var(--blush-100)", padding: "72px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, textAlign: "center" }}>
            {brochureStats.map((s, i) => (
              <div key={s.label} className={`reveal d${i + 1}`}>
                <div style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem,4vw,4rem)", color: "var(--rose)", lineHeight: 1, marginBottom: 6 }}>
                  {s.num}{s.suffix}
                </div>
                <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", color: "var(--charcoal)", marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AS FEATURED IN (PRESS) ── */}
      <section style={{ padding: "40px 0", borderBottom: "1px solid var(--border)", background: "white", overflow: "hidden" }}>
        <p style={{ textAlign: "center", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 24 }}>
          As Featured In
        </p>
        <div style={{ display: "flex", width: "200%", animation: "marquee 25s linear infinite" }}>
          {[1, 2].map((set) => (
            <div key={set} style={{ display: "flex", justifyContent: "space-around", flex: 1, alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "2rem", color: "var(--charcoal)", opacity: 0.8 }}>VOGUE</span>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.6rem", color: "var(--charcoal)", opacity: 0.8 }}>Harper&apos;s BAZAAR</span>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", letterSpacing: "0.1em", color: "var(--charcoal)", opacity: 0.8 }}>ELLE</span>
              <span style={{ fontFamily: "sans-serif", fontWeight: 700, fontSize: "1.8rem", letterSpacing: "-0.05em", color: "var(--charcoal)", opacity: 0.8 }}>GQ</span>
              <span style={{ fontFamily: "sans-serif", fontSize: "1.5rem", letterSpacing: "0.15em", color: "var(--charcoal)", opacity: 0.8 }}>VANITY FAIR</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── THE EXPERT PANEL ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
            <p className="label">Social Proof</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">The Expert Panel</h2>
            <p style={{ maxWidth: 560, margin: "16px auto 0", fontSize: "0.95rem" }}>
              Rosabae&apos;s molecular formulations are rigorously validated by leading clinical dermatologists and botanical biochemists.
            </p>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 64 }}>
            {/* Expert 1 */}
            <motion.div 
              style={{ display: "flex", gap: 40, alignItems: "center", flexWrap: "wrap", direction: "ltr" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div style={{ width: 220, height: 280, borderRadius: "var(--radius-lg)", overflow: "hidden", flexShrink: 0, boxShadow: "var(--shadow-sm)" }}>
                <img src="/expert_dermatologist.png" alt="Dr. Ananya Sharma" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: "1 1 300px" }}>
                <p style={{ fontSize: "1.25rem", fontStyle: "italic", fontFamily: "var(--font-heading)", color: "var(--charcoal)", lineHeight: 1.5, marginBottom: 20 }}>
                  &ldquo;The integration of Rose PDRN into a daily routine is revolutionary. I&apos;ve seen patients with severe urban-induced barrier damage recover their skin&apos;s natural equilibrium in half the time compared to traditional ceramide creams. It doesn&apos;t just coat the skin; it signals actual repair.&rdquo;
                </p>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontWeight: 600, fontSize: "1.05rem", color: "var(--charcoal)" }}>Dr. Ananya Sharma, MD</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>Board Certified Dermatologist & Clinical Researcher</span>
                </div>
              </div>
            </motion.div>

            {/* Expert 2 */}
            <motion.div 
              style={{ display: "flex", gap: 40, alignItems: "center", flexWrap: "wrap", flexDirection: "row-reverse" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div style={{ width: 220, height: 280, borderRadius: "var(--radius-lg)", overflow: "hidden", flexShrink: 0, boxShadow: "var(--shadow-sm)" }}>
                <img src="/expert_biochemist.png" alt="Dr. Ishaan Kapoor" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: "1 1 300px", textAlign: "right" }}>
                <p style={{ fontSize: "1.25rem", fontStyle: "italic", fontFamily: "var(--font-heading)", color: "var(--charcoal)", lineHeight: 1.5, marginBottom: 20 }}>
                  &ldquo;Formulating for the Indian climate requires a fundamental shift in biochemistry. By using Extremolytes like Ectoin, we&apos;ve essentially given the skin a micro-shield that autonomously adapts to 90% humidity and extreme particulate pollution without feeling heavy.&rdquo;
                </p>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                  <span style={{ fontWeight: 600, fontSize: "1.05rem", color: "var(--charcoal)" }}>Dr. Ishaan Kapoor, PhD</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>Chief Formulator & Botanical Bio-Chemist</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ROSE TEA RITUAL ── */}
      <section className="section ritual">
        <div className="container">
          <div className="ritual-grid">
            <div className="ritual-img reveal-left">
              <img src="/rose_tea_ritual_1775545428796.png" alt="Rose petal tea ritual" />
            </div>
            <div>
              <p className="label reveal d1">Calm-Signal 0.0</p>
              <div className="divider line-reveal" />
              <h2 className="headline reveal d2">The Rose Petal<br /><em>Internal Reset</em></h2>
              <p className="reveal d3" style={{ marginTop: 16, marginBottom: 16 }}>
                Every Rosabae order includes our Signature Rose Petal Tea — a Pure Rose
                Internal Reset Infusion. While our Molecular Signal Cream talks to your cells,
                we want you to take a breath.
              </p>
              <p className="reveal d4" style={{ marginBottom: 24 }}>
                <strong>Steep. Sip. Reset.</strong> High cortisol destroys the skin barrier.
                Rosabaé treats the skin with PDRN and the soul with Petals.
              </p>
              <div className="reveal d5" style={{ background: "white", borderRadius: "var(--radius-md)", padding: "20px 24px", borderLeft: "3px solid var(--rose)", marginBottom: 28 }}>
                <p style={{ fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.1rem", color: "var(--charcoal)" }}>
                  &ldquo;We treat both Cortisol and Collagen simultaneously. We treat the skin with PDRN and the soul with Petals.&rdquo;
                </p>
              </div>
              <div className="reveal d6">
                <MagneticButton href="/products" className="btn btn-primary">Discover Calm-Signal 0.0</MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DARK CTA / NEWSLETTER ── */}
      <section className="section dark-cta">
        <div className="container">
          <div style={{ maxWidth: 600 }}>
            <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>Join The Ritual</p>
            <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 14 }}>
              Before Anyone Else,<br /><em style={{ color: "var(--rose-light)" }}>you choose yourself.</em>
            </h2>
            <p className="reveal d3" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480 }}>
              Subscribe for early access, ritual guides, and science-backed skincare
              insights crafted for the Indian urban ecosystem.
            </p>
            <form className="newsletter-form reveal d4" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="newsletter-input" aria-label="Email address" />
              <MagneticButton type="submit" className="btn btn-primary">Subscribe</MagneticButton>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
