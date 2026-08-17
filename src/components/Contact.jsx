import "./contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <span className="section-tag">GET IN TOUCH</span>

        <h2>Ready To Switch To Solar?</h2>

        <p>
          Contact us today and take the first step towards cleaner and smarter
          energy.
        </p>

        <div className="contact-buttons">
          <a href="tel:+919876543210" className="contact-btn">
            📞 Call Us
          </a>

          <a href="mailto:info@solarsales.com" className="contact-outline-btn">
            ✉️ Email Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
