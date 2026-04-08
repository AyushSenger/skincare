import Link from "next/link";

const pillars = [
  ["I. Molecular Signaling",   '"We don\'t just add moisture; we add information."'],
  ["II. Urban Adaptation",     '"Skincare designed for the toxicity of the modern metro."'],
  ["III. Biomimetic Integrity",'"Respecting the skin\'s architecture, not masking it."'],
  ["IV. Ethical Phyto-Logic",  '"The power of the plant, directed by the precision of the lab."'],
];

const problems = [
  "Confusion caused by over-marketing of actives",
  "Anxiety driven by before–after culture and unrealistic claims",
  "Skin damage due to over-exfoliation and trend-driven routines",
  "Emotional disconnect from products that feel clinical or transactional",
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        {/* Decorative */}
        <div style={{ position: "absolute", right: -60, top: "30%", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <p className="label fade-up d1">Our Story</p>
          <div className="divider fade-up d1" style={{ width: 56 }} />
          <h1 className="display fade-up d2" style={{ maxWidth: 700 }}>
            About<br /><em style={{ color: "var(--rose)" }}>Rosabae</em>
          </h1>
          <p className="fade-up d3" style={{ maxWidth: 560, marginTop: 20, fontSize: "1.05rem" }}>
            A high-science, emotion-led skincare house built on the belief that skin
            is not a surface to be corrected — but a living ecosystem to be nurtured.
          </p>
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="about-grid">
            <div>
              <p className="label reveal d1">Who We Are</p>
              <div className="divider line-reveal" />
              <h2 className="headline reveal d2" style={{ marginBottom: 20 }}>Science Meets<br /><em>Soul</em></h2>
              <p className="reveal d3" style={{ marginBottom: 16 }}>
                Rosabae Beauté is a high-science, emotion-led skincare house built on the
                belief that skin is not a surface to be corrected but a <strong>living ecosystem
                to be nurtured.</strong> The brand blends bio-genic wisdom with clinical innovation,
                creating skincare that restores both the skin&apos;s architecture and the
                consumer&apos;s emotional equilibrium.
              </p>
              <p className="reveal d4" style={{ marginBottom: 16 }}>
                We redefine everyday skincare as an act of devotion — a quiet, sensory ritual
                where science meets soul. Rosabae offers an intimate, long-term companionship
                with your skin, replacing the noise of aggressive interventions and trend-driven
                routines with calm, intelligent care.
              </p>
              <p className="reveal d5" style={{ marginBottom: 24, fontWeight: 500, color: "var(--charcoal)" }}>Our name reflects our deeper purpose:</p>
              <ul className="name-list reveal d6">
                <li><strong>The Rose:</strong>&ensp;Symbolising ancient phyto-intelligence and natural nurture.</li>
                <li><strong>The Beauté:</strong>&ensp;Representing advanced biotechnology and clinical precision.</li>
                <li><strong>The Bae:</strong>&ensp;Expressing affection, closeness, and lifelong biological commitment.</li>
              </ul>
            </div>
            <div className="about-img reveal-right">
              <img src="/about_skincare_1775545379480.png" alt="Rosabae skincare" />
              <div className="about-badge">
                <span style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}>EST.</span>
                <span style={{ fontSize: "1.4rem", fontWeight: 600 }}>2026</span>
                <span style={{ fontSize: "0.6rem", letterSpacing: "0.08em" }}>DELHI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND ORIGIN ── */}
      <section className="section" style={{ background: "var(--blush-50)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -80, bottom: -80, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(176,112,128,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="reveal" style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <p className="label">Our Origin</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 24px" }} />
            <h2 className="headline" style={{ marginBottom: 24 }}>
              The Rosabaé Pillars<br /><em style={{ color: "var(--rose)" }}>(The Brand DNA)</em>
            </h2>
            <p style={{ marginBottom: 12 }}>
              Rosabae is founded on a simple realisation: the modern world is loud, but your
              skincare shouldn&apos;t be. We saw a gap between &ldquo;natural&rdquo; products that lacked results
              and &ldquo;clinical&rdquo; brands that lacked soul.
            </p>
          </div>

          {/* Problem cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 780, margin: "28px auto 48px" }}>
            {problems.map((item, i) => (
              <div key={item} className={`reveal d${i + 1}`} style={{ background: "white", padding: "18px 22px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "var(--rose)", flexShrink: 0, marginTop: 2 }}>◦</span>
                <p style={{ fontSize: "0.875rem", margin: 0 }}>{item}</p>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr><th>Pillar</th><th>The Rosabae Take</th></tr>
              </thead>
              <tbody>
                {pillars.map(([p, t]) => (
                  <tr key={p}>
                    <td>{p}</td>
                    <td style={{ fontStyle: "italic", fontFamily: "var(--font-heading)", fontSize: "1rem" }}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="reveal" style={{ textAlign: "center", marginTop: 36, fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.1rem", color: "var(--rose)" }}>
            &ldquo;The Science of Calm. The Spirit of the Rose.&rdquo;<br />
            <span style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>&ldquo;Before Anyone Else, you choose yourself.&rdquo;</span>
          </p>
        </div>
      </section>

      {/* ── VISION & MISSION ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <p className="label">Purpose</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 16px" }} />
            <h2 className="headline">Vision &amp; Mission</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
            <div className="reveal-left">
              <p className="label">Vision</p>
              <div className="divider" />
              <h2 className="title" style={{ marginBottom: 20 }}>Autonomous Skin</h2>
              <p style={{ marginBottom: 16 }}>
                &ldquo;To pioneer the era of Autonomous Skin, where molecular signalling and botanical
                intelligence converge to create a future where skin doesn&apos;t just survive its
                environment — <strong>it masters it.</strong>&rdquo;
              </p>
              <p style={{ marginBottom: 24 }}>
                We want to reach a point where the skin&apos;s own DNA repair mechanisms are so
                well-supported by our products that the skin becomes &ldquo;autonomous&rdquo; — capable of
                self-correction and resilience.
              </p>
              <img src="/product_moisturizer_1775545358765.png" alt="Vision" style={{ width: "100%", borderRadius: "var(--radius-md)", aspectRatio: "16/9", objectFit: "cover" }} />
            </div>
            <div className="reveal-right">
              <p className="label">Mission</p>
              <div className="divider" />
              <h2 className="title" style={{ marginBottom: 20 }}>Daily Act of Devotion</h2>
              <p style={{ marginBottom: 24 }}>
                Our mission is to redefine skincare as a daily act of devotion — a mindful ritual
                that nurtures the skin&apos;s natural intelligence instead of overwhelming it with
                noise, trends, or aggressive interventions.
              </p>
              <img src="/rose_tea_ritual_1775545428796.png" alt="Mission" style={{ width: "100%", borderRadius: "var(--radius-md)", aspectRatio: "16/9", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND VOICE ── */}
      <section className="section" style={{ background: "var(--blush-50)" }}>
        <div className="container">
          <div className="about-grid">
            <div>
              <p className="label reveal d1">Brand Voice</p>
              <div className="divider line-reveal" />
              <h2 className="headline reveal d2" style={{ marginBottom: 20 }}>The Sage-<br /><em style={{ color: "var(--rose)" }}>Architect</em></h2>
              <p className="reveal d3" style={{ marginBottom: 20 }}>
                Rosabae speaks with <strong>Clinical Elegance</strong>. We don&apos;t use Gen-Z slang; we use
                &ldquo;Scientific Truths&rdquo; delivered with high-fashion aesthetics.
              </p>
              {[
                { term: "Sage",      def: "Wise, grounded in nature, calm — the emotional anchor of the brand." },
                { term: "Architect", def: "Precise, technical, structural, authoritative — the scientific rigour behind every formula." },
                { term: "Result",    def: "Clinical Elegance. Scientific Truths delivered with high-fashion aesthetics." },
              ].map(({ term, def }, i) => (
                <div key={term} className={`reveal d${i + 4}`} style={{ display: "flex", gap: 16, padding: "16px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.15rem", color: "var(--rose)", fontWeight: 500, minWidth: 90 }}>{term}</span>
                  <p style={{ fontSize: "0.875rem", margin: 0 }}>{def}</p>
                </div>
              ))}
              <div className="reveal d7" style={{ background: "white", borderRadius: "var(--radius-md)", padding: "22px 24px", borderLeft: "3px solid var(--rose)", marginTop: 28 }}>
                <p style={{ fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "1.05rem", color: "var(--charcoal)", margin: 0 }}>
                  &ldquo;We don&apos;t tell you your skin is broken. We show you how intelligent it already is — and how to amplify that intelligence.&rdquo;
                </p>
              </div>
            </div>
            <div className="reveal-right" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <img src="/skincare_ritual_1775545447599.png" alt="Brand voice" style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 420 }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARKET CONTEXT ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="label">Market Context — 2026</p>
            <div className="divider line-reveal" style={{ margin: "14px auto 20px" }} />
            <h2 className="headline">Why Now?</h2>
            <p style={{ maxWidth: 640, margin: "16px auto 0" }}>
              In the 2026 Indian market, luxury is no longer about gold foil — it is about
              transparency and intelligence.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {[
              { icon: "🏙️", title: "The Urban Paradox", desc: "45°C heat, PM2.5 pollution, and digital noise keep Indian urban skin in a constant state of 'fight or flight.'" },
              { icon: "😩", title: "Skincare Fatigue",   desc: "10-step routines, conflicting chemical claims, and 'more is more' philosophy has broken skin barriers nationwide." },
              { icon: "🔬", title: "The Rosabae Answer", desc: "Molecular Phytology — high-intelligence, silicone-free signalling that does the heavy lifting in just 2–3 steps." },
            ].map((c, i) => (
              <div key={c.title} className={`solution-card reveal d${i + 1}`}>
                <div className="sol-icon">{c.icon}</div>
                <div className="sol-title">{c.title}</div>
                <p style={{ fontSize: "0.875rem" }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section dark-cta">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label reveal d1" style={{ color: "var(--rose-light)" }}>Begin Your Ritual</p>
          <h2 className="headline reveal d2" style={{ color: "white", marginTop: 12, marginBottom: 20 }}>
            Ready to Meet Your Skin&apos;s<br /><em style={{ color: "var(--rose-light)" }}>Best Companion?</em>
          </h2>
          <div className="reveal d3" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products" className="btn btn-primary">Explore Products</Link>
            <Link href="/contact" className="btn btn-light">Get In Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
