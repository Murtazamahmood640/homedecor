"use client"

import { useState } from "react"

function Feedback() {
  const [feedbackData, setFeedbackData] = useState({
    name: "",
    email: "",
    rating: 5,
    category: "general",
    title: "",
    feedback: "",
    recommend: "yes",
    improvements: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFeedbackData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus("success")
      setIsSubmitting(false)
      setFeedbackData({
        name: "",
        email: "",
        rating: 5,
        category: "general",
        title: "",
        feedback: "",
        recommend: "yes",
        improvements: "",
      })
    }, 2000)
  }

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      rating: 5,
      comment:
        "HomeStyler transformed our living room beautifully! The designer was professional and the products were top quality.",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      rating: 5,
      comment:
        "Excellent service and amazing designs. Our kitchen renovation exceeded all expectations. Highly recommended!",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Sneha Patel",
      location: "Bangalore",
      rating: 4,
      comment: "Great platform with wonderful design ideas. The delivery was prompt and the quality is excellent.",
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i key={index} className={`fas fa-star ${index < rating ? "text-warning" : "text-muted"}`}></i>
    ))
  }

  return (
    <div className="feedback-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">
              <i className="fas fa-comment text-primary me-3"></i>
              Your Feedback Matters
            </h1>
            <p className="lead text-muted animate-fade-in">
              Help us improve by sharing your experience with HomeStyler
            </p>
          </div>
        </div>

        <div className="row">
          {/* Feedback Form */}
          <div className="col-lg-8 mb-5">
            <div className="feedback-form-section">
              <h2 className="fw-bold mb-4">Share Your Experience</h2>

              {submitStatus === "success" && (
                <div className="alert alert-success animate-fade-in" role="alert">
                  <i className="fas fa-check-circle me-2"></i>
                  Thank you for your valuable feedback! We appreciate your input.
                </div>
              )}

              <form onSubmit={handleSubmit} className="feedback-form">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label fw-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={feedbackData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={feedbackData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="rating" className="form-label fw-semibold">
                      Overall Rating *
                    </label>
                    <select
                      className="form-select"
                      id="rating"
                      name="rating"
                      value={feedbackData.rating}
                      onChange={handleInputChange}
                      required
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ Excellent (5 stars)</option>
                      <option value={4}>⭐⭐⭐⭐ Very Good (4 stars)</option>
                      <option value={3}>⭐⭐⭐ Good (3 stars)</option>
                      <option value={2}>⭐⭐ Fair (2 stars)</option>
                      <option value={1}>⭐ Poor (1 star)</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="category" className="form-label fw-semibold">
                      Feedback Category
                    </label>
                    <select
                      className="form-select"
                      id="category"
                      name="category"
                      value={feedbackData.category}
                      onChange={handleInputChange}
                    >
                      <option value="general">General Experience</option>
                      <option value="design">Design Quality</option>
                      <option value="product">Product Quality</option>
                      <option value="service">Customer Service</option>
                      <option value="delivery">Delivery Experience</option>
                      <option value="website">Website Usability</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="title" className="form-label fw-semibold">
                    Feedback Title *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={feedbackData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="Brief title for your feedback"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="feedback" className="form-label fw-semibold">
                    Your Feedback *
                  </label>
                  <textarea
                    className="form-control"
                    id="feedback"
                    name="feedback"
                    rows="4"
                    value={feedbackData.feedback}
                    onChange={handleInputChange}
                    required
                    placeholder="Please share your detailed feedback..."
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Would you recommend HomeStyler to others?</label>
                  <div className="mt-2">
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="recommend"
                        id="recommend-yes"
                        value="yes"
                        checked={feedbackData.recommend === "yes"}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="recommend-yes">
                        <i className="fas fa-thumbs-up text-success me-1"></i>
                        Yes, definitely
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="recommend"
                        id="recommend-maybe"
                        value="maybe"
                        checked={feedbackData.recommend === "maybe"}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="recommend-maybe">
                        <i className="fas fa-meh text-warning me-1"></i>
                        Maybe
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="recommend"
                        id="recommend-no"
                        value="no"
                        checked={feedbackData.recommend === "no"}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="recommend-no">
                        <i className="fas fa-thumbs-down text-danger me-1"></i>
                        No
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="improvements" className="form-label fw-semibold">
                    Suggestions for Improvement
                  </label>
                  <textarea
                    className="form-control"
                    id="improvements"
                    name="improvements"
                    rows="3"
                    value={feedbackData.improvements}
                    onChange={handleInputChange}
                    placeholder="How can we improve our services? (Optional)"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane me-2"></i>
                      Submit Feedback
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Why Feedback Matters */}
            <div className="feedback-importance mb-4">
              <h4 className="fw-bold mb-3">Why Your Feedback Matters</h4>
              <div className="importance-points">
                <div className="point mb-3">
                  <i className="fas fa-lightbulb text-warning me-2"></i>
                  <span>Helps us improve our services</span>
                </div>
                <div className="point mb-3">
                  <i className="fas fa-users text-primary me-2"></i>
                  <span>Guides other customers</span>
                </div>
                <div className="point mb-3">
                  <i className="fas fa-chart-line text-success me-2"></i>
                  <span>Drives innovation and growth</span>
                </div>
                <div className="point mb-3">
                  <i className="fas fa-heart text-danger me-2"></i>
                  <span>Shows us what you love</span>
                </div>
              </div>
            </div>

            {/* Quick Rating */}
            <div className="quick-rating mb-4">
              <h5 className="fw-bold mb-3">Quick Rating</h5>
              <div className="rating-categories">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span>Design Quality</span>
                  <div className="stars">{renderStars(5)}</div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span>Customer Service</span>
                  <div className="stars">{renderStars(4)}</div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span>Product Quality</span>
                  <div className="stars">{renderStars(5)}</div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span>Delivery Experience</span>
                  <div className="stars">{renderStars(4)}</div>
                </div>
              </div>
            </div>

            {/* Contact for Issues */}
            <div className="contact-issues">
              <h5 className="fw-bold mb-3">Need Immediate Help?</h5>
              <p className="text-muted mb-3">If you're facing any issues, our support team is here to help.</p>
              <div className="d-grid gap-2">
                <a href="tel:+919876543210" className="btn btn-outline-primary btn-sm">
                  <i className="fas fa-phone me-2"></i>
                  Call Support
                </a>
                <a href="mailto:support@homestyler.com" className="btn btn-outline-primary btn-sm">
                  <i className="fas fa-envelope me-2"></i>
                  Email Support
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Testimonials */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="text-center fw-bold mb-5">What Our Customers Say</h2>
            <div className="row">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="col-lg-4 mb-4">
                  <div
                    className="testimonial-card card border-0 shadow-sm h-100 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="rounded-circle me-3"
                          style={{ width: "50px", height: "50px", objectFit: "cover" }}
                        />
                        <div>
                          <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                          <small className="text-muted">{testimonial.location}</small>
                        </div>
                      </div>
                      <div className="rating mb-2">{renderStars(testimonial.rating)}</div>
                      <p className="text-muted mb-0">"{testimonial.comment}"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feedback Stats */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="feedback-stats bg-light p-5 rounded-3">
              <h3 className="text-center fw-bold mb-4">Feedback Statistics</h3>
              <div className="row text-center">
                <div className="col-md-3 mb-3">
                  <div className="stat-number display-5 fw-bold text-primary">4.8</div>
                  <div className="stat-label text-muted">Average Rating</div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-number display-5 fw-bold text-primary">2,500+</div>
                  <div className="stat-label text-muted">Reviews Received</div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-number display-5 fw-bold text-primary">95%</div>
                  <div className="stat-label text-muted">Satisfaction Rate</div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="stat-number display-5 fw-bold text-primary">98%</div>
                  <div className="stat-label text-muted">Would Recommend</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Feedback
