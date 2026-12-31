
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <span className="hero-eyebrow">
          BRING NATURE HOME
        </span>

        <h1>
          Bring a little nature home.
        </h1>

        <p>
          Thoughtfully selected plants to bring warmth,
          beauty and life into your space.
        </p>

        <a href="/shop" className="hero-button">
          Shop Indoor Plants
        </a>
      </div>

    </section>
  );
}

export default Hero;
