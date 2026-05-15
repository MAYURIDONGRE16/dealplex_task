import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  return (
    <section className="why-choose">
      <div className="container">

        <div className="heading">
          <span>WHY CHOOSE US</span>
          <h2>Designed for Convenience</h2>
          <p>
            DealPlex connects all your daily service needs in one smart platform.
            Fast booking, trusted experts, and effortless experience.
          </p>
        </div>

        <div className="content">

          <div className="image-grid">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e"
              alt="Groceries"
            />
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
              alt="Food"
            />
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="Travel"
            />
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
              alt="Home Services"
            />
          </div>

          <div className="features">

            <div className="card">
              <div className="icon">
                <i className="fas fa-layer-group"></i>
              </div>
              <h3>All in One Platform</h3>
              <p>Book groceries, repairs, travel, and food services easily.</p>
            </div>

            <div className="card">
              <div className="icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Verified Experts</h3>
              <p>Every provider is quality checked and trusted.</p>
            </div>

            <div className="card">
              <div className="icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Transparent Pricing</h3>
              <p>No hidden charges. Clear and upfront pricing.</p>
            </div>

            <div className="card">
              <div className="icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>Dedicated support team available anytime.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;