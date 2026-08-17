import "./services.css";
function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="section-header">
        <span className="section-tag">OUR SERVICES</span>

        <h2>Complete Solar Energy Services</h2>

        <p>
          We provide complete solar solutions from consultation to installation
          and maintenance.
        </p>
      </div>

      <div className="services-grid">
        <div className="service-card">
          <div className="service-icon">🔧</div>

          <h3>Solar Installation</h3>

          <p>
            Professional installation of solar systems for residential and
            commercial properties.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🏠</div>

          <h3>Residential Solar</h3>

          <p>
            Solar solutions designed to reduce your home's electricity expenses.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🏢</div>

          <h3>Commercial Solar</h3>

          <p>
            Reliable solar systems for offices, shops and commercial buildings.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🛠️</div>

          <h3>Maintenance</h3>

          <p>
            Regular maintenance and support to keep your solar system working
            efficiently.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;
