import React from "react";
import "./CategorySection.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


import "swiper/css";
import "swiper/css/navigation";


import vegetableImg from "../../images/vegetable image.png";
import dairyImg from "../../images/dairy bread egg.png";
import oilImg from "../../images/oil ghe image.png";
import chipsImg from "../../images/chocolate chips.png";
import attaImg from "../../images/atta dal image.png";
import personalImg from "../../images/personal care.png"

const categoryData = [
  {
    id: 1,
    image: vegetableImg,
    title1: "Vegetables &",
    title2: "Fruits",
  },
  {
    id: 2,
    image: dairyImg,
    title1: "Dairy, Bread &",
    title2: "Eggs",
  },
  {
    id: 3,
    image: oilImg,
    title1: "Oil, Ghee &",
    title2: "Masala",
  },
  {
    id: 4,
    image: chipsImg,
    title1: "Chocolate &",
    title2: "Chips",
  },
  {
    id: 5,
    image: attaImg,
    title1: "Atta, Rice &",
    title2: "Dal",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1200&auto=format&fit=crop",
    title1: "Chicken &",
    title2: "Fish",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=1200&auto=format&fit=crop",
    title1: "Home",
    title2: "Care",
  },
  {
    id: 8,
    image: personalImg,
    title1: "Personal",
    title2: "Care",
  },
];

function CategorySection() {
  return (
    <section className="category-section">
      <div className="container-fluid px-lg-5">


        <div className="heading-wrapper">

          <div>
            <h2 className="section-title">
              Shop By Categories
            </h2>

            <p className="section-subtitle">
              Explore premium daily essentials
            </p>
          </div>

          <div className="slider-buttons">

            <div className="swiper-button-prev custom-nav">
              <i className="bi bi-arrow-left"></i>
            </div>

            <div className="swiper-button-next custom-nav">
              <i className="bi bi-arrow-right"></i>
            </div>

          </div>

        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          loop={true}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 6,
            },
            1200: {
              slidesPerView: 8,
            },
          }}
        >

          {categoryData.map((item) => (

            <SwiperSlide key={item.id}>

              <div className="category-card">

                <div className="category-image">
                  <img src={item.image} alt="category" />
                </div>

                <h4>
                  {item.title1}
                  <br />
                  {item.title2}
                </h4>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>
    </section>
  );
}

export default CategorySection;