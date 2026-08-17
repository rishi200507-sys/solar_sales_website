import "./hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="hero-tag">☀️ Clean Energy • Smart Future</span>

        <h1>
          Power Your Future
          <br />
          With <span>Solar Energy</span>
        </h1>

        <p>
          Save money, reduce electricity bills and switch to clean, reliable and
          sustainable energy.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="hero-btn">
            Get Started
          </a>

          <a href="#products" className="secondary-btn">
            Explore Products
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
