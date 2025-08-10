import { Link } from "react-router-dom"

function Sitemap() {
  return (
    <div className="sitemap-container">
      <div className="row">
        <div className="col-12">
          <div className="sitemap-tree bg-white p-4 rounded-3 shadow-sm">
            <div className="sitemap-node root-node text-center mb-4">
              <div className="node-content bg-primary text-white p-3 rounded-3 d-inline-block">
                <i className="fas fa-home me-2"></i>
                <strong>HomeStyler</strong>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/" className="text-decoration-none">
                      <i className="fas fa-home text-primary d-block mb-2"></i>
                      <strong>Home</strong>
                    </Link>
                    <small className="text-muted d-block">Landing Page</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/designs" className="text-decoration-none">
                      <i className="fas fa-palette text-primary d-block mb-2"></i>
                      <strong>Designs</strong>
                    </Link>
                    <small className="text-muted d-block">Interior Styles</small>
                  </div>
                  <div className="sub-nodes mt-2">
                    <div className="sub-node bg-white p-2 rounded mb-1 text-center">
                      <small>Living Room</small>
                    </div>
                    <div className="sub-node bg-white p-2 rounded mb-1 text-center">
                      <small>Kitchen</small>
                    </div>
                    <div className="sub-node bg-white p-2 rounded mb-1 text-center">
                      <small>Bedroom</small>
                    </div>
                    <div className="sub-node bg-white p-2 rounded text-center">
                      <small>Bathroom</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/products" className="text-decoration-none">
                      <i className="fas fa-couch text-primary d-block mb-2"></i>
                      <strong>Products</strong>
                    </Link>
                    <small className="text-muted d-block">Furniture & Decor</small>
                  </div>
                  <div className="sub-nodes mt-2">
                    <div className="sub-node bg-white p-2 rounded mb-1 text-center">
                      <small>Furniture</small>
                    </div>
                    <div className="sub-node bg-white p-2 rounded mb-1 text-center">
                      <small>Lighting</small>
                    </div>
                    <div className="sub-node bg-white p-2 rounded text-center">
                      <small>Decor</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/designers" className="text-decoration-none">
                      <i className="fas fa-user-tie text-primary d-block mb-2"></i>
                      <strong>Designers</strong>
                    </Link>
                    <small className="text-muted d-block">Professional Profiles</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/wishlist" className="text-decoration-none">
                      <i className="fas fa-heart text-primary d-block mb-2"></i>
                      <strong>Wishlist</strong>
                    </Link>
                    <small className="text-muted d-block">Saved Items</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/about" className="text-decoration-none">
                      <i className="fas fa-info-circle text-primary d-block mb-2"></i>
                      <strong>About Us</strong>
                    </Link>
                    <small className="text-muted d-block">Our Story</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/contact" className="text-decoration-none">
                      <i className="fas fa-envelope text-primary d-block mb-2"></i>
                      <strong>Contact</strong>
                    </Link>
                    <small className="text-muted d-block">Get in Touch</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mb-3">
                <div className="sitemap-branch">
                  <div className="node-content bg-light p-3 rounded-3 text-center">
                    <Link to="/feedback" className="text-decoration-none">
                      <i className="fas fa-comment text-primary d-block mb-2"></i>
                      <strong>Feedback</strong>
                    </Link>
                    <small className="text-muted d-block">Share Your Thoughts</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sitemap
