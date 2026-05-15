import React from "react";
import "./PharmacySection.css";

import sanitizer from '../../images/hand-sanitizer.png'
import paracetamol from '../../images/paracetamol.png'
import maigrain from '../../images/pain-relief.png'
import syrup from '../../images/syrup.png'
import cold from '../../images/cold.png'
const pharmacyProducts = [
  {
    id: 1,
    discount: "20% OFF",
    name: "Hand Sanitizer",
    quantity: "100ml",
    newPrice: "₹28.80",
    oldPrice: "₹36",
    image:
      sanitizer,
  },

  {
    id: 2,
    discount: "20% OFF",
    name: "Paracetamol",
    quantity: "10 Tablets",
    newPrice: "₹8",
    oldPrice: "₹10",
    image:
      paracetamol,
  },

  {
    id: 3,
    discount: "25% OFF",
    name: "Migraine Relief",
    quantity: "100 Tablets",
    newPrice: "₹250",
    oldPrice: "₹300",
    image:
      maigrain,
  },

  {
    id: 4,
    discount: "30% OFF",
    name: "Cough Syrup",
    quantity: "100ml",
    newPrice: "₹64.97",
    oldPrice: "₹92.81",
    image:
      syrup,
  },

  {
    id: 5,
    discount: "15% OFF",
    name: "Cold Relief Drops",
    quantity: "5ml",
    newPrice: "₹51",
    oldPrice: "₹60",
    image:
      cold,
  },
];

function PharmacySection() {
  return (
    <section className="pharmacy-section">

      <div className="container-fluid px-lg-5">


        <div className="pharmacy-header">

          <div>

            <h2>
              Pharmacy & Wellness
            </h2>

            <p>
              Best healthcare products for your family
            </p>

          </div>

          <button className="pharmacy-view-btn">
            View All →
          </button>

        </div>

        <div className="pharmacy-cards">

          {pharmacyProducts.map((product) => (

            <div className="pharmacy-card" key={product.id}>

              <div className="pharmacy-top">

                <span className="pharmacy-discount">
                  {product.discount}
                </span>

                <span className="pharmacy-heart">
                  ♡
                </span>

              </div>

              <div className="pharmacy-image-box">

                <img
                  src={product.image}
                  alt={product.name}
                />

              </div>

              <div className="pharmacy-info">

                <div className="pharmacy-rating">
                  {product.rating}
                </div>

                <h3>
                  {product.name}
                </h3>

                <p className="pharmacy-qty">
                  {product.quantity}
                </p>

                <div className="pharmacy-price">

                  <span className="pharmacy-new-price">
                    {product.newPrice}
                  </span>

                  <span className="pharmacy-old-price">
                    {product.oldPrice}
                  </span>

                </div>

                <button className="pharmacy-btn">
                  Add To Cart
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default PharmacySection;