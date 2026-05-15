import React from "react";
import "./VehicleSection.css";

import verna from "../../images/hyundai verna.png";
import truck from "../../images/truck.png";
import renault from "../../images/renault.png";

const vehicles = [
  {
    id: 1,
    discount: "10% OFF",
    image: verna,
    rating: " 4.8 (120 Trips)",
    name: "Hyundai Verna",
    category: "Executive Sedan",
    newPrice: "₹38.7",
    oldPrice: "₹43",
    priceType: "Per Hr",
    features: ["Automatic", "5 Person", "AC", "Petrol"],
  },

  {
    id: 2,
    discount: "10% OFF",
    image: truck,
    rating: " 4.6 (85 Trips)",
    name: "Freightliner Truck",
    category: "Affordable Transport",
    newPrice: "₹90",
    oldPrice: "₹100",
    priceType: "Per Km",
    features: ["Automatic", "2 Person", "AC", "Diesel"],
  },

  {
    id: 3,
    discount: "20% OFF",
    image: renault,
    rating: " 4.7 (140 Trips)",
    name: "Renault Triber",
    category: "Family SUV",
    newPrice: "₹72",
    oldPrice: "₹90",
    priceType: "Per Hr",
    features: ["Automatic", "7 Person", "AC", "Petrol"],
  },
];

function VehicleSection() {
  return (
    <section className="vehicle-wrapper">
      {/* Header */}

      <div className="vehicle-header">
        <h1 className="vehicle-heading">
          Car Rentals & Vehicles
        </h1>

        <button className="vehicle-view-btn">
          View All →
        </button>
      </div>


      <div className="vehicle-grid">
        {vehicles.map((vehicle) => (
          <div className="vehicle-card" key={vehicle.id}>
            <div className="vehicle-discount">
              {vehicle.discount}
            </div>

            <div className="vehicle-image-box">
              <div className="vehicle-heart">♡</div>

              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="vehicle-image"
              />
            </div>

            <div className="vehicle-content">
              <div className="vehicle-rating">
                {vehicle.rating}
              </div>

              <div className="vehicle-top-row">
                <div>
                  <h2 className="vehicle-name">
                    {vehicle.name}
                  </h2>

                  <p className="vehicle-category">
                    {vehicle.category}
                  </p>
                </div>

                <div className="vehicle-price-box">
                  <div>
                    <span className="vehicle-new-price">
                      {vehicle.newPrice}
                    </span>

                    <span className="vehicle-old-price">
                      {vehicle.oldPrice}
                    </span>
                  </div>

                  <p className="vehicle-price-type">
                    {vehicle.priceType}
                  </p>
                </div>
              </div>

              <div className="vehicle-feature-grid">
                {vehicle.features.map((feature, index) => (
                  <div
                    className="vehicle-feature-item"
                    key={index}
                  >
                    <p>{feature}</p>
                  </div>
                ))}
              </div>

              <button className="vehicle-rent-btn">
                Rent Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default VehicleSection;