export default function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <nav className="home-nav">
          <div className="home-logo">Utsab.co</div>
          <div className="home-nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <h1>Welcome to Utsab.co</h1>
          <p className="home-hero-subtitle">
            Professional AI chatbot solutions that transform customer support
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
          <h2>About Utsab.co</h2>
          <p className="home-about-text">
            Utsab.co specializes in creating intelligent AI chatbot solutions that help businesses
            provide exceptional customer support. With cutting-edge AI technology and a commitment
            to excellence, we deliver chatbot solutions that make a real difference.
          </p>
        </section>

        <section id="contact" className="home-section">
          <h2>Get in Touch</h2>
          <p className="home-contact-text">
            Have questions? We&apos;d love to hear from you. Click the chat button in the
            bottom-right corner to talk with our AI assistant, or reach out directly via email.
          </p>
          <div className="home-contact-info">
            <div>📧 utsab@gmail.com</div>
            <div>💼 Utsab.co</div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2026 Utsab.co. All rights reserved.</p>
      </footer>
    </div>
  );
}
