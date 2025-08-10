import { Link } from "react-router-dom"

function About() {
  const teamMembers = [
    {
      name: "Arjun Patel",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300",
      description: "Visionary leader with 15+ years in interior design industry",
    },
    {
      name: "Priya Sharma",
      role: "Head of Design",
      image: "/placeholder.svg?height=300&width=300",
      description: "Award-winning designer specializing in contemporary interiors",
    },
    {
      name: "Rajesh Kumar",
      role: "Technology Director",
      image: "/placeholder.svg?height=300&width=300",
      description: "Tech expert bringing innovation to interior design",
    },
    {
      name: "Sneha Gupta",
      role: "Customer Success Manager",
      image: "/placeholder.svg?height=300&width=300",
      description: "Ensuring exceptional customer experience and satisfaction",
    },
  ]

  const milestones = [
    {
      year: "2020",
      title: "Company Founded",
      description: "HomeStyler was born with a vision to democratize interior design",
    },
    { year: "2021", title: "1000+ Designs", description: "Reached our first milestone of 1000 curated designs" },
    { year: "2022", title: "50+ Designers", description: "Built a network of 50+ professional designers across India" },
    { year: "2023", title: "10K+ Customers", description: "Served over 10,000 happy customers nationwide" },
    { year: "2024", title: "Award Winner", description: "Won 'Best Interior Design Platform' award" },
  ]

  return (
    <div className="about-page py-5">
      <div className="container">
        {/* Hero Section */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">About HomeStyler</h1>
            <p className="lead text-muted animate-fade-in">Transforming homes, one design at a time</p>
          </div>
        </div>

        {/* Our Story */}
        <div className="row mb-5 align-items-center">
          <div className="col-lg-6 mb-4">
            <div className="animate-slide-up">
              <h2 className="fw-bold mb-4">Our Story</h2>
              <p className="text-muted mb-3">
                HomeStyler was founded in 2020 with a simple yet powerful vision: to make beautiful interior design
                accessible to everyone. We believe that every home deserves to be a reflection of its owner's
                personality and lifestyle.
              </p>
              <p className="text-muted mb-3">
                What started as a small team of passionate designers has grown into India's leading interior design
                platform, connecting homeowners with professional designers and curating the finest collection of
                furniture and decor.
              </p>
              <p className="text-muted">
                Today, we're proud to have transformed thousands of homes across the country, making interior design
                more accessible, affordable, and enjoyable for everyone.
              </p>
            </div>
          </div>
          <div className="col-lg-6 mb-4">
            <div className="animate-float">
              <img src="/modern-office-interior.png" alt="Our Office" className="img-fluid rounded-3 shadow-lg" />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="row mb-5">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100 animate-hover-lift">
              <div className="card-body text-center p-4">
                <div
                  className="icon-wrapper bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fas fa-bullseye fa-2x"></i>
                </div>
                <h4 className="fw-bold mb-3">Our Mission</h4>
                <p className="text-muted">
                  To democratize interior design by making professional design services and premium products accessible
                  to every Indian household.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100 animate-hover-lift">
              <div className="card-body text-center p-4">
                <div
                  className="icon-wrapper bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fas fa-eye fa-2x"></i>
                </div>
                <h4 className="fw-bold mb-3">Our Vision</h4>
                <p className="text-muted">
                  To become India's most trusted interior design platform, transforming millions of homes into
                  beautiful, functional spaces.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100 animate-hover-lift">
              <div className="card-body text-center p-4">
                <div
                  className="icon-wrapper bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fas fa-heart fa-2x"></i>
                </div>
                <h4 className="fw-bold mb-3">Our Values</h4>
                <p className="text-muted">
                  Quality, Innovation, Customer-centricity, and Sustainability guide everything we do in our journey to
                  transform homes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="stats-section bg-primary text-white p-5 rounded-3">
              <div className="row text-center">
                <div className="col-md-3 mb-3">
                  <div className="stat-item">
                    <div className="stat-number display-4 fw-bold">10K+</div>
                    <div className="stat-label">Happy Customers</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-item">
                    <div className="stat-number display-4 fw-bold">500+</div>
                    <div className="stat-label">Design Ideas</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-item">
                    <div className="stat-number display-4 fw-bold">50+</div>
                    <div className="stat-label">Expert Designers</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-item">
                    <div className="stat-number display-4 fw-bold">1000+</div>
                    <div className="stat-label">Premium Products</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-5">
            <h2 className="fw-bold mb-3">Meet Our Team</h2>
            <p className="text-muted">The passionate people behind HomeStyler</p>
          </div>
          {teamMembers.map((member, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div className="team-card text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="team-image mb-3">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="rounded-circle img-fluid shadow"
                    style={{ width: "150px", height: "150px", objectFit: "cover" }}
                  />
                </div>
                <h5 className="fw-bold mb-1">{member.name}</h5>
                <p className="text-primary fw-semibold mb-2">{member.role}</p>
                <p className="text-muted small">{member.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center fw-bold mb-5">Our Journey</h2>
            <div className="timeline">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`timeline-item ${index % 2 === 0 ? "left" : "right"} animate-slide-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="timeline-content bg-white p-4 rounded-3 shadow-sm">
                    <div className="timeline-year bg-primary text-white px-3 py-1 rounded-pill d-inline-block mb-2">
                      {milestone.year}
                    </div>
                    <h5 className="fw-bold mb-2">{milestone.title}</h5>
                    <p className="text-muted mb-0">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="row">
          <div className="col-12 text-center">
            <div className="cta-section bg-light p-5 rounded-3">
              <h3 className="fw-bold mb-3">Ready to Transform Your Home?</h3>
              <p className="text-muted mb-4">
                Join thousands of satisfied customers who have transformed their homes with HomeStyler
              </p>
              <div className="cta-buttons">
                <Link to="/designs" className="btn btn-primary btn-lg me-3">
                  <i className="fas fa-palette me-2"></i>
                  Explore Designs
                </Link>
                <Link to="/designers" className="btn btn-outline-primary btn-lg">
                  <i className="fas fa-user-tie me-2"></i>
                  Find Designers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
