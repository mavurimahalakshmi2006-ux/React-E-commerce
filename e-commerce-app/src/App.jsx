import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">

          {/* Logo */}
          <a className="navbar-brand fw-bold text-primary" href="#">
            MyShop
          </a>

          {/* Search */}
         <form className="d-flex flex-grow-1 mx-3">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search for products..."
              aria-label="Search"
            />
          </form>

        </div>
      </nav>
      <section className="bg-primary text-white py-5">
  <div className="container">
    <div className="row align-items-center">

      {/* Left Side */}
      <div className="col-md-6">
        <h1 className="fw-bold">
          Big Sale is Live 
        </h1>

        <p>
          Up to 50% off on top brands
        </p>

        <button className="btn btn-light text-primary fw-bold">
          Shop Now
        </button>
      </div>

      {/* Right Side - Image */}
      <div className="col-md-6">
        <img
          src="/sale.jpg"
          alt="Big Sale"
          className="img-fluid rounded"
        />
      </div>

    </div>
  </div>
</section>
{/* Shop by Category */}
<section className="py-4">
  <div className="container">

    <h5 className="fw-bold mb-3">
      Shop by Category
    </h5>

    <div className="row g-3">

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">🖥️</div>
          <p className="fw-semibold mb-0">Electronics</p>
        </div>
      </div>

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">👕</div>
          <p className="fw-semibold mb-0">Fashion</p>
        </div>
      </div>

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">🛋️</div>
          <p className="fw-semibold mb-0">Home</p>
        </div>
      </div>

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">💄</div>
          <p className="fw-semibold mb-0">Beauty</p>
        </div>
      </div>

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">👟</div>
          <p className="fw-semibold mb-0">Footwear</p>
        </div>
      </div>

      <div className="col-6 col-sm-4 col-md-2">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="fs-1">🛍️</div>
          <p className="fw-semibold mb-0">Accessories</p>
        </div>
      </div>

    </div>
  </div>
</section>
{/* Featured Products */}
<section className="py-4">
  <div className="container">

    <h5 className="fw-bold mb-3">
      Featured Products
    </h5>

    <div className="row g-3">

      {/* Product 1 */}
      <div className="col-12 col-sm-6 col-md-3">
        <div className="card border-0 shadow-sm">

          <div className="position-relative">

            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
              -30%
            </span>

            <img
              src="/watch.avif"
              className="card-img-top product-img"
              alt="Smart Watch"
            />

          </div>

          <div className="card-body">

            <h6 className="card-title">
              Smart Watch
            </h6>

            <div className="text-warning mb-2">
              ★★★★★
            </div>

            <div className="d-flex justify-content-between align-items-center">

              <strong className="text-primary">
                ₹2,999
              </strong>

              <button className="btn btn-primary btn-sm">
                Add
              </button>

            </div>

          </div>

        </div>
      </div>


      {/* Product 2 */}
      <div className="col-12 col-sm-6 col-md-3">
        <div className="card border-0 shadow-sm">

          <div className="position-relative">

            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
              -20%
            </span>

            <img
              src="/headphones.avif"
              className="card-img-top product-img"
              alt="Wireless Headphones"
            />

          </div>

          <div className="card-body">

            <h6 className="card-title">
              Wireless Headphones
            </h6>

            <div className="text-warning mb-2">
              ★★★★★
            </div>

            <div className="d-flex justify-content-between align-items-center">

              <strong className="text-primary">
                ₹1,999
              </strong>

              <button className="btn btn-primary btn-sm">
                Add
              </button>

            </div>

          </div>

        </div>
      </div>


      {/* Product 3 */}
      <div className="col-12 col-sm-6 col-md-3">
        <div className="card border-0 shadow-sm">

          <div className="position-relative">

            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
              -25%
            </span>

            <img
              src="/shoes.jpg"
              className="card-img-top product-img"
              alt="Running Shoes"
            />

          </div>

          <div className="card-body">

            <h6 className="card-title">
              Running Shoes
            </h6>

            <div className="text-warning mb-2">
              ★★★★★
            </div>

            <div className="d-flex justify-content-between align-items-center">

              <strong className="text-primary">
                ₹2,499
              </strong>

              <button className="btn btn-primary btn-sm">
                Add
              </button>

            </div>

          </div>

        </div>
      </div>


      {/* Product 4 */}
      <div className="col-12 col-sm-6 col-md-3">
        <div className="card border-0 shadow-sm">

          <div className="position-relative">

            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
              -15%
            </span>

            <img
              src="/bag.webp"
              className="card-img-top product-img"
              alt="Backpack"
            />

          </div>

          <div className="card-body">

            <h6 className="card-title">
              Backpack
            </h6>

            <div className="text-warning mb-2">
              ★★★★★
            </div>

            <div className="d-flex justify-content-between align-items-center">

              <strong className="text-primary">
                ₹1,499
              </strong>

              <button className="btn btn-primary btn-sm">
                Add
              </button>

            </div>

          </div>

        </div>
      </div>

    </div>
  </div>
</section>
    </>
  );
}

export default App;