"use client"

import { useState } from "react"

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "general",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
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
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        inquiryType: "general",
      })
    }, 2000)
  }

  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Visit Us",
      details: ["123 Design Street", "Bandra West, Mumbai", "Maharashtra 400050"],
    },
    {
      icon: "fas fa-phone",
      title: "Call Us",
      details: ["+91-9876543210", "+91-9876543211", "Mon-Sat: 9AM-7PM"],
    },
    {
      icon: "fas fa-envelope",
      title: "Email Us",
      details: ["info@homestyler.com", "support@homestyler.com", "careers@homestyler.com"],
    },
    {
      icon: "fas fa-clock",
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 7PM", "Saturday: 10AM - 6PM", "Sunday: Closed"],
    },
  ]

  const offices = [
    {
      city: "Mumbai",
      address: "123 Design Street, Bandra West",
      phone: "+91-9876543210",
      email: "mumbai@homestyler.com",
    },
    {
      city: "Delhi",
      address: "456 Interior Avenue, Connaught Place",
      phone: "+91-9876543211",
      email: "delhi@homestyler.com",
    },
    {
      city: "Bangalore",
      address: "789 Decor Road, Koramangala",
      phone: "+91-9876543212",
      email: "bangalore@homestyler.com",
    },
  ]

  return (
    <div className="contact-page py-5">
      <div className="container">
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3 animate-fade-in">
              <i className="fas fa-envelope text-primary me-3"></i>
              Contact Us
            </h1>
            <p className="lead text-muted animate-fade-in">Get in touch with our team - we'd love to hear from you</p>
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="row mb-5">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div
                className="contact-info-card card border-0 shadow-sm h-100 animate-hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body text-center p-4">
                  <div
                    className="icon-wrapper bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className={`${info.icon} fa-lg`}></i>
                  </div>
                  <h5 className="fw-bold mb-3">{info.title}</h5>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted mb-1 small">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row">
          {/* Contact Form */}
          <div className="col-lg-8 mb-5">
            <div className="contact-form-section">
              <h2 className="fw-bold mb-4">Send us a Message</h2>

              {submitStatus === "success" && (
                <div className="alert alert-success animate-fade-in" role="alert">
                  <i className="fas fa-check-circle me-2"></i>
                  Thank you for your message! We'll get back to you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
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
                      value={formData.name}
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
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="phone" className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="inquiryType" className="form-label fw-semibold">
                      Inquiry Type
                    </label>
                    <select
                      className="form-select"
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                    >
                      <option value="general">General Inquiry</option>
                      <option value="design">Design Consultation</option>
                      <option value="product">Product Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="career">Career Opportunities</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label fw-semibold">
                    Subject *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter message subject"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-semibold">
                    Message *
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane me-2"></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Contact & FAQ */}
          <div className="col-lg-4">
            {/* Quick Contact */}
            <div className="quick-contact-section mb-4">
              <h4 className="fw-bold mb-3">Quick Contact</h4>
              <div className="quick-contact-options">
                <a href="tel:+919876543210" className="btn btn-outline-primary w-100 mb-2">
                  <i className="fas fa-phone me-2"></i>
                  Call Now: +91-9876543210
                </a>
                <a href="mailto:info@homestyler.com" className="btn btn-outline-primary w-100 mb-2">
                  <i className="fas fa-envelope me-2"></i>
                  Email: info@homestyler.com
                </a>
                <a href="#" className="btn btn-outline-success w-100 mb-2">
                  <i className="fab fa-whatsapp me-2"></i>
                  WhatsApp Chat
                </a>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="faq-section">
              <h4 className="fw-bold mb-3">Frequently Asked</h4>
              <div className="accordion" id="faqAccordion">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq1"
                    >
                      How do I book a designer consultation?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      You can book a consultation by visiting our Designers page and clicking "Contact Designer" on any
                      profile.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq2"
                    >
                      What are your delivery timelines?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Delivery timelines vary by product and location. Most items are delivered within 7-14 business
                      days.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq3"
                    >
                      Do you offer installation services?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Yes, we provide professional installation services for furniture and fixtures at an additional
                      cost.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="text-center fw-bold mb-5">Our Offices</h2>
            <div className="row">
              {offices.map((office, index) => (
                <div key={index} className="col-lg-4 mb-4">
                  <div className="office-card card border-0 shadow-sm animate-hover-lift">
                    <div className="card-body p-4">
                      <h5 className="fw-bold text-primary mb-3">
                        <i className="fas fa-building me-2"></i>
                        {office.city} Office
                      </h5>
                      <p className="text-muted mb-2">
                        <i className="fas fa-map-marker-alt me-2"></i>
                        {office.address}
                      </p>
                      <p className="text-muted mb-2">
                        <i className="fas fa-phone me-2"></i>
                        {office.phone}
                      </p>
                      <p className="text-muted mb-0">
                        <i className="fas fa-envelope me-2"></i>
                        {office.email}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="map-section bg-light p-4 rounded-3">
              <h4 className="fw-bold mb-3 text-center">Find Us on Map</h4>
              <div
                className="map-placeholder bg-white rounded-3 d-flex align-items-center justify-content-center"
                style={{ height: "300px" }}
              >
                <div className="text-center text-muted">
                  <i className="fas fa-map fa-3x mb-3"></i>
                  <p>Interactive map would be integrated here</p>
                  <small>Google Maps integration for office locations</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
