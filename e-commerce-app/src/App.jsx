import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import categories from "./data/categories.json";
import featureproducts from "./data/featureproducts.json";
import Viewall from "./pages/Viewall.jsx";


function App() {
  console.log(categories);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <>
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
{/*  Category */}
<section className="py-4">
  <div className="container">
<div>
  <h2 className="fw-bold mb-3">
      Categories
    </h2>
  <div className="row g-3">
  {
  categories.map((c)=>(
   <div  key={c.id} className="col-6 col-sm-4 col-md-2">
      
      <div className="card border-0 shadow-sm text-center py-3">
       <i className={c.icon }
       style={{ fontSize: "70px" }}> </i>
          <p className="fw-semibold mb-0">{c.name}</p>
        </div>
      
    </div>

  )
)

  }
  </div>
</div>
</div>
</section>
{/* feature*/}

<section className="py-4">
  <div className="container">
<div className="d-flex justify-content-between align-items-center mb-4">
  <h2 className="fw-bold mb-0">
    Featured Products
  </h2>

  <Link to="/viewall" className="text-primary text-decoration-none fw-semibold">
  View All
</Link>
</div>

    <div className="row g-3">

      {featureproducts.map((p) => (

        <div key={p.id} className="col-12 col-sm-6 col-md-3">

          <div className="card border-0 shadow-sm">

            <div className="position-relative">


              <img
                src={p.image}
                className="card-img-top product-img"
                alt={p.name}
              />

            </div>

            <div className="card-body">

              <h6 className="card-title">
                {p.name}
              </h6>

              <div className="text-warning mb-2">
                {"★".repeat(p.rating)}
              </div>

              <div className="d-flex justify-content-between align-items-center">

                <strong className="text-primary">
                  {p.price}
                </strong>

                <button className="btn btn-primary btn-sm">
                  Add
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>
</section>
<section>
  <div className="container-fluid bg-warning py-4">
    <div className="container">
      
      <div className="d-flex justify-content-between align-items-center">
        <h3 className="fw-bold mb-0">
          Buy 1 Get 1 Free 
        </h3>

        <button className="btn btn-dark">
          Explore Deals
        </button>
      </div>

    </div>
  </div>
</section>
<nav className="navbar navbar-dark bg-dark py-4">
  <div className="container">

    <div className="row w-100">

     
      <div className="col-md-3">
        <h6 className="text-white">Company</h6>
        
          <h6 className="text-white-50">About</h6>
          <h6 className="text-white-50">Carries</h6>
        
      </div>

      
      <div className="col-md-3">
        <h6 className="text-white">Help</h6>
        
          <h6 className="text-white-50">Support</h6>
          
          <h6 className="text-white-50">FAQ's</h6>
        
      </div>

     
      <div className="col-md-3">
        <h6 className="text-white">Policy</h6>
        
          <h6 className="text-white-50">Privacy</h6>
          
          <h6 className="text-white-50">Terms</h6>
        
      </div>

      
      <div className="col-md-3">
        <h6 className="text-white">Subscribe</h6>
        <input
          type="email"
          className="form-control"
          placeholder="Email"
        />
      </div>

    </div>
  </div>

 
  <div className="w-100 border-top border-secondary mt-4 pt-3 text-center">
  <p className="text-white-50 mb-0">
    © 2026 MyShop
  </p>
</div>
</nav>


                </>
          }
        />

        <Route
          path="/viewall"
          element={<Viewall />}
        />

      </Routes>
    </BrowserRouter>
  );
}
export default App; 