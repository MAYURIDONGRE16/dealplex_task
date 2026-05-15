import React from "react";
import "./ProductSection.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import saltImage from "../../images/salt image.png";
import kurkureImage from "../../images/kurkure image.png";
import lassiImage from "../../images/lassi image.png";
import toothpasteImage from "../../images/herbal toothpaste.png";
import grapesImage from "../../images/grapes image.png";

const products = [
  {
    id: 1,
    discount: "30% OFF",
    category: "Grocery",
    name: "Tata Salt",
    quantity: "1kg Pack",
    price: "₹21",
    oldPrice: "₹30",
    image: saltImage,
  },

  {
    id: 2,
    discount: "20% OFF",
    category: "Snacks",
    name: "Kurkure Namkeen",
    quantity: "75g Pack",
    price: "₹16",
    oldPrice: "₹20",
    image: kurkureImage,
  },

  {
    id: 3,
    discount: "15% OFF",
    category: "Dairy",
    name: "Fresh Milk",
    quantity: "500ml Bottle",
    price: "₹28",
    oldPrice: "₹40",
    image: lassiImage,
  },

  {
    id: 4,
    discount: "40% OFF",
    category: "Personal Care",
    name: "Herbal Toothpaste",
    quantity: "200g Tube",
    price: "₹120",
    oldPrice: "₹200",
    image: toothpasteImage,
  },

  {
    id: 5,
    discount: "21% OFF",
    category: "Fruits",
    name: "Green Grapes",
    quantity: "480-500g",
    price: "₹120",
    oldPrice: "₹153",
    image: grapesImage,
  },
];

function ProductSection() {
  return (
    <section className="product-section">

      <div className="container-fluid px-lg-5">


        <div className="section-header">

          <div>

            <span className="mini-title">
              Daily Essentials
            </span>

            <h2 className="main-title">
              Fresh Grocery Picks
            </h2>

          </div>

          <a href="/" className="view-btn">
            View All
            <i className="bi bi-arrow-right"></i>
          </a>

        </div>


        <Swiper
          modules={[Autoplay]}
          className="productSwiper"
          spaceBetween={25}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            576: {
              slidesPerView: 2,
            },

            768: {
              slidesPerView: 3,
            },

            992: {
              slidesPerView: 4,
            },

            1200: {
              slidesPerView: 5,
            },
          }}
        >

          {products.map((product) => (

            <SwiperSlide key={product.id}>

              <div className="product-card">

                <div className="discount-badge">
                  {product.discount}
                </div>

                <div className="wishlist-btn">
                  <i className="bi bi-heart"></i>
                </div>

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.quantity}
                  </p>

                  <div className="price-flex">

                    <div>

                      <h4>
                        {product.price}
                      </h4>

                      <del>
                        {product.oldPrice}
                      </del>

                    </div>

                    <button className="add-btn">
                      Add +
                    </button>

                  </div>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}

export default ProductSection;