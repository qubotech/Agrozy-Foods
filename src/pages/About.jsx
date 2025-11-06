import React from "react";
import "./About.css";
import saffronImage from "../assets/about-banner.jpg";
import qualityImage from "../assets/quality.jpg";
import farmersImage from "../assets/farmers.jpg";
import globalImage from "../assets/global.jpg";

const About = () => {
  return (
    <div className="about-container">
      {/* Main Intro Section */}
      <div className="about-content">
        <div className="about-text">
          <h2>About AGROZY FOODS</h2>
          <p>
            At <strong>Agrozy Foods</strong>, we deliver premium{" "}
            <strong>Kashmiri Mongra Saffron (A++ Grade)</strong>, renowned
            worldwide for its vibrant color, rich aroma, and unmatched purity.
            Sourced directly from trusted farmers in Kashmir, every strand is
            hand-picked, sun-dried, and quality-tested to meet international
            standards, ensuring maximum flavor, potency, and consistency.
          </p>
          <p>
            With a strong focus on authentic origin, ethical sourcing, and
            global quality excellence, Agrozy Foods is the preferred choice for
            chefs, retailers, and exporters seeking superior saffron with
            reliable supply and competitive value.
          </p>
        </div>
        <div className="about-image">
          <img src={saffronImage} alt="Kashmiri Saffron" />
        </div>
      </div>

      {/* Journey / Extra Section */}
      <div className="about-extra">
        <p>
          Our journey began with a simple mission — to bring the finest saffron
          from Kashmir to every home and kitchen around the world. We take pride
          in supporting local farmers, promoting sustainability, and preserving
          the rich legacy of authentic saffron cultivation.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="about-section">
        <div className="section-text">
          <h3>Our Vision & Mission</h3>
          <p>
            Our vision is to redefine the global saffron experience by
            delivering purity that inspires trust and flavor that defines
            excellence. We aim to empower local farmers, promote fair trade, and
            set a benchmark for authenticity in every strand of saffron we
            deliver.
          </p>
          <p>
            Our mission is to make premium Kashmiri Mongra saffron accessible
            worldwide while maintaining eco-friendly farming practices and
            supporting rural livelihoods.
          </p>
        </div>
        <div className="section-image">
          <img src={farmersImage} alt="Supporting Farmers" />
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="about-section reverse">
        <div className="section-text">
          <h3>Why Choose Agrozy Foods?</h3>
          <ul>
            <li>🌸 100% Pure & Lab-Certified Mongra Saffron</li>
            <li>🌿 Handpicked directly from Kashmiri farms</li>
            <li>💎 Vibrant color, aroma, and taste guaranteed</li>
            <li>🚚 Reliable export standards and packaging</li>
            <li>🤝 Empowering local communities and farmers</li>
          </ul>
        </div>
        <div className="section-image">
          <img src={qualityImage} alt="Saffron Quality" />
        </div>
      </div>

      {/* Global Reach */}
      <div className="about-global">
        <h3>Our Global Presence</h3>
        <p>
          Today, Agrozy Foods proudly exports premium saffron to over{" "}
          <strong>25+ countries</strong>, building trust with distributors,
          chefs, and wellness brands across the world. Our uncompromising
          commitment to quality and authenticity makes us one of the world’s
          leading saffron providers.
        </p>
        <img src={globalImage} alt="Global Agrozy" />
      </div>
    </div>
  );
};

export default About;
