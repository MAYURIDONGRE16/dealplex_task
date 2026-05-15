import React from "react";
import "./TravelSection.css";

import travelMan from "../../images/travel man.png";

function TravelSection() {
  return (
    <section className="explore-travel-section">

      <div className="travel-glow-1"></div>
      <div className="travel-glow-2"></div>


      <div className="explore-topbar">

        <h1 className="explore-title">
          Explore The World <br />
          With Smart Travel
        </h1>

        <div className="explore-badge">
           Trusted By 12K+ Travelers
        </div>

      </div>
      <div className="explore-grid">


        <div className="explore-image-side">

          <div className="explore-main-card">

            <img
              src={travelMan}
              alt="Travel"
            />

          </div>

          <div className="mini-info-card rating-box">

            <div className="mini-title">
              4.9 Rating
            </div>

            <div className="mini-desc">
              Based on 8,000+ reviews
            </div>

          </div>


          <div className="mini-info-card offer-box">

            <div className="mini-title">
              Save up to 40%
            </div>

            <div className="mini-desc">
              On international bookings
            </div>

          </div>

        </div>

        <div className="explore-content-side">


          <div className="travel-chip-group">

            <div className="travel-chip">
              Flights
            </div>

            <div className="travel-chip">
              Hotels
            </div>

            <div className="travel-chip">
              Tour Packages
            </div>

          </div>


          <h2 className="content-heading">
            Your Journey <br />
            Begins Here
          </h2>

          <p className="content-text">
            Discover amazing destinations, compare airline fares,
            book luxury stays and plan unforgettable experiences
            with our all-in-one travel platform.
          </p>


          <div className="benefit-list">

            <div className="benefit-item">

              <div className="benefit-icon">
                <i className="fa-solid fa-check"></i>
              </div>

              Instant ticket confirmation

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                <i className="fa-solid fa-check"></i>
              </div>

              Flexible booking & cancellation

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                <i className="fa-solid fa-check"></i>
              </div>

              24/7 customer assistance

            </div>

          </div>

         
          <div className="action-buttons">

            <button className="primary-btn">
              Start Booking
            </button>

            <button className="secondary-btn">
              Explore Packages
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default TravelSection;