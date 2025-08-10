"use client"
import { formatPrice } from "../../utils/helpers"

function FilterPanel({ categories, selectedCategory, onCategoryChange, priceRange, onPriceRangeChange }) {
  return (
    <div className="filter-panel">
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h6 className="mb-0">
            <i className="fas fa-filter me-2"></i>
            Filters
          </h6>
        </div>
        <div className="card-body">
          {/* Category Filter */}
          <div className="filter-section mb-4">
            <h6 className="fw-bold mb-3">Category</h6>
            <div className="category-filters">
              {categories.map((category) => (
                <div key={category.id} className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="category"
                    id={`category-${category.id}`}
                    value={category.id}
                    checked={selectedCategory === category.id}
                    onChange={(e) => onCategoryChange(e.target.value)}
                  />
                  <label className="form-check-label" htmlFor={`category-${category.id}`}>
                    {category.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filter-section mb-4">
            <h6 className="fw-bold mb-3">Price Range</h6>
            <div className="price-range">
              <div className="d-flex justify-content-between mb-2">
                <span className="small text-muted">{formatPrice(priceRange[0])}</span>
                <span className="small text-muted">{formatPrice(priceRange[1])}</span>
              </div>
              <input
                type="range"
                className="form-range"
                min="0"
                max="200000"
                step="5000"
                value={priceRange[1]}
                onChange={(e) => onPriceRangeChange([priceRange[0], Number.parseInt(e.target.value)])}
              />
              <div className="price-inputs mt-3">
                <div className="row">
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => onPriceRangeChange([Number.parseInt(e.target.value) || 0, priceRange[1]])}
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => onPriceRangeChange([priceRange[0], Number.parseInt(e.target.value) || 200000])}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="filter-section">
            <h6 className="fw-bold mb-3">Quick Filters</h6>
            <div className="d-grid gap-2">
              <button className="btn btn-outline-primary btn-sm">
                <i className="fas fa-star me-1"></i>
                Top Rated
              </button>
              <button className="btn btn-outline-success btn-sm">
                <i className="fas fa-tag me-1"></i>
                On Sale
              </button>
              <button className="btn btn-outline-info btn-sm">
                <i className="fas fa-truck me-1"></i>
                Free Shipping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
