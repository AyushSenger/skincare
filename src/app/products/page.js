import Link from "next/link";

const products = [
  { name: "Solar-Resilience 0.68",              secondary: "Green-Correcting Broad Spectrum Shield · SPF 60+ | PA ++++",     desc: "Multi-functional sun protection combining 4–5 clinical steps into one breathable, silicone-free veil. Green-tinted formula corrects redness while defending against UVA/UVB, blue light, and PM2.5 pollution.", price: "₹950",           badge: "Bestseller",     img: "/product_sunscreen_1775545303664.png",  actives: ["Broad-Spectrum UV Filters","Chlorophyll","Niacinamide","Ectoin"],              claim: "SPF 60+ | PA ++++ | Silicone-Free | Breathable Veil" },
  { name: "Oxygenating Pore-Reset 4.5",         secondary: "Tri-Acid Micro-Bubble Face Cleanser",                            desc: "A triple-acid micro-bubble cleanser that dissolves impurities, resets pore size, and restores the skin's natural pH to 4.5 — oxygenating the surface while maintaining barrier integrity.", price: "₹799",           badge: "Daily Essential", img: "/product_cleanser_1775545320810.png",  actives: ["Lactic Acid","Mandelic Acid","Salicylic Acid","Micro-Bubble Complex"],         claim: "pH 4.5 | Tri-Acid | Barrier Safe | Daily Use" },
  { name: "Glow-Signal TXA Serum 4.0",          secondary: "Chlorophyll, NAG & TXA Brightening Base",                       desc: "DNA-level brightening serum using Tranexamic Acid and N-Acetyl Glucosamine to signal pigment correction at the source, while Chlorophyll defends against oxidative urban stress.", price: "₹1,150",         badge: "New Launch",     img: "/product_serum_1775545341722.png",     actives: ["Tranexamic Acid (TXA)","N-Acetyl Glucosamine","Chlorophyll","Vitamin C"],      claim: "Brightening | Anti-Pigmentation | Urban Defence" },
  { name: "Glow-TXA Capsule Crème 4.0",         secondary: "Big Four Active-Burst Repair Matrix",                           desc: "A luxurious crème housing four powerhouse actives in encapsulated micro-capsules that burst on application, delivering precision repair in a controlled, irritation-free release.", price: "₹1,200",         badge: "Advanced",       img: "/product_moisturizer_1775545358765.png",actives: ["TXA Capsules","Ceramides","Panthenol","Squalane"],                              claim: "4-in-1 Active Burst | Repair Matrix | Silicone-Free" },
  { name: "HA Mandelic Follicular Renew 3X",     secondary: "Sebum-Liquefying Toner",                                        desc: "A triple-action follicular toner that liquefies excess sebum, unclogs pores, and resurfaces skin texture — infused with triple-weight Hyaluronic Acid so hydration is never compromised.", price: "₹850",           badge: "Oily Skin Hero", img: "/product_toner_1775545408994.png",     actives: ["Hyaluronic Acid (3×)","Mandelic Acid","Niacinamide","Zinc PCA"],                claim: "Sebum Control | Pore Refining | Deep Hydration" },
  { name: "Extremolyte Shield Concentrate 7.0",  secondary: "Rose PDRN Face Moisturiser",                                   desc: "The cornerstone of Rosabae's molecular phytology. Rose PDRN (DNA-signalling molecules) combined with Ectoin Extremolyte to simultaneously treat Cortisol damage and stimulate Collagen repair.", price: "₹1,350",         badge: "Hero Formula",   img: "/skincare_ritual_1775545447599.png",   actives: ["Rose PDRN","Ectoin (Extremolyte)","Bakuchiol","Peptide Complex"],               claim: "DNA Signalling | Cortisol + Collagen | Rose Intelligence" },
  { name: "Calm-Signal 0.0",                     secondary: "Pure Rose Internal Reset Infusion",                             desc: "Our signature complimentary ritual. A Pure Rose Petal Tea — a therapeutic internal reset for the nervous system. Included with every Rosabae order because true skin health begins from within.", price: "Complimentary",  badge: "Signature Gift", img: "/rose_tea_ritual_1775545428796.png",   actives: ["Dried Rose Petals","Adaptogenic Herbs","Rose Hip","Calming Botanicals"],       claim: "Internal Reset | Cortisol Reduction | Sensory Ritual" },
];

export default function ProductsPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 40, top: "20%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <p className="label fade-up d1">The Collection</p>
          <div className="divider fade-up d1" />
          <h1 className="display fade-up d2" style={{ maxWidth: 640 }}>
            Our<br /><em style={{ color: "var(--rose)" }}>Offerings</em>
          </h1>
          <p className="fade-up d3" style={{ maxWidth: 540, marginTop: 20, fontSize: "1.05rem" }}>
            Seven bioactive formulas. Two to three steps. Infinite results. Each product
            is a precision tool designed for the Indian urban skin ecosystem.
          </p>
        </div>
      </section>

      {/* ── USP STRIP ── */}
      <div style={{ background: "var(--rose)", padding: "16px 0", display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
        {["Silicone-Free","Dermatologist Formulated","Bioavailable Actives","Climate-Designed for India"].map((u) => (
          <span key={u} style={{ color: "white", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase" }}>✦ {u}</span>
        ))}
      </div>

      {/* ── PRODUCTS GRID ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="products-grid">
            {products.map((p, i) => (
              <div key={p.name} className={`product-card reveal d${(i % 3) + 1}`}>
                <div className="product-img">
                  <img src={p.img} alt={p.name} />
                  <span className="product-badge">{p.badge}</span>
                </div>
                <div className="product-body">
                  <div className="product-name">{p.name}</div>
                  <div className="product-secondary">{p.secondary}</div>
                  <p className="product-desc">{p.desc}</p>

                  {/* Key ingredients */}
                  <div style={{ marginBottom: 14 }}>
                    <p style={{ fontSize: "0.68rem", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 }}>Key Actives</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {p.actives.map((ing) => (
                        <span key={ing} style={{ fontSize: "0.72rem", background: "var(--blush-100)", color: "var(--rose)", padding: "3px 10px", borderRadius: "var(--radius-full)", border: "1px solid var(--rose-pale)" }}>{ing}</span>
                      ))}
                    </div>
                  </div>

                  {/* Claim */}
                  <div style={{ background: "var(--blush-50)", borderRadius: "var(--radius-sm)", padding: "7px 12px", fontSize: "0.73rem", color: "var(--text-secondary)", marginBottom: 14 }}>{p.claim}</div>

                  <div className="product-footer">
                    <span className="product-price">{p.price}</span>
                    <Link href="/contact" className="btn btn-primary" style={{ padding: "9px 20px", fontSize: "0.72rem" }}>Enquire</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO USE ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 52 }}>
            <p className="label">Build Your Ritual</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">The 3-Step Rosabae Routine</h2>
            <p style={{ maxWidth: 540, margin: "16px auto 0" }}>Replace your 10-step confusion with a mindful 2–3 step ritual that actually repairs.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
            {[
              { step: "01", title: "Cleanse & Reset",   desc: "Oxygenating Pore-Reset 4.5 + HA Mandelic Toner 3X — dissolve, reset, hydrate.", img: "/product_cleanser_1775545320810.png" },
              { step: "02", title: "Signal & Treat",    desc: "Glow-Signal TXA Serum 4.0 — signal cells, correct pigmentation, defend from city stress.", img: "/product_serum_1775545341722.png" },
              { step: "03", title: "Shield & Nourish",  desc: "Extremolyte Shield 7.0 + Solar-Resilience 0.68 — protect, repair, and radiate.", img: "/product_sunscreen_1775545303664.png" },
            ].map((s, i) => (
              <div key={s.step} className={`reveal d${i + 1}`} style={{ background: "white", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-sm)", border: "1px solid var(--border)" }}>
                <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                  <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
                </div>
                <div style={{ padding: "24px" }}>
                  <p style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", color: "var(--rose-pale)", lineHeight: 1, marginBottom: 8 }}>{s.step}</p>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: "0.85rem" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING TABLE ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">Pricing Overview</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Premium Yet Accessible</h2>
            <p style={{ maxWidth: 540, margin: "16px auto 0" }}>Positioned between mass and luxury — high-end science at thoughtful pricing.</p>
          </div>
          <div className="reveal" style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr><th>Primary Name</th><th>Secondary Name</th><th>Price</th></tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.name + "-tbl"}>
                    <td>{p.name}</td>
                    <td style={{ fontStyle: "italic", opacity: 0.85 }}>{p.secondary}</td>
                    <td style={{ color: "var(--rose)", fontFamily: "var(--font-heading)", fontSize: "1rem" }}>{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section dark-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>Begin The Ritual</p>
          <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 20 }}>
            Questions About Your<br /><em style={{ color: "var(--rose-light)" }}>Skin Type?</em>
          </h2>
          <p className="reveal d3" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 28px" }}>
            Our experts will help you build a bespoke 2–3 step ritual designed specifically for your skin and your city.
          </p>
          <div className="reveal d4">
            <Link href="/contact" className="btn btn-primary">Get A Personalised Routine</Link>
          </div>
        </div>
      </section>
    </>
  );
}
