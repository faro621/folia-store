import "./OurStory.css";

function OurStory() {
  return (
    <section className="our-story">

      <div className="story-image">
        <img
          src="/images/our-story.jpg"
          alt="Beautiful indoor plants in a natural living space"
        />
      </div>

      <div className="story-content">

        <span className="story-label">OUR PHILOSOPHY</span>

        <h2>A little more about FOLIA</h2>

        <p>
          We believe every space deserves a touch of nature.
          At FOLIA, we bring together thoughtfully selected
          plants and timeless essentials to make your home
          feel more alive.
        </p>

        <a href="/about" className="story-button">
          Discover Our Story
        </a>

      </div>

    </section>
  );
}

export default OurStory;