"use client"

import { useState, useEffect } from "react"
import { loadProducts } from "../utils/dataLoader"
import { searchItems, filterByCategory, sortItems } from "../utils/helpers"
import ProductCard from "../components/product/ProductCard"
import SearchBar from "../components/common/SearchBar"
import FilterPanel from "../components/common/FilterPanel"

function Products() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [priceRange, setPriceRange] = useState([0, 200000])

  useEffect(() => {
    const loadData = async () => {
      try {
        const productsData = await loadProducts()
        setProducts(productsData)
        setFilteredProducts(productsData)
      } catch (error) {
        console.error("Error loading products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    let filtered = products

    // Apply search
    filtered = searchItems(filtered, searchTerm)

    // Apply category filter
    filtered = filterByCategory(filtered, selectedCategory)

    // Apply price range filter
    filtered = filtered.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

    // Apply sorting
    filtered = sortItems(filtered, sortBy)

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory, sortBy, priceRange])

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "furniture", name: "Furniture" },
    { id: "lighting", name: "Lighting" },
    { id: "decor", name: "Decor" },
    { id: "kitchen", name: "Kitchen" },
    { id: "bathroom", name: "Bathroom" },
  ]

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
    <div className="products-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">Premium Products</h1>
            <p className="lead text-muted animate-fade-in">
              Discover our curated collection of furniture, lighting, and decor
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="row mb-4">
          <div className="col-lg-8 mb-3">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} placeholder="Search products..." />
          </div>
          <div className="col-lg-4 mb-3">
            <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Sort by Rating</option>
            </select>
          </div>
        </div>

        <div className="row">
          {/* Filters Sidebar */}
          <div className="col-lg-3 mb-4">
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
            />
          </div>

          {/* Products Grid */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="mb-0">Showing {filteredProducts.length} products</h5>
              <div className="view-options">
                <button className="btn btn-outline-secondary btn-sm me-2">
                  <i className="fas fa-th"></i>
                </button>
                <button className="btn btn-outline-secondary btn-sm">
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="row">
                {filteredProducts.map((product, index) => (
                  <div key={product.id} className="col-lg-4 col-md-6 mb-4">
                    <div className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
                      <ProductCard product={product} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p className="text-muted">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
