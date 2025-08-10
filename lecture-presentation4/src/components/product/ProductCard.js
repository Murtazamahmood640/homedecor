"use client"

import { useState } from "react"
import { formatPrice, generateStars } from "../../utils/helpers"
import { addToWishlist, removeFromWishlist, isInWishlist } from "../../utils/localStorage"

function ProductCard({ product }) {
  const [inWishlist, setInWishlist] = useState(isInWishlist(product.id))

  const handleWishlistToggle = () => {
    if (inWishlist) {
      if (removeFromWishlist(product.id)) {
        setInWishlist(false)
      }
    } else {
      if (addToWishlist(product)) {
        setInWishlist(true)
      }
    }
  }

  return (
    <div className="product-card h-100 animate-hover-lift">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-img-container position-relative overflow-hidden">
          <img
            src={product.image || `/placeholder.svg?height=300&width=300&query=${product.name}`}
            alt={product.name}
            className="card-img-top product-image"
          />

          <div className="product-badges position-absolute top-0 start-0 m-3">
            {product.discount && <span className="badge bg-danger me-2">{product.discount}% OFF</span>}
            {product.inStock ? (
              <span className="badge bg-success">In Stock</span>
            ) : (
              <span className="badge bg-secondary">Out of Stock</span>
            )}
          </div>

          <button
            className={`wishlist-btn position-absolute top-0 end-0 m-3 btn btn-sm rounded-circle ${
              inWishlist ? "btn-danger" : "btn-light"
            }`}
            onClick={handleWishlistToggle}
          >
            <i className={`fas fa-heart ${inWishlist ? "text-white" : "text-muted"}`}></i>
          </button>

          <div className="card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
            <button className="btn btn-light btn-sm rounded-pill me-2">
              <i className="fas fa-eye me-1"></i>
              Quick View
            </button>
          </div>
        </div>

        <div className="card-body d-flex flex-column">
          <div className="mb-2">
            <span className="badge bg-light text-dark">{product.category}</span>
          </div>

          <h6 className="card-title fw-bold mb-2">{product.name}</h6>

          <p className="card-text text-muted small flex-grow-1">{product.description?.substring(0, 80)}...</p>

          <div className="product-meta">
            <div className="rating mb-2">
              <span className="stars text-warning me-1">{generateStars(product.rating)}</span>
              <small className="text-muted">({product.reviews})</small>
            </div>

            <div className="price-section mb-3">
              <div className="current-price fw-bold text-primary fs-5">{formatPrice(product.price)}</div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="original-price">
                  <small className="text-muted text-decoration-line-through">
                    {formatPrice(product.originalPrice)}
                  </small>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card-footer bg-transparent border-0 pt-0">
          <div className="d-grid gap-2">
            <button className="btn btn-primary" disabled={!product.inStock}>
              <i className="fas fa-shopping-cart me-2"></i>
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
