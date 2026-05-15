import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section">

      <div className="container-fluid px-lg-5">

        <div className="row g-4">

          <div className="col-lg-7">

            <div className="main-banner">

              <div className="badge-text">
                Fresh Products • Quick Delivery
              </div>

              <h1>
                Grocery Shopping
              </h1>

              <h2>
                ab aur bhi aasan
              </h2>

              <button className="shop-btn">
                Order Now
                <i className="bi bi-arrow-right"></i>
              </button>

              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop"
                alt="Groceries"
              />

            </div>

          </div>

        <div className="col-lg-5">

            <div className="row g-4">

              <div className="col-12">

                <div className="small-banner food-banner">

                  <div className="banner-content">

                    <span>Delicious Food Awaits </span>

                    <h3>
                      ORDER FRESH &
                      <br />
                      TASTY MEALS
                    </h3>

                    <h4>
                      UP TO <strong>50%</strong> OFF
                    </h4>

                  </div>

                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop"
                    alt="Burger"
                  />

                </div>

              </div>


              <div className="col-md-6">

                <div className="mini-banner medicine-banner">

                  <h3>
                    ORDER
                    <br />
                    MEDICINE NOW
                  </h3>

                  <img
                    src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop"
                    alt="Medicine"
                  />

                </div>

              </div>

              <div className="col-md-6">

                <div className="mini-banner repair-banner">

                  <h3>
                    HOME REPAIR
                    <br />
                    <span>EXPERTS</span>
                  </h3>

                  <img
                    src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop"
                    alt="Repair"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;