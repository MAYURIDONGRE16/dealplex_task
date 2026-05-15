// src/components/Footer/Footer.jsx

import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <section className="footer-wrapper">

      <footer className="footer-container">

        <div className="footer-top">


          <div className="brand-section">

            <div className="logo">

              <div className="logo-box">
                <i className="fa-solid fa-cart-shopping"></i>
              </div>

              <h2>DealPlex</h2>

            </div>

            <p>
              Your smart destination for groceries, food delivery,
              pharmacy essentials, rentals, and much more —
              all in one modern platform.
            </p>

    

            <div className="social-icons">

              <a href="/">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>

              <a href="/">
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a href="/">
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a href="/">
                <i className="fa-brands fa-youtube"></i>
              </a>

            </div>

        

            <div className="app-buttons">

              <a href="/" className="app-btn">

                <i className="fa-brands fa-google-play"></i>

                <div>
                  <small>GET IT ON</small>
                  <span>Google Play</span>
                </div>

              </a>

              <a href="/" className="app-btn">

                <i className="fa-brands fa-apple"></i>

                <div>
                  <small>Download on the</small>
                  <span>App Store</span>
                </div>

              </a>

            </div>

          </div>

         

          <div className="footer-links">

            <div className="link-box">

              <h3>Company</h3>

              <a href="/">About Us</a>
              <a href="/">Careers</a>
              <a href="/">Blog</a>
              <a href="/">Support</a>
              <a href="/">FAQ</a>

            </div>

        

            <div className="link-box">

              <h3>Partnership</h3>

              <a href="/">Franchise</a>
              <a href="/">Warehouse</a>
              <a href="/">Vendor</a>
              <a href="/">Delivery Partner</a>

            </div>

        

            <div className="link-box">

              <h3>Categories</h3>

              <a href="/">Grocery</a>
              <a href="/">Food</a>
              <a href="/">Pharmacy</a>
              <a href="/">Travel</a>
              <a href="/">Rental</a>

            </div>

          </div>

        </div>


        <div className="footer-bottom">

          <div className="bottom-links">

            <a href="/">Privacy Policy</a>
            <a href="/">Refund Policy</a>
            <a href="/">Contact</a>
            <a href="/">Terms & Conditions</a>

          </div>

          <div className="copyright">
            © 2026 DealPlex. All Rights Reserved
          </div>

        </div>

      </footer>

    </section>
  );
}

export default Footer;