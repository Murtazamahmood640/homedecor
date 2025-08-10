"use client"

import { useState, useEffect } from "react"
import { getWishlist, removeFromWishlist } from "../utils/localStorage"
import { formatPrice, calculateWishlistTotal } from "../utils/helpers"
import { Link } from "react-router-dom"

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadWishlist = () => {
      try {
        const items = getWishlist()
        setWishlistItems(items)
      } catch (error) {
        console.error("Error loading wishlist:", error)
      } finally {
        setLoading(false)
      }
    }

    loadWishlist()
  }, [])

  const handleRemoveItem = (productId) => {
    if (removeFromWishlist(productId)) {
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId))
    }
  }

  const totalValue = calculateWishlistTotal(wishlistItems)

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
    <div className="wishlist-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">
              <i className="fas fa-heart text-danger me-3"></i>
              My Wishlist
            </h1>
            <p className="lead text-muted animate-fade-in">Your saved products and design inspirations</p>
          </div>
        </div>

        {wishlistItems.length > 0 ? (
          <>
            {/* Wishlist Summary */}
            <div className="row mb-4">
              <div className="col-12">
                <div className="wishlist-summary bg-light p-4 rounded-3">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <h5 className="mb-0">
                        <i className="fas fa-list me-2"></i>
                        {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""} in your wishlist
                      </h5>
                    </div>
                    <div className="col-md-6 text-md-end">
                      <h4 className="text-primary mb-0">Total Value: {formatPrice(totalValue)}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Wishlist Items */}
            <div className="row">
              {wishlistItems.map((item, index) => (
                <div key={item.id} className="col-12 mb-4">
                  <div
                    className="wishlist-item card border-0 shadow-sm animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="card-body">
                      <div className="row align-items-center">
                        <div className="col-md-2">
                          <img
                            src={item.image || `/placeholder.svg?height=150&width=150&query=${item.name}`}
                            alt={item.name}
                            className="img-fluid rounded"
                          />
                        </div>
                        <div className="col-md-6">
                          <h5 className="card-title fw-bold mb-2">{item.name}</h5>
                          <p className="text-muted mb-2">
                            <i className="fas fa-tag me-2"></i>
                            {item.category}
                          </p>
                          <p className="card-text text-muted">{item.description?.substring(0, 100)}...</p>
                          {item.features && (
                            <div className="features">
                              <small className="text-muted">
                                <i className="fas fa-check-circle me-1"></i>
                                {item.features.slice(0, 2).join(", ")}
                              </small>
                            </div>
                          )}
                        </div>
                        <div className="col-md-2 text-center">
                          <div className="price-section">
                            <div className="current-price fw-bold text-primary fs-4">{formatPrice(item.price)}</div>
                            {item.originalPrice && item.originalPrice > item.price && (
                              <div className="original-price">
                                <small className="text-muted text-decoration-line-through">
                                  {formatPrice(item.originalPrice)}
                                </small>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="col-md-2 text-center">
                          <div className="d-grid gap-2">
                            <button className="btn btn-primary btn-sm">
                              <i className="fas fa-shopping-cart me-2"></i>
                              Add to Cart
                            </button>
                            <button className="btn btn-outline-danger btn-sm" onClick={() => handleRemoveItem(item.id)}>
                              <i className="fas fa-trash me-2"></i>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="row mt-4">
              <div className="col-12 text-center">
                <Link to="/products" className="btn btn-outline-primary btn-lg me-3">
                  <i className="fas fa-plus me-2"></i>
                  Add More Items
                </Link>
                <button className="btn btn-success btn-lg">
                  <i className="fas fa-shopping-cart me-2"></i>
                  Add All to Cart
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty Wishlist */
          <div className="empty-wishlist text-center py-5">
            <div className="empty-state">
              <i className="fas fa-heart-broken fa-5x text-muted mb-4"></i>
              <h3 className="fw-bold mb-3">Your wishlist is empty</h3>
              <p className="text-muted mb-4">
                Start adding products you love to your wishlist and they'll appear here.
              </p>
              <div className="empty-actions">
                <Link to="/products" className="btn btn-primary btn-lg me-3">
                  <i className="fas fa-shopping-bag me-2"></i>
                  Browse Products
                </Link>
                <Link to="/designs" className="btn btn-outline-primary btn-lg">
                  <i className="fas fa-palette me-2"></i>
                  Explore Designs
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
