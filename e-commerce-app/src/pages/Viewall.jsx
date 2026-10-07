import React from "react";

function Viewall() {

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      brand: "Sonic",
      price: 1299,
      rating: 4.5,
      image: "/headphones.avif"
    },
    {
      id: 2,
      name: "Smart Watch",
      brand: "Pulse",
      price: 1999,
      rating: 4.3,
      image: "/watch.avif"
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      brand: "Sonic",
      price: 999,
      rating: 4.2,
      image: "/speaker.jpg"
    },
    {
      id: 4,
      name: "Running Shoes",
      brand: "Stride",
      price: 2499,
      rating: 4.6,
      image: "/shoes.jpg"
    },
    {
      id: 5,
      name: "Denim Jacket",
      brand: "Loom",
      price: 1799,
      rating: 4.1,
      image: "/jacket.webp"
    },
    {
      id: 6,
      name: "Leather Backpack",
      brand: "Loom",
      price: 2199,
      rating: 4.4,
      image: "/bag.webp"
    },
    {
      id: 7,
      name: "Ceramic Vase",
      brand: "Hearth",
      price: 799,
      rating: 4.0,
      image: "/vases.avif"
    },
    {
      id: 8,
      name: "Cotton T-Shirt",
      brand: "Stride",
      price: 599,
      rating: 4.2,
      image: "/tshirt.jpg"
    },
    {
      id: 9,
      name: "Desk Lamp",
      brand: "Hearth",
      price: 1199,
      rating: 4.3,
      image: "/lamp.jpg"
    },
    {
      id: 10,
      name: "Yoga Mat",
      brand: "Stride",
      price: 699,
      rating: 4.5,
      image: "/mat.jpg"
    },
    {
      id: 11,
      name: "Coffee Maker",
      brand: "Hearth",
      price: 2999,
      rating: 4.6,
      image: "/coffee.jpg"
    },
    {
      id: 12,
      name: "Power Bank",
      brand: "Pulse",
      price: 899,
      rating: 4.1,
      image: "/powerbank.jpg"
    },
    {
      id: 13,
      name: "Smartphone",
      brand: "Pulse",
      price: 24999,
      rating: 4.7,
      image: "/phone.webp"
    },
    {
      id: 14,
      name: "Casual Shirt",
      brand: "Loom",
      price: 899,
      rating: 4.0,
      image: "/shirts.webp"
    },
    {
      id: 15,
      name: "Table Clock",
      brand: "Hearth",
      price: 699,
      rating: 4.2,
      image: "/clock.webp"
    },
    {
      id: 16,
      name: "Football",
      brand: "Stride",
      price: 899,
      rating: 4.4,
      image: "/football.jpg"
    }
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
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
          <div className="d-flex gap-3">
  <i className="fa-solid fa-user"></i>
  <i className="fa-solid fa-heart"></i>
  <i className="fa-solid fa-cart-shopping"></i>
</div>

        </div>
      </nav>

      {/* Main Content */}
      <div className="container-fluid py-4">

        <div className="row">

          {/* FILTER SECTION */}
          <div className="col-lg-3 col-xl-2 mb-4">

            <div className="card">
              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  Filters
                </h5>

                {/* Category */}
                <h6>Category</h6>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    Electronics
                  </label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    Fashion
                  </label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    Home
                  </label>
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    Sports
                  </label>
                </div>

                {/* Price */}
                <h6>Price</h6>

                <div className="form-check">
                  <input className="form-check-input" type="radio" name="price" />
                  <label className="form-check-label">
                    Under ₹500
                  </label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="radio" name="price" />
                  <label className="form-check-label">
                    ₹500 - ₹1000
                  </label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="radio" name="price" />
                  <label className="form-check-label">
                    ₹1000 - ₹5000
                  </label>
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input" type="radio" name="price" />
                  <label className="form-check-label">
                    Above ₹5000
                  </label>
                </div>

                {/* Brand */}
                <h6>Brand</h6>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">Sonic</label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">Pulse</label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">Stride</label>
                </div>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">Loom</label>
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">Hearth</label>
                </div>

                {/* Rating */}
                <h6>Rating</h6>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    ⭐ 4 & above
                  </label>
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    ⭐ 3 & above
                  </label>
                </div>

                {/* Availability */}
                <h6>Availability</h6>

                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    In Stock
                  </label>
                </div>

              </div>
            </div>

          </div>

          {/* PRODUCTS SECTION */}
          <div className="col-lg-9 col-xl-10">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="fw-bold mb-1">
                  All Products
                </h3>

                <p className="text-muted mb-0">
                  16 products available
                </p>
              </div>
            </div>

            {/* 16 PRODUCTS */}
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4">

              {products.map((product) => (

                <div className="col" key={product.id}>

                  <div className="card h-100 shadow-sm">

                    <img
                      src={product.image}
                      className="card-img-top"
                      alt={product.name}
                      style={{
                        height: "190px",
                        objectFit: "cover"
                      }}
                    />

                    <div className="card-body">

                      <small className="text-muted">
                        {product.brand}
                      </small>

                      <h6 className="fw-bold mt-1">
                        {product.name}
                      </h6>

                      <div className="mb-2">
                        <span className="text-warning">
                          ⭐
                        </span>{" "}
                        {product.rating}
                      </div>

                      <h5 className="fw-bold">
                        ₹{product.price}
                      </h5>

                      <button className="btn btn-dark w-100 mt-2">
                        Add to Cart
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Viewall;