import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="text-gradient mb-3">
              <i className="fas fa-home me-2"></i>
              HomeStyler
            </h5>
            <p className="text-muted">
              Transform your home with beautiful interior designs. Discover inspiration, products, and connect with
              professional designers.
            </p>
            <div className="social-links">
              <a href="#" className="text-light me-3 fs-4">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-light me-3 fs-4">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-light me-3 fs-4">
                <i className="fab fa-pinterest"></i>
              </a>
              <a href="#" className="text-light fs-4">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-muted text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/designs" className="text-muted text-decoration-none">
                  Designs
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-muted text-decoration-none">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/designers" className="text-muted text-decoration-none">
                  Designers
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Living Room
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Kitchen
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Bedroom
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Bathroom
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 mb-4">
            <h6 className="mb-3">Contact Info</h6>
            <p className="text-muted mb-2">
              <i className="fas fa-envelope me-2"></i>
              info@homestyler.com
            </p>
            <p className="text-muted mb-2">
              <i className="fas fa-phone me-2"></i>
              +91-9876543210
            </p>
            <p className="text-muted">
              <i className="fas fa-map-marker-alt me-2"></i>
              Mumbai, Maharashtra, India
            </p>
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">© 2024 HomeStyler. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <Link to="/feedback" className="text-muted text-decoration-none me-3">
              Privacy Policy
            </Link>
            <Link to="/contact" className="text-muted text-decoration-none">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
