import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">Rosabae</div>
            <div className="footer-sub">Mol. Phytology</div>
            <p className="footer-desc">
              The Science of Calm. The Spirit of The Rose. India&apos;s first
              Molecular Phytology skincare brand — designed for the Indian urban
              ecosystem.
            </p>
            <p
              style={{
                fontSize: "0.78rem",
                color: "var(--gold)",
                marginTop: 20,
                fontStyle: "italic",
                fontFamily: "var(--font-heading)",
              }}
            >
              &ldquo;Before Anyone Else, you choose yourself.&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-heading">The House</div>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">Heritage</Link></li>
              <li><Link href="/products">Collection</Link></li>
              <li><Link href="/solutions">Science</Link></li>
              <li><Link href="/contact">Private Consult</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <div className="footer-heading">Collection</div>
            <ul className="footer-links">
              <li><Link href="/products">Solar-Resilience 0.68</Link></li>
              <li><Link href="/products">Pore-Reset 4.5</Link></li>
              <li><Link href="/products">Glow-Signal TXA 4.0</Link></li>
              <li><Link href="/products">TXA Capsule Crème</Link></li>
              <li><Link href="/products">HA Mandelic Renew 3X</Link></li>
              <li><Link href="/products">Extremolyte Shield 7.0</Link></li>
              <li><Link href="/products">Calm-Signal 0.0</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-heading">Concierge</div>
            <div className="footer-contact-row">
              <span className="icon">✉</span>
              <span>
                thebaetouch@gmail.com
                <br />
                arora.shruti93@gmail.com
              </span>
            </div>
            <div className="footer-contact-row">
              <span className="icon">☎</span>
              <span>+91 88514 02251 (Primary)</span>
            </div>
            <div className="footer-contact-row">
              <span className="icon">⌖</span>
              <span>
                Property No. 81, Pocket B, Sec-2,
                <br />
                Bawana, Northwest, Delhi, India
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 Rosabae Beauté. All rights reserved.
          </p>
          <p
            className="footer-copy"
            style={{ fontStyle: "italic", fontFamily: "var(--font-heading)", color: "var(--gold-light)" }}
          >
            Dermal Archeology — Bio-science × Sensory Ritual
          </p>
        </div>
      </div>
    </footer>
  );
}
