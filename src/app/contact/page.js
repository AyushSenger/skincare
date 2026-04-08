"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="page-hero">
        <div className="container">
          <p className="label">Reach Out</p>
          <div className="divider" />
          <h1 className="display" style={{ maxWidth: 600 }}>
            Get In<br />
            <em style={{ color: "var(--rose)" }}>Touch</em>
          </h1>
          <p style={{ maxWidth: 480, marginTop: 20, fontSize: "1.05rem" }}>
            Whether you have questions about your skin type, our formulas, or want to
            collaborate — we&apos;re here for you.
          </p>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div>
              <p className="label">Send A Message</p>
              <div className="divider" />
              <h2 className="title" style={{ marginBottom: 28 }}>
                We&apos;d Love To Hear From You
              </h2>

              {sent ? (
                <div
                  style={{
                    background: "var(--blush-100)",
                    border: "1px solid var(--rose-pale)",
                    borderRadius: "var(--radius-md)",
                    padding: "40px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🌸</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.5rem",
                      marginBottom: 10,
                      color: "var(--charcoal)",
                    }}
                  >
                    Message Received
                  </h3>
                  <p style={{ color: "var(--text-secondary)" }}>
                    Thank you for reaching out. Our team will respond within 24 hours.
                    In the meantime, steep your rose tea and take a breath.
                  </p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={submit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Full Name *</label>
                      <input id="name" name="name" className="form-input" required value={form.name} onChange={handle} placeholder="Your name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email Address *</label>
                      <input id="email" name="email" type="email" className="form-input" required value={form.email} onChange={handle} placeholder="your@email.com" />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number</label>
                      <input id="phone" name="phone" className="form-input" value={form.phone} onChange={handle} placeholder="+91 00000 00000" />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="subject">Subject *</label>
                      <select id="subject" name="subject" className="form-input" required value={form.subject} onChange={handle}>
                        <option value="">Select a subject</option>
                        <option>Product Enquiry</option>
                        <option>Personalised Routine</option>
                        <option>Wholesale / Stockist</option>
                        <option>Press & Media</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message *</label>
                    <textarea id="message" name="message" className="form-textarea" required value={form.message} onChange={handle} placeholder="Tell us about your skin, your concerns, or your question..." />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div>
              <p className="label">Contact Information</p>
              <div className="divider" />
              <h2 className="title" style={{ marginBottom: 28 }}>Find Us</h2>
              <div className="contact-info-card">
                {[
                  {
                    icon: "✉",
                    title: "Email Us",
                    lines: ["thebaetouch@gmail.com", "arora.shruti93@gmail.com"],
                  },
                  {
                    icon: "☎",
                    title: "Call Us",
                    lines: ["+91 88514 02251 (Primary)"],
                  },
                  {
                    icon: "⌖",
                    title: "Visit Us",
                    lines: ["Property No. 81, Pocket B, Sec-2,", "Bawana, Northwest, Delhi, India"],
                  },
                ].map(({ icon, title, lines }) => (
                  <div key={title} className="contact-info-item">
                    <div className="contact-icon">{icon}</div>
                    <div>
                      <p
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "var(--text-muted)",
                          marginBottom: 4,
                        }}
                      >
                        {title}
                      </p>
                      {lines.map((l) => (
                        <p key={l} style={{ fontSize: "0.9rem", color: "var(--charcoal)", margin: 0, lineHeight: 1.6 }}>
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Hours */}
                <div
                  style={{
                    marginTop: 8,
                    paddingTop: 20,
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <p className="form-label" style={{ marginBottom: 10 }}>Response Hours</p>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                    Monday – Saturday: 10:00 AM – 6:00 PM IST<br />
                    We respond to all enquiries within <strong>24 hours</strong>.
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div
                style={{
                  marginTop: 28,
                  background: "var(--blush-100)",
                  borderRadius: "var(--radius-md)",
                  padding: "24px",
                  borderLeft: "3px solid var(--rose)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontStyle: "italic",
                    fontSize: "1.1rem",
                    color: "var(--charcoal)",
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  &ldquo;Before Anyone Else, you choose yourself. We&apos;re here to help you do it with science and soul.&rdquo;
                </p>
                <p style={{ marginTop: 10, fontSize: "0.78rem", color: "var(--rose)", margin: "10px 0 0" }}>
                  — Rosabae Beauté
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ── */}
      <section style={{ background: "var(--blush-50)", padding: "80px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label">Delhi, India</p>
          <div className="divider" style={{ margin: "14px auto 20px" }} />
          <h2 className="title" style={{ marginBottom: 16 }}>Our Home Base</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 32 }}>
            Property No. 81, Pocket B, Sec-2, Bawana, Northwest, Delhi, India
          </p>
          <div
            style={{
              width: "100%",
              maxWidth: 800,
              margin: "0 auto",
              height: 300,
              background: "var(--blush-200)",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: 10 }}>⌖</div>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.2rem",
                  color: "var(--charcoal)",
                }}
              >
                Bawana, Northwest Delhi
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                India
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
