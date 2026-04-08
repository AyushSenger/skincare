import Link from "next/link";

const solutions = [
  { icon: "🧬", title: "Cognitive Formulation (Ingredient-Intelligent Science)",            desc: "Rosabae uses bioavailable, ingredient-intelligent actives that the skin recognises at a cellular level, ensuring deep communication rather than surface-level coating. This solves confusion and damage caused by harsh actives and trend-driven routines." },
  { icon: "🌿", title: "Ancestral Logic × Future Lab (Designed for Indian Climate)",        desc: "Products engineered specifically for Mumbai's humidity, Delhi's dust, and the emotional pace of modern India, blending ancestral skincare logic with advanced biotechnology — bridging the gap between ineffective naturals and soulless clinical brands." },
  { icon: "✦",  title: "Skintelligence Clarity (No 10-Step Overwhelm)",                    desc: "Rosabae removes the noise and confusion of the skincare market by offering intentional, easy-to-follow routines. The products understand the skin's biological clock better than the user does, eliminating anxiety and overmarketing overwhelm." },
  { icon: "🌸", title: "Emotional Rituals & Sensory Equilibrium",                          desc: "Rosabae reintroduces emotion, ritual, and calm into skincare. Every experience — from the rose-petal ritual to high-science formulations — restores both the skin's structure and the consumer's emotional ecosystem." },
];

const uspCols = [
  { title: "Molecular Phytology", sub: "(The Scientific Edge)", points: ["We don't just 'apply' ingredients; we 'signal' cells.", "Using Rose PDRN (DNA-signalling molecules) and Ectoin (Extremolytes), Rosabaé bridges raw botanical power with high-tech lab precision.", "Unlike mass-market brands that 'plug gaps' with silicones, we use biomimetic messengers that teach the skin to repair itself."] },
  { title: "Radical Simplification", sub: "(The Practical Edge)", points: ["Ending 'Skincare Fatigue' with High-Intelligence Multi-Tasking.", "In a world of confusing 10-step routines, Rosabaé offers Dermal Minimalism.", "Our products combine 4–5 clinical steps into one breathable, silicone-free veil.", "We provide the results of a complex routine with the ease of a 2-step ritual."] },
  { title: "Internal-External Reset", sub: "(The Emotional Edge)", points: ["Beauty is a byproduct of a calm Nervous System.", "The Rose Petal Tea is a key selling point — high cortisol destroys the skin barrier.", "Rosabaé is the only brand that treats both Cortisol and Collagen simultaneously.", "We treat the skin with PDRN and the soul with Petals."] },
];

const strengths = [
  ["Science-Based Formulation",    "Bio-intelligent formulations designed to work with Indian skin's natural biology",               "Better long-term skin health and visible results"],
  ["Climate-Specific Design",      "Products formulated for Indian humidity, dust, pollution and urban lifestyle conditions",         "Suitable for daily use in Indian environments"],
  ["Minimal Skincare Routine",     "Simple 2-step routines instead of complicated multi-step regimens",                              "Saves time and reduces confusion"],
  ["Skin Barrier Focus",           "Molecular signalling and botanical intelligence converge to pioneer Autonomous Skin",             "Skin that masters its environment"],
  ["Premium Yet Accessible",       "Positioned between mass and luxury pricing. High-end science at affordable pricing.",            "Accessibility to clean science"],
  ["Emotional Skincare Concept",   "Combines science with sensory rituals",                                                          "Enhances user experience and brand loyalty"],
  ["High-Performance Ingredients", "Uses targeted actives like TXA, PDRN and evolved replacements of silicones",                    "Effective treatment-based skincare"],
  ["Direct-to-Consumer Model",     "Online-first brand strategy",                                                                    "Better pricing and customer connection"],
];

const competitive = [
  ["Rosabae Beauté",    "Dermal Archeology — Bio-science × Sensory Ritual",             "Bioavailable actives, climate-designed formulations, emotional & sensory equilibrium",  "New brand; building awareness in premium niche",         "Serums ₹1,050–₹1,250; cleansers ₹799–₹950; creams ₹1,150–₹1,350", true],
  ["Forest Essentials", "Traditional Luxury — ancient wisdom, sensory heritage",         "Luxurious packaging, strong heritage",                                                   "Lacks high-tech biotech actives (TXA, PDRN)",            "Serums ₹2,500–₹4,500; cleansers ₹1,200–₹1,800",          false],
  ["Kama Ayurveda",     "Traditional Luxury — Ayurveda-based rituals",                   "Strong heritage and sensory appeal",                                                     "Limited scientific/biotech focus",                       "Premium tier",                                             false],
  ["Minimalist",        "Clinical Mass — functional actives, ingredient transparency",    "Strong education, fast molecule launches",                                               "Zero luxury or ritual experience",                       "Serums ₹599–₹699; cleansers ₹299–₹499",                  false],
  ["The Derma Co",      "Clinical Mass — accessible dermat-science",                     "Mass appeal, dermatologist positioning",                                                 "Basic packaging; lacks sensory/emotional value",          "Similar to Minimalist",                                    false],
  ["Re'equil",          "Clinical Mass — affordable, functional science",                 "Strong trust and accessibility",                                                        "No ritual, no luxury experience",                        "Mass tier",                                                false],
];

const targetMarket = [
  { term: "Demographics",    desc: "Primarily urban professionals and wellness enthusiasts, aged 25–50, living in high-density or humid metropolitan areas (e.g., Mumbai, Delhi, Bangalore)." },
  { term: "Psychographics",  desc: "Wary of 'quick fix' marketing and aggressive chemical peels. They seek long-term skin companionship and value the 'ritual' of self-care as a form of emotional regulation." },
  { term: "Values",          desc: "They prioritise Dermal Homeostasis and are willing to invest in premium products that offer Bio-Architectural Restoration over mass-market trends." },
  { term: "Education Level", desc: "Highly informed. Consumers who understand ingredients, prefer science-backed formulations, and are willing to invest in high-performance products that support long-term skin health." },
];

export default function SolutionsPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -40, bottom: -40, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <p className="label fade-up d1">The Science</p>
          <div className="divider fade-up d1" />
          <h1 className="display fade-up d2" style={{ maxWidth: 680 }}>Our<br /><em style={{ color: "var(--rose)" }}>Solutions</em></h1>
          <p className="fade-up d3" style={{ maxWidth: 560, marginTop: 20, fontSize: "1.05rem" }}>
            The modern world is a stress test — heat, pollution, digital fatigue. These are the new variables of aging.
            Rosabaé is the Silence.
          </p>
        </div>
      </section>

      {/* ── MARKET PROBLEM ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="about-grid">
            <div>
              <p className="label reveal d1">The Market Problem — 2026</p>
              <div className="divider line-reveal" />
              <h2 className="headline reveal d2" style={{ marginBottom: 20 }}>
                Your Skin (And<br /><em style={{ color: "var(--rose)" }}>Your Mind)</em> is Exhausted.
              </h2>
              <p className="reveal d3" style={{ marginBottom: 14 }}>
                In the 2026 Indian market, luxury is no longer about gold foil — it is about
                <strong> transparency and intelligence.</strong>
              </p>
              <p className="reveal d4" style={{ marginBottom: 14 }}>
                For years, the skincare industry has been shouting. 10-step routines. Conflicting chemical
                claims. A &ldquo;more is more&rdquo; philosophy that has left skin barriers broken and
                morning routines feeling like a chore.
              </p>
              <p className="reveal d5" style={{ marginBottom: 14 }}>
                <strong>The Urban Paradox:</strong> Between the 45°C heat, PM2.5 pollution, and digital noise,
                Indian urban skin is in a constant state of &ldquo;fight or flight.&rdquo; Most brands add to
                that noise.
              </p>
              <div className="reveal d6" style={{ background: "var(--blush-100)", borderRadius: "var(--radius-md)", padding: "18px 22px", borderLeft: "3px solid var(--rose)" }}>
                <p style={{ fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.05rem", color: "var(--charcoal)", margin: 0 }}>
                  &ldquo;Rosabaé is the Silence. Molecular Phytology in just 2–3 steps. No confusion. No piling. No fatigue.&rdquo;
                </p>
              </div>
            </div>
            <div className="reveal-right" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <img src="/product_cleanser_1775545320810.png" alt="Market problems" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR SOLUTIONS ── */}
      <section className="section" style={{ background: "var(--blush-50)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -60, top: "50%", transform: "translateY(-50%)", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 52 }}>
            <p className="label">Our Approach</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">How We Solve It</h2>
            <p style={{ maxWidth: 580, margin: "16px auto 0" }}>
              This is why every Rosabaé order includes our Signature Rose Petal Tea — while our Molecular
              Signal Cream talks to your cells, we want you to <em style={{ color: "var(--rose)" }}>Steep. Sip. Reset.</em>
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
        </div>
      </section>

      {/* ── USP ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">What Makes Us Different</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Unique Selling Proposition</h2>
            <p style={{ maxWidth: 700, margin: "16px auto 8px", fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.1rem", color: "var(--charcoal)" }}>
              &ldquo;We&apos;ve done the hard science, so you don&apos;t have to. Drink your rose tea, apply your &lsquo;Signal,&rsquo; and let us handle the city.&rdquo;
            </p>
            <p style={{ maxWidth: 720, margin: "10px auto 0", fontSize: "0.9rem" }}>
              Rosabaé is the first Molecular Phytology brand designed for the Indian urban ecosystem.
              We replace overwhelming 10-step routines with intelligent signalling molecules that repair DNA-level damage.
            </p>
          </div>
          <div className="usp-grid reveal">
            {uspCols.map((col) => (
              <div key={col.title} className="usp-head">
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 500, color: "var(--charcoal)", marginBottom: 4 }}>{col.title}</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: 0 }}>{col.sub}</p>
              </div>
            ))}
            {uspCols.map((col) => (
              <ul key={col.title + "-body"} className="usp-body">
                {col.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT STRENGTHS ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">Why Rosabae Wins</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Product Strengths</h2>
          </div>
          <div className="reveal" style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead><tr><th>Strength Area</th><th>Description</th><th>Benefit to Customers</th></tr></thead>
              <tbody>
                {strengths.map(([area, desc, benefit]) => (
                  <tr key={area}><td>{area}</td><td>{desc}</td><td style={{ color: "var(--rose)", fontWeight: 500 }}>{benefit}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── COMPETITIVE ANALYSIS ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">Market Position</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Competitive Analysis</h2>
          </div>
          <div className="reveal" style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead><tr><th>Brand</th><th>Category & Philosophy</th><th>Strengths</th><th>Gaps</th><th>Indicative Price (India)</th></tr></thead>
              <tbody>
                {competitive.map(([brand, cat, str, gaps, price, isUs]) => (
                  <tr key={brand}>
                    <td style={{ fontWeight: isUs ? 700 : 500, color: isUs ? "var(--rose)" : "var(--charcoal)" }}>{brand}{isUs ? " ✦" : ""}</td>
                    <td>{cat}</td><td>{str}</td><td>{gaps}</td>
                    <td style={{ fontFamily: "var(--font-heading)", fontSize: "0.9rem" }}>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── TARGET MARKET ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">Who We Serve</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Target Market</h2>
            <p style={{ maxWidth: 540, margin: "14px auto 0", fontSize: "0.95rem" }}>
              Urban professionals & wellness enthusiasts, aged 25–50, across Mumbai, Delhi, Bangalore — wary of quick-fix marketing, seeking long-term skin companionship.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24 }}>
            {targetMarket.map(({ term, desc }, i) => (
              <div key={term} className={`reveal d${i + 1}`} style={{ background: "white", padding: "28px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.15rem", color: "var(--rose)", marginBottom: 10 }}>· {term}:</p>
                <p style={{ fontSize: "0.875rem" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section dark-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>Start Your Journey</p>
          <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 20 }}>
            Ready to Experience<br /><em style={{ color: "var(--rose-light)" }}>Molecular Phytology?</em>
          </h2>
          <div className="reveal d3" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products" className="btn btn-primary">Shop Now</Link>
            <Link href="/contact" className="btn btn-light">Talk To Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
