import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* 🟣 HERO SECTION */}
      <section className="home-hero">
  <img src="/images/home-banner.jpg" alt="Agrozy Banner" className="home-banner" />

  {/* This overlay covers the entire banner */}
  <div className="home-hero-overlay"></div>

  <div className="home-content">
    <h1>World’s 1st Premium Kashmiri Mongra Saffron</h1>
    <p>
      Experience the purest A++ Grade saffron — handpicked from Kashmir’s
      finest fields and trusted by chefs and connoisseurs worldwide.
    </p>
    <a href="/contact" className="cta-btn">Get in Touch</a>
  </div>
</section>


      {/* 🟡 ABOUT BRAND */}
      <section className="about-brand">
        <div className="about-text">
          <h2>What Makes Agrozy Foods Unique?</h2>
          <p>
            At Agrozy Foods, we are redefining saffron excellence. Every strand
            we deliver is sourced from Kashmir’s pristine valleys, handpicked
            with care, and tested to ensure unmatched aroma, purity, and color.
          </p>
          <p>
            Our saffron isn’t just a spice — it’s a heritage of purity, trust,
            and global excellence. We are proud to be pioneers bringing Kashmir’s
            true Mongra Saffron to the world, setting the gold standard for
            quality and authenticity.
          </p>
        </div>
        <img
          src="/images/kashmir-fields.jpg"
          alt="Kashmir Fields"
          className="about-image"
        />
      </section>

      {/* 🏆 WHY WE’RE NO.1 */}
      <section className="why-section">
        <h2>Why We’re the World’s No.1 Saffron Brand</h2>
        <div className="why-grid">
          <div className="why-card">
            <img src="/images/quality.jpg" alt="Quality" />
            <h3>Unmatched Quality</h3>
            <p>
              Our saffron meets global ISO standards, ensuring rich aroma and
              deep red threads with powerful flavor.
            </p>
          </div>
          <div className="why-card">
            <img src="/images/farmers.jpg" alt="Farmers" />
            <h3>Ethically Sourced</h3>
            <p>
              Partnered directly with Kashmiri farmers, we ensure fair trade and
              sustainable farming practices.
            </p>
          </div>
          <div className="why-card">
            <img src="/images/export.jpg" alt="Export" />
            <h3>Global Reach</h3>
            <p>
              Exported to over 20+ countries, trusted by Michelin-star chefs and
              global spice brands.
            </p>
          </div>
        </div>
      </section>

      {/* 🌸 BENEFITS SECTION */}
<section className="benefits-section">
  <h2>Health Benefits of Pure Mongra Saffron</h2>
  <div className="benefits-container">
    <div className="benefit-box">
      <img
        src="/images/benefit1.jpg"
        alt="Immunity Boost"
        className="benefit-image"
      />
      <h3>Boosts Immunity</h3>
      <p>
        Enriched with natural antioxidants that strengthen the immune
        system and fight fatigue.
      </p>
    </div>
    <div className="benefit-box">
      <img
        src="/images/benefit2.jpg"
        alt="Mood Enhancer"
        className="benefit-image"
      />
      <h3>Improves Mood</h3>
      <p>
        Known as the “sunshine spice,” saffron naturally lifts your mood
        and reduces stress.
      </p>
    </div>
    <div className="benefit-box">
      <img
        src="/images/benefit3.jpg"
        alt="Skin Glow"
        className="benefit-image"
      />
      <h3>Enhances Skin Glow</h3>
      <p>
        Promotes clear, glowing skin — trusted in beauty and wellness
        worldwide.
      </p>
    </div>
  </div>
</section>

      {/* 💎 NEW CTA SECTION */}
<section className="cta-section-new">
  <div className="cta-content">
    <h2>Be Part of the Saffron Revolution</h2>
    <p>
      From Kashmir to kitchens worldwide — Agrozy Foods brings you
      unmatched purity, passion, and purpose in every saffron strand.
    </p>
    <a href="/contact" className="cta-btn-outline">
      Connect With Us
    </a>
  </div>
  <div className="cta-image">
    <img src="/images/saffron-bowl.jpg" alt="Agrozy Saffron Bowl" />
  </div>
</section>
    </div>
  );
}

export default Home;
