import "./about.css";

function AboutUs() {
  return (
    <>
      {/* ================= ABOUT HERO ================= */}
      <section id="about" className="section about-section">
        <div className="about-content">
          <div className="about-text">
            <span className="section-tag">ABOUT SOLARSALES</span>

            <h2>
              Building A Cleaner
              <span> Tomorrow</span>
            </h2>

            <p>
              SolarSales provides reliable solar energy solutions for homes and
              businesses.
            </p>

            <p>
              Our goal is to make clean energy simple, affordable and accessible
              while helping customers reduce their electricity costs.
            </p>

            {/* ================= ABOUT VIDEOS ================= */}
            <div className="about-videos">
              <div className="about-video-box">
                <video
                  controls
                  muted
                  loop
                  playsInline
                  poster="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80"
                >
                  <source
                    src="/videos/solar-installation.mp4"
                    type="video/mp4"
                  />
                </video>

                <h4>Solar Panel Installation</h4>
              </div>

              <div className="about-video-box">
                <video
                  controls
                  muted
                  loop
                  playsInline
                  poster="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80"
                >
                  <source src="/videos/solar-cleaning.mp4" type="video/mp4" />
                </video>

                <h4>Solar Panel Cleaning</h4>
              </div>
            </div>

            {/* ================= KNOW MORE ================= */}
            <div className="view-more-container">
              <a href="#about-details" className="view-more-btn">
                Know More About Us
                <span>→</span>
              </a>
            </div>
          </div>

          {/* ================= STATS ================= */}
          <div className="about-box">
            <div className="about-stat">
              <strong>100%</strong>
              <span>Clean Energy</span>
            </div>

            <div className="about-stat">
              <strong>24/7</strong>
              <span>Support</span>
            </div>

            <div className="about-stat">
              <strong>10+</strong>
              <span>Solar Solutions</span>
            </div>

            <div className="about-stat">
              <strong>1000+</strong>
              <span>Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT US DETAILS ================= */}
      <section className="section about-section" id="about-details">
        <div className="section-header">
          <span className="section-tag">ABOUT US</span>

          <h2>Powering a Cleaner & Brighter Future</h2>

          <p>
            We are a customer-focused solar energy company providing reliable,
            affordable and eco-friendly solar solutions for homes, offices,
            shops and commercial spaces. Our goal is to help customers reduce
            electricity expenses and move towards clean renewable energy.
          </p>
        </div>

        {/* ================= COMPANY SERVICES ================= */}
        <div className="about-content">
          <div className="about-text">
            <h3>How We Help Our Customers</h3>

            <p>
              From selecting the right solar system to installation and
              maintenance, our team supports customers at every step. We
              understand your energy requirements and suggest a suitable solar
              solution according to your needs.
            </p>

            <ul className="about-list">
              <li>☀️ Residential Solar Panel Systems</li>
              <li>🏢 Commercial Solar Solutions</li>
              <li>🔧 Professional Solar Installation</li>
              <li>📋 Solar System Consultation</li>
              <li>⚡ System Maintenance & Support</li>
              <li>💰 Electricity Bill Saving Solutions</li>
            </ul>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80"
              alt="Solar panels"
            />
          </div>
        </div>

        {/* ================= GALLERY ================= */}
        <div className="about-gallery">
          <div className="gallery-card">
            <img
              src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
              alt="Solar panels on roof"
            />

            <h3>Solar Installation</h3>

            <p>Professional installation for homes and businesses.</p>
          </div>

          <div className="gallery-card">
            <img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80"
              alt="Solar energy"
            />

            <h3>Clean Energy</h3>

            <p>Generate clean and renewable electricity from sunlight.</p>
          </div>

          <div className="gallery-card">
            <img
              src="https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80"
              alt="Solar panels field"
            />

            <h3>Commercial Solutions</h3>

            <p>Powerful solar solutions for offices and commercial spaces.</p>
          </div>

          <div className="gallery-card">
            <img
              src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80"
              alt="Solar technology"
            />

            <h3>Smart Solar Technology</h3>

            <p>
              Modern solar systems designed for efficient energy generation.
            </p>
          </div>
        </div>

        {/* ================= BENEFITS ================= */}
        <div className="benefits-section">
          <div className="section-header">
            <span className="section-tag">WHY SOLAR ENERGY?</span>

            <h2>Benefits of Solar Energy</h2>

            <p>
              Solar energy provides a clean, sustainable and reliable way to
              generate electricity while helping customers manage their energy
              costs.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <span>💰</span>

              <h3>Reduce Electricity Bills</h3>

              <p>
                Solar power can help reduce your dependence on electricity
                purchased from the grid.
              </p>
            </div>

            <div className="benefit-card">
              <span>🌱</span>

              <h3>Eco-Friendly Energy</h3>

              <p>
                Solar energy is a clean renewable source that helps reduce
                environmental pollution.
              </p>
            </div>

            <div className="benefit-card">
              <span>☀️</span>

              <h3>Renewable Source</h3>

              <p>
                Sunlight is a renewable source of energy that can be used to
                generate electricity.
              </p>
            </div>

            <div className="benefit-card">
              <span>🏠</span>

              <h3>For Homes & Businesses</h3>

              <p>
                Solar systems can be designed for residential, commercial and
                other energy requirements.
              </p>
            </div>

            <div className="benefit-card">
              <span>⚡</span>

              <h3>Energy Independence</h3>

              <p>
                Generate your own electricity and reduce your dependence on
                conventional energy sources.
              </p>
            </div>

            <div className="benefit-card">
              <span>🔧</span>

              <h3>Long-Term Solution</h3>

              <p>
                A properly installed solar system can provide clean electricity
                for many years with suitable maintenance.
              </p>
            </div>
          </div>
        </div>

        {/* ================= CUSTOMER PROCESS ================= */}
        <div className="customer-help">
          <div className="section-header">
            <span className="section-tag">OUR PROCESS</span>

            <h2>How We Help Our Customers</h2>
          </div>

          <div className="process-grid">
            <div className="process-card">
              <span>01</span>

              <h3>Understand Your Need</h3>

              <p>
                We understand your electricity usage, property and energy
                requirements.
              </p>
            </div>

            <div className="process-card">
              <span>02</span>

              <h3>Suggest Solar Solution</h3>

              <p>
                Our team recommends a suitable solar system based on your
                requirements.
              </p>
            </div>

            <div className="process-card">
              <span>03</span>

              <h3>Professional Installation</h3>

              <p>
                Our installation team helps set up the solar system properly and
                safely.
              </p>
            </div>

            <div className="process-card">
              <span>04</span>

              <h3>After-Sales Support</h3>

              <p>
                We provide support and maintenance guidance after installation.
              </p>
            </div>
          </div>
        </div>

        {/* ================= VIDEOS ================= */}
        <div className="video-section">
          <div className="section-header">
            <span className="section-tag">SOLAR IN ACTION</span>

            <h2>See How Solar Energy Works</h2>

            <p>
              Learn more about solar panels, solar installation and how clean
              energy can help customers.
            </p>
          </div>

          <div className="video-grid">
            <div className="video-card">
              <iframe
                src="https://www.youtube.com/embed/6aG5c0W8JxI"
                title="How Solar Energy Works"
                allowFullScreen
              ></iframe>

              <h3>How Solar Energy Works</h3>

              <p>
                Understand how solar panels convert sunlight into usable
                electricity.
              </p>
            </div>

            <div className="video-card">
              <iframe
                src="https://www.youtube.com/embed/xKxrkht7CpY"
                title="Solar Energy and Solar Panels"
                allowFullScreen
              ></iframe>

              <h3>Solar Solutions for Customers</h3>

              <p>
                Learn how solar technology can help homes and businesses move
                towards cleaner energy.
              </p>
            </div>
          </div>
        </div>

        {/* ================= FINAL CTA ================= */}
        <div className="about-cta">
          <h2>Ready to Switch to Solar?</h2>

          <p>
            Let our team help you choose the right solar solution for your
            energy needs.
          </p>

          <a href="#contact" className="view-more-btn">
            Get Solar Consultation →
          </a>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
