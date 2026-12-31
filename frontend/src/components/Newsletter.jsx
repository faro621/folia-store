
import { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="newsletter">

      <div className="newsletter-content">
        <span className="newsletter-label">
          STAY CONNECTED
        </span>

        <h2>A little nature in your inbox.</h2>

        <p>
          Subscribe to receive plant care tips,
          new arrivals and thoughtful inspiration.
        </p>

        {submitted ? (
          <p className="newsletter-success">
            Thank you for subscribing!
          </p>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />

            <button type="submit">
              Subscribe
            </button>
          </form>
        )}
      </div>

    </section>
  );
}

export default Newsletter;
