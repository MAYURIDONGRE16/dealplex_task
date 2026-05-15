import React from "react";
import "./VendorSection.css";

function VendorSection() {
  return (
    <section className="vendor">

      <div className="vendor-wrap">

       
        <div className="vendor-left">

          <span className="badge">Start Selling Online</span>

          <h1 className="title">Become a Trusted Vendor</h1>

          <p className="desc">
            Reach thousands of customers, grow your online business,
            manage products easily and increase your sales with our smart seller platform.
          </p>

          
          <div className="features">

            <div className="item">
              <div className="icon"><i className="fa-solid fa-check"></i></div>
              Zero setup fees & transparent pricing
            </div>

            <div className="item">
              <div className="icon"><i className="fa-solid fa-check"></i></div>
              Access to thousands of active customers
            </div>

            <div className="item">
              <div className="icon"><i className="fa-solid fa-check"></i></div>
              Dedicated seller support team
            </div>

            <div className="item">
              <div className="icon"><i className="fa-solid fa-check"></i></div>
              Advanced analytics & sales reports
            </div>

          </div>

        
          <div className="btns">
            <button className="primary-btn">Register as Vendor →</button>
            <button className="secondary-btn">Login as Vendor</button>
          </div>

        </div>

        
        <div className="vendor-right">

          <div className="img-box">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/shop-owner-standing-in-front-of-store-illustration-download-in-svg-png-gif-file-formats--local-business-retail-pack-e-commerce-shopping-illustrations-2912020.png"
              alt="vendor"
            />
          </div>

          <div className="card left-card">
            <h3>12K+</h3>
            <p>Active Sellers</p>
          </div>

          <div className="card right-card">
            <h3>85%</h3>
            <p>Business Growth</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default VendorSection;