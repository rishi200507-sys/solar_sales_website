import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company */}
        <div className="footer-column company-column">
          <div className="footer-logo">
            ☀️ Solar<span>Sales</span>
          </div>

          <p>
            Power your future with clean and reliable solar energy. Save money
            and make a greener choice for tomorrow.
          </p>

          <div className="social-links">
            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="LinkedIn">
              in
            </a>

            <a href="#" aria-label="Twitter">
              𝕏
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>

          <a href="#services">Solar Installation</a>
          <a href="#services">Solar Panel Maintenance</a>
          <a href="#services">Residential Solar</a>
          <a href="#services">Commercial Solar</a>
          <a href="#services">Solar Consultation</a>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <p>📍 Patna, Bihar, India</p>
          <p>📞 +91 00000 00000</p>
          <p>✉️ info@solarsales.com</p>

          <a href="#contact" className="footer-btn">
            Get a Quote
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2026 SolarSales. All Rights Reserved.</p>

        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
