"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { loadDesigns, loadProducts } from "../utils/dataLoader"
import DesignCard from "../components/design/DesignCard"
import ProductCard from "../components/product/ProductCard"
import Sitemap from "../components/common/Sitemap"

function Home() {
  const [featuredDesigns, setFeaturedDesigns] = useState([])
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [designs, products] = await Promise.all([loadDesigns(), loadProducts()])

        setFeaturedDesigns(designs.slice(0, 3))
        setFeaturedProducts(products.slice(0, 4))
      } catch (error) {
        console.error("Error loading data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content text-white animate-fade-in">
                <h1 className="display-3 fw-bold mb-4 animate-slide-up">
                  Transform Your
                  <span className="text-gradient d-block">Dream Home</span>
                </h1>
                <p className="lead mb-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                  Discover beautiful interior designs, premium products, and connect with professional designers to
                  create your perfect living space.
                </p>
                <div className="hero-buttons animate-slide-up" style={{ animationDelay: "0.4s" }}>
                  <Link to="/designs" className="btn btn-primary btn-lg me-3 mb-2">
                    <i className="fas fa-palette me-2"></i>
                    Explore Designs
                  </Link>
                  <Link to="/products" className="btn btn-outline-light btn-lg mb-2">
                    <i className="fas fa-shopping-bag me-2"></i>
                    Shop Products
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image animate-float">
                <img
                  src="/modern-living-room.png"
                  alt="Beautiful Home Interior"
                  className="img-fluid rounded-3 shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-arrow animate-bounce">
            <i className="fas fa-chevron-down"></i>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5 bg-light">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-4">
              <div className="stat-item animate-count-up">
                <div className="stat-number display-4 fw-bold text-primary">500+</div>
                <div className="stat-label text-muted">Design Ideas</div>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item animate-count-up">
                <div className="stat-number display-4 fw-bold text-primary">1000+</div>
                <div className="stat-label text-muted">Premium Products</div>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item animate-count-up">
                <div className="stat-number display-4 fw-bold text-primary">50+</div>
                <div className="stat-label text-muted">Expert Designers</div>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item animate-count-up">
                <div className="stat-number display-4 fw-bold text-primary">10K+</div>
                <div className="stat-label text-muted">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Designs */}
      <section className="featured-designs py-5">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="display-5 fw-bold mb-3 animate-fade-in">Featured Designs</h2>
              <p className="lead text-muted animate-fade-in">Discover our most popular interior design inspirations</p>
            </div>
          </div>

          <div className="row">
            {featuredDesigns.map((design, index) => (
              <div key={design.id} className="col-lg-4 mb-4">
                <div className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <DesignCard design={design} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/designs" className="btn btn-primary btn-lg">
              <i className="fas fa-eye me-2"></i>
              View All Designs
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products py-5 bg-light">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="display-5 fw-bold mb-3 animate-fade-in">Featured Products</h2>
              <p className="lead text-muted animate-fade-in">Premium furniture and decor for your dream home</p>
            </div>
          </div>

          <div className="row">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="col-lg-3 col-md-6 mb-4">
                <div className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/products" className="btn btn-primary btn-lg">
              <i className="fas fa-shopping-bag me-2"></i>
              Shop All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section py-5">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="display-5 fw-bold mb-3">Shop by Category</h2>
              <p className="lead text-muted">Find exactly what you need for every room</p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="category-card animate-hover-lift">
                <div className="category-image">
                  <img src="/modern-living-room.png" alt="Living Room" className="img-fluid rounded-3" />
                </div>
                <div className="category-content p-4 text-center">
                  <h5 className="fw-bold mb-2">Living Room</h5>
                  <p className="text-muted mb-3">Sofas, Tables, Decor</p>
                  <Link to="/products?category=furniture" className="btn btn-outline-primary">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="category-card animate-hover-lift">
                <div className="category-image">
                  <img src="/modern-kitchen.png" alt="Kitchen" className="img-fluid rounded-3" />
                </div>
                <div className="category-content p-4 text-center">
                  <h5 className="fw-bold mb-2">Kitchen</h5>
                  <p className="text-muted mb-3">Cabinets, Appliances</p>
                  <Link to="/products?category=kitchen" className="btn btn-outline-primary">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="category-card animate-hover-lift">
                <div className="category-image">
                  <img src="/modern-bedroom.png" alt="Bedroom" className="img-fluid rounded-3" />
                </div>
                <div className="category-content p-4 text-center">
                  <h5 className="fw-bold mb-2">Bedroom</h5>
                  <p className="text-muted mb-3">Beds, Storage, Lighting</p>
                  <Link to="/products?category=furniture" className="btn btn-outline-primary">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="category-card animate-hover-lift">
                <div className="category-image">
                  <img src="/modern-bathroom.png" alt="Bathroom" className="img-fluid rounded-3" />
                </div>
                <div className="category-content p-4 text-center">
                  <h5 className="fw-bold mb-2">Bathroom</h5>
                  <p className="text-muted mb-3">Vanities, Fixtures</p>
                  <Link to="/products?category=bathroom" className="btn btn-outline-primary">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sitemap Section */}
      <section className="sitemap-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2 className="display-6 fw-bold text-center mb-5">Website Sitemap</h2>
              <Sitemap />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3 className="display-6 fw-bold mb-3">Ready to Transform Your Home?</h3>
              <p className="lead mb-0">
                Connect with our expert designers and start your interior design journey today.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/designers" className="btn btn-light btn-lg">
                <i className="fas fa-user-tie me-2"></i>
                Find Designers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
