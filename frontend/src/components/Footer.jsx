
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>FOLIA</h2>

          <p>
            Bring nature closer.
            Thoughtfully selected plants
            for a more beautiful home.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">Our Story</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <a href="/shipping">Shipping & Returns</a>
          <a href="/faq">FAQs</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

        <div className="footer-social">
          <h3>Follow Along</h3>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer">
            Pinterest
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FOLIA. All rights reserved.</p>
        <p>Made with care for nature.</p>
      </div>

    </footer>
  );
}

export default Footer;
