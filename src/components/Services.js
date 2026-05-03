function Services() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="services" className="services-footer">
      <div className="sf-summary-row">
        <div className="sf-brand-panel">
          <h3 className="sf-footer-logo">
            <span className="logo-main">PC</span>
            <span className="logo-accent">Buddy</span>
          </h3>
          <p className="sf-footer-copy">
            Build your perfect gaming setup with confidence.
          </p>
        </div>

        <div className="sf-footer-links">
          <div className="sf-link-group">
            <h4>Quick links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#shop">Shop</a>
              </li>
              <li>
                <a href="#services">About</a>
              </li>
            </ul>
          </div>
          <div className="sf-link-group">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:support@pcbuddy.com">support@pcbuddy.com</a>
              </li>
              <li>
                <a href="tel:+63234567890">+63 (234) 567-890</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      

      <div className="sf-legal-row">
        <p>&copy; {currentYear} PC Buddy. All rights reserved.</p>
        <div className="sf-legal-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#sitemap">Sitemap</a>
        </div>
      </div>
    </section>
  );
}

export default Services;