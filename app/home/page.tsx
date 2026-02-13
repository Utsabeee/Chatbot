export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <nav className="home-nav">
          <div className="home-logo">YourBrand</div>
          <div className="home-nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <h1>Welcome to YourBrand</h1>
          <p className="home-hero-subtitle">
            Building amazing products that make your life easier
          </p>
          <div className="home-hero-buttons">
            <button className="home-btn-primary">Get Started</button>
            <button className="home-btn-secondary">Learn More</button>
          </div>
        </section>

        <section id="features" className="home-section">
          <h2>Our Features</h2>
          <div className="home-features">
            <div className="home-feature-card">
              <div className="home-feature-icon">⚡</div>
              <h3>Fast & Reliable</h3>
              <p>Lightning-fast performance with 99.9% uptime guarantee</p>
            </div>
            <div className="home-feature-card">
              <div className="home-feature-icon">🔒</div>
              <h3>Secure</h3>
              <p>Enterprise-grade security to protect your data</p>
            </div>
            <div className="home-feature-card">
              <div className="home-feature-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Modern, intuitive interface that&apos;s easy to use</p>
            </div>
          </div>
        </section>

        <section id="about" className="home-section home-section-alt">
          <h2>About Us</h2>
          <p className="home-about-text">
            We&apos;re a team of passionate developers building tools that help businesses
            grow. With years of experience and a commitment to excellence, we deliver
            solutions that make a difference.
          </p>
        </section>

        <section id="contact" className="home-section">
          <h2>Get in Touch</h2>
          <p className="home-contact-text">
            Have questions? We&apos;d love to hear from you. Click the chat button in the
            bottom-left corner to talk with UBOT, our AI assistant, or reach out via email.
          </p>
          <div className="home-contact-info">
            <div>📧 contact@yourbrand.com</div>
            <div>📞 +1 (555) 123-4567</div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2026 YourBrand. All rights reserved.</p>
      </footer>
    </div>
  );
}
