"use client"

import { useState, useEffect } from "react"
import { loadDesigners } from "../utils/dataLoader"
import { searchItems, generateStars } from "../utils/helpers"
import SearchBar from "../components/common/SearchBar"

function Designers() {
  const [designers, setDesigners] = useState([])
  const [filteredDesigners, setFilteredDesigners] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialization, setSelectedSpecialization] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  useEffect(() => {
    const loadData = async () => {
      try {
        const designersData = await loadDesigners()
        setDesigners(designersData)
        setFilteredDesigners(designersData)
      } catch (error) {
        console.error("Error loading designers:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    let filtered = designers

    // Apply search
    filtered = searchItems(filtered, searchTerm)

    // Apply specialization filter
    if (selectedSpecialization !== "all") {
      filtered = filtered.filter((designer) =>
        designer.specialization.some((spec) => spec.toLowerCase().includes(selectedSpecialization.toLowerCase())),
      )
    }

    // Apply sorting
    if (sortBy === "rating") {
      filtered = filtered.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === "experience") {
      filtered = filtered.sort((a, b) => Number.parseInt(b.experience) - Number.parseInt(a.experience))
    } else {
      filtered = filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    setFilteredDesigners(filtered)
  }, [designers, searchTerm, selectedSpecialization, sortBy])

  const specializations = [
    { id: "all", name: "All Specializations" },
    { id: "contemporary", name: "Contemporary" },
    { id: "modern", name: "Modern" },
    { id: "traditional", name: "Traditional" },
    { id: "luxury", name: "Luxury" },
    { id: "minimalist", name: "Minimalist" },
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
    <div className="designers-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">
              <i className="fas fa-user-tie text-primary me-3"></i>
              Professional Designers
            </h1>
            <p className="lead text-muted animate-fade-in">
              Connect with expert interior designers to transform your space
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="row mb-4">
          <div className="col-lg-6 mb-3">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} placeholder="Search designers..." />
          </div>
          <div className="col-lg-3 mb-3">
            <select
              className="form-select"
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
            >
              {specializations.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-lg-3 mb-3">
            <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="rating">Sort by Rating</option>
              <option value="experience">Sort by Experience</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="row mb-4">
          <div className="col-12">
            <h5 className="text-muted">
              Showing {filteredDesigners.length} designer{filteredDesigners.length !== 1 ? "s" : ""}
            </h5>
          </div>
        </div>

        {/* Designers Grid */}
        {filteredDesigners.length > 0 ? (
          <div className="row">
            {filteredDesigners.map((designer, index) => (
              <div key={designer.id} className="col-lg-4 col-md-6 mb-4">
                <div className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="designer-card card border-0 shadow-sm h-100 animate-hover-lift">
                    <div className="card-body text-center p-4">
                      <div className="designer-avatar mb-3">
                        <img
                          src={designer.image || `/placeholder.svg?height=150&width=150&query=${designer.name}`}
                          alt={designer.name}
                          className="rounded-circle img-fluid"
                          style={{ width: "120px", height: "120px", objectFit: "cover" }}
                        />
                      </div>

                      <h5 className="card-title fw-bold mb-2">{designer.name}</h5>

                      <div className="designer-meta mb-3">
                        <div className="rating mb-2">
                          <span className="stars text-warning me-1">{generateStars(designer.rating)}</span>
                          <span className="text-muted">({designer.reviewsCount} reviews)</span>
                        </div>
                        <p className="text-muted mb-1">
                          <i className="fas fa-clock me-2"></i>
                          {designer.experience} experience
                        </p>
                        <p className="text-muted mb-1">
                          <i className="fas fa-map-marker-alt me-2"></i>
                          {designer.location}
                        </p>
                        <p className="text-primary fw-bold">
                          <i className="fas fa-rupee-sign me-2"></i>
                          {designer.rate}
                        </p>
                      </div>

                      <div className="specializations mb-3">
                        {designer.specialization.slice(0, 3).map((spec, idx) => (
                          <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                            {spec}
                          </span>
                        ))}
                      </div>

                      <p className="card-text text-muted small mb-3">{designer.description?.substring(0, 120)}...</p>

                      <div className="designer-stats row text-center mb-3">
                        <div className="col-6">
                          <div className="stat-number fw-bold text-primary">{designer.completedProjects}</div>
                          <div className="stat-label small text-muted">Projects</div>
                        </div>
                        <div className="col-6">
                          <div className="stat-number fw-bold text-primary">{designer.portfolio?.length || 0}</div>
                          <div className="stat-label small text-muted">Portfolio</div>
                        </div>
                      </div>
                    </div>

                    <div className="card-footer bg-transparent border-0 p-4 pt-0">
                      <div className="d-grid gap-2">
                        <button className="btn btn-primary">
                          <i className="fas fa-eye me-2"></i>
                          View Profile
                        </button>
                        <button className="btn btn-outline-primary">
                          <i className="fas fa-envelope me-2"></i>
                          Contact Designer
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <i className="fas fa-search fa-3x text-muted mb-3"></i>
            <h4>No designers found</h4>
            <p className="text-muted">Try adjusting your search or filters</p>
          </div>
        )}

        {/* How It Works Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="how-it-works bg-light p-5 rounded-3">
              <h3 className="text-center fw-bold mb-5">How It Works</h3>
              <div className="row">
                <div className="col-md-3 text-center mb-4">
                  <div
                    className="step-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="fas fa-search fa-2x"></i>
                  </div>
                  <h5 className="fw-bold">1. Browse Designers</h5>
                  <p className="text-muted">Explore our curated list of professional interior designers</p>
                </div>
                <div className="col-md-3 text-center mb-4">
                  <div
                    className="step-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="fas fa-comments fa-2x"></i>
                  </div>
                  <h5 className="fw-bold">2. Connect & Discuss</h5>
                  <p className="text-muted">Contact designers and discuss your project requirements</p>
                </div>
                <div className="col-md-3 text-center mb-4">
                  <div
                    className="step-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="fas fa-handshake fa-2x"></i>
                  </div>
                  <h5 className="fw-bold">3. Hire & Collaborate</h5>
                  <p className="text-muted">Hire your preferred designer and start your project</p>
                </div>
                <div className="col-md-3 text-center mb-4">
                  <div
                    className="step-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="fas fa-home fa-2x"></i>
                  </div>
                  <h5 className="fw-bold">4. Transform Space</h5>
                  <p className="text-muted">Watch your dream home come to life with expert guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Designers
