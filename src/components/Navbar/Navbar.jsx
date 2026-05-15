import './Navbar.css'

function Navbar() {
  return (
    <div className="main-navbar">
      <div className="container-fluid px-lg-5">

        <div className="row align-items-center navbar-row gy-3">

          <div className="col-lg-2 col-md-6 col-12">
            <a href="#" className="logo">

              <div className="logo-box">
                <i className="bi bi-cart4"></i>
              </div>

              DealPlex
            </a>
          </div>

           <div className="col-lg-2 col-md-6 col-12">
            <div className="location-box">
              <i className="bi bi-geo-alt-fill"></i>
              <span>Select Location</span>
            </div>
          </div>

          <div className="col-lg-5 col-12">
            <div className="search-box">
              <i className="bi bi-search"></i>

              <input
                type="text"
                placeholder="Search Products, Grocery, Food & More..."
              />
            </div>
          </div>

          <div className="col-lg-3 col-12">

            <div className="d-flex justify-content-lg-end justify-content-center align-items-center gap-3">

              <div className="nav-icons">

                <div className="icon-btn">
                  <i className="bi bi-person"></i>
                </div>

                <div className="icon-btn">
                  <i className="bi bi-heart"></i>
                </div>

                <div className="icon-btn">
                  <i className="bi bi-cart3"></i>
                </div>

              </div>

               <a href="#" className="signin-btn">
                <i className="bi bi-box-arrow-in-right"></i>
                Sign In
              </a>

            </div>

          </div>

        </div>

        <div class="category-nav">

        <div class="category-menu">

          <a href="#" class="category-item">
            <i class="bi bi-house-door"></i>
            Home
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-basket2"></i>
            Grocery
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-capsule-pill"></i>
            Pharmacy
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-cup-hot"></i>
            Food
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-airplane"></i>
            Travels
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-car-front"></i>
            Rental
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-lightning-charge"></i>
            Utility
          </a>

          <a href="#" class="category-item">
            <i class="bi bi-phone"></i>
            Electronics
          </a>

        </div>

      </div>

      </div>
    </div>
  )
}

export default Navbar