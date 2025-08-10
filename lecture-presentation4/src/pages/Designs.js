"use client"

import { useState, useEffect } from "react"
import { loadDesigns } from "../utils/dataLoader"
import { searchItems, filterByCategory, sortItems } from "../utils/helpers"
import DesignCard from "../components/design/DesignCard"
import SearchBar from "../components/common/SearchBar"

function Designs() {
  const [designs, setDesigns] = useState([])
  const [filteredDesigns, setFilteredDesigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStyle, setSelectedStyle] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  useEffect(() => {
    const loadData = async () => {
      try {
        const designsData = await loadDesigns()
        setDesigns(designsData)
        setFilteredDesigns(designsData)
      } catch (error) {
        console.error("Error loading designs:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    let filtered = designs

    // Apply search
    filtered = searchItems(filtered, searchTerm)

    // Apply category filter
    filtered = filterByCategory(filtered, selectedCategory)

    // Apply style filter
    if (selectedStyle !== "all") {
      filtered = filtered.filter((design) => design.style === selectedStyle)
    }

    // Apply sorting
    filtered = sortItems(filtered, sortBy)

    setFilteredDesigns(filtered)
  }, [designs, searchTerm, selectedCategory, selectedStyle, sortBy])

  const categories = [
    { id: "all", name: "All Rooms" },
    { id: "living-room", name: "Living Room" },
    { id: "kitchen", name: "Kitchen" },
    { id: "bedroom", name: "Bedroom" },
    { id: "bathroom", name: "Bathroom" },
  ]

  const styles = [
    { id: "all", name: "All Styles" },
    { id: "contemporary", name: "Contemporary" },
    { id: "modern", name: "Modern" },
    { id: "traditional", name: "Traditional" },
    { id: "elegant", name: "Elegant" },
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
    <div className="designs-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">Interior Design Gallery</h1>
            <p className="lead text-muted animate-fade-in">
              Explore our curated collection of beautiful interior designs for every room
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="row mb-4">
          <div className="col-lg-6 mb-3">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} placeholder="Search designs..." />
          </div>
          <div className="col-lg-2 mb-3">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-lg-2 mb-3">
            <select className="form-select" value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)}>
              {styles.map((style) => (
                <option key={style.id} value={style.id}>
                  {style.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-lg-2 mb-3">
            <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="price-low">Cost: Low to High</option>
              <option value="price-high">Cost: High to Low</option>
              <option value="rating">Sort by Rating</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="category-tabs d-flex flex-wrap justify-content-center gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`btn ${selectedCategory === category.id ? "btn-primary" : "btn-outline-primary"} mb-2`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <i
                    className={`fas ${
                      category.id === "living-room"
                        ? "fa-couch"
                        : category.id === "kitchen"
                          ? "fa-utensils"
                          : category.id === "bedroom"
                            ? "fa-bed"
                            : category.id === "bathroom"
                              ? "fa-bath"
                              : "fa-home"
                    } me-2`}
                  ></i>
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="row mb-4">
          <div className="col-12">
            <h5 className="text-muted">
              Showing {filteredDesigns.length} design{filteredDesigns.length !== 1 ? "s" : ""}
            </h5>
          </div>
        </div>

        {/* Designs Grid */}
        {filteredDesigns.length > 0 ? (
          <div className="row">
            {filteredDesigns.map((design, index) => (
              <div key={design.id} className="col-lg-4 col-md-6 mb-4">
                <div className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <DesignCard design={design} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <i className="fas fa-search fa-3x text-muted mb-3"></i>
            <h4>No designs found</h4>
            <p className="text-muted">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="cta-section bg-light p-5 rounded-3">
              <h3 className="fw-bold mb-3">Need Custom Design?</h3>
              <p className="text-muted mb-4">Connect with our professional designers to create your perfect space</p>
              <a href="/designers" className="btn btn-primary btn-lg">
                <i className="fas fa-user-tie me-2"></i>
                Find Designers
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Designs
