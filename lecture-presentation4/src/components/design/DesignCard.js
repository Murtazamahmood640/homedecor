import { formatPrice, generateStars } from "../../utils/helpers"

function DesignCard({ design }) {
  return (
    <div className="design-card h-100 animate-hover-lift">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-img-container position-relative overflow-hidden">
          <img
            src={design.images?.[0] || `/placeholder.svg?height=300&width=400&query=${design.title}`}
            alt={design.title}
            className="card-img-top design-image"
          />
          <div className="card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
            <button className="btn btn-light btn-sm rounded-pill">
              <i className="fas fa-eye me-2"></i>
              View Details
            </button>
          </div>
          <div className="design-badge position-absolute top-0 end-0 m-3">
            <span className="badge bg-primary">{design.style}</span>
          </div>
        </div>

        <div className="card-body d-flex flex-column">
          <div className="mb-2">
            <span className="badge bg-light text-dark me-2">
              <i className="fas fa-home me-1"></i>
              {design.category?.replace("-", " ")}
            </span>
          </div>

          <h5 className="card-title fw-bold mb-2">{design.title}</h5>

          <p className="card-text text-muted flex-grow-1">{design.description?.substring(0, 100)}...</p>

          <div className="design-meta">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div className="rating">
                <span className="stars text-warning me-1">{generateStars(design.rating)}</span>
                <small className="text-muted">({design.reviews})</small>
              </div>
              <div className="cost fw-bold text-primary">{formatPrice(design.cost)}</div>
            </div>

            {design.features && (
              <div className="features">
                <small className="text-muted">
                  <i className="fas fa-check-circle me-1"></i>
                  {design.features.slice(0, 2).join(", ")}
                </small>
              </div>
            )}
          </div>
        </div>

        <div className="card-footer bg-transparent border-0 pt-0">
          <button className="btn btn-primary w-100">
            <i className="fas fa-info-circle me-2"></i>
            View Design Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default DesignCard
