import React, { useState } from "react";

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <div className="contacts-container">
      <div className="contacts-hero">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Our team is always here to help!</p>
      </div>

      <div className="contacts-grid">
        {/* Contact Form */}
        <div className="contact-form-card">
          <h2>Send Us a Message</h2>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>
            Fill out the form below and we'll get back to you within 24 hours.
          </p>

          {submitted ? (
            <div className="success-message">
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
              <h3>Thank you!</h3>
              <p>
                Your message has been sent successfully. We'll be in touch soon!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button type="submit" className="submit-btn">
                Send Message 📧
              </button>
            </form>
          )}
        </div>

        {/* Contact Information */}
        <div className="contact-info-section">
          <div className="info-card">
            <div className="info-icon">📧</div>
            <h3>Email Us</h3>
            <p>support@myshop.com</p>
            <p>sales@myshop.com</p>
            <small style={{ color: "#999" }}>We reply within 24 hours</small>
          </div>

          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Call Us</h3>
            <p>+1 (555) 123-4567</p>
            <p>+1 (555) 765-4321</p>
            <small style={{ color: "#999" }}>Mon-Fri: 9AM - 6PM EST</small>
          </div>

          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Visit Us</h3>
            <p>123 Shopping Street</p>
            <p>Commerce City, CC 12345</p>
            <small style={{ color: "#999" }}>United States</small>
          </div>

          <div className="info-card">
            <div className="info-icon">🕐</div>
            <h3>Business Hours</h3>
            <p>
              <strong>Mon - Fri:</strong> 9:00 AM - 6:00 PM
            </p>
            <p>
              <strong>Saturday:</strong> 10:00 AM - 4:00 PM
            </p>
            <p>
              <strong>Sunday:</strong> Closed
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>🚚 What is your shipping policy?</h4>
            <p>
              We offer free shipping on all orders over $50. Standard delivery
              takes 3-5 business days.
            </p>
          </div>
          <div className="faq-item">
            <h4>🔄 How do I return an item?</h4>
            <p>
              Items can be returned within 30 days of purchase. Contact us to
              initiate a return.
            </p>
          </div>
          <div className="faq-item">
            <h4>💳 What payment methods do you accept?</h4>
            <p>
              We accept all major credit cards, PayPal, and Apple Pay for secure
              transactions.
            </p>
          </div>
          <div className="faq-item">
            <h4>📦 Can I track my order?</h4>
            <p>
              Yes! You'll receive a tracking number via email once your order
              ships.
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Section */}
      <div className="social-section">
        <h2>Follow Us</h2>
        <p style={{ color: "#666", marginBottom: "1.5rem" }}>
          Stay connected and get the latest updates on new products and special
          offers
        </p>
        <div className="social-links">
          <a href="#" className="social-link facebook">
            <span>📘</span>
            <span>Facebook</span>
          </a>
          <a href="#" className="social-link instagram">
            <span>📷</span>
            <span>Instagram</span>
          </a>
          <a href="#" className="social-link twitter">
            <span>🐦</span>
            <span>Twitter</span>
          </a>
          <a href="#" className="social-link linkedin">
            <span>💼</span>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <h2>Find Us</h2>
        <div className="map-placeholder">
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🗺️</div>
          <p>123 Shopping Street, Commerce City, CC 12345</p>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            Interactive map integration coming soon
          </p>
        </div>
      </div>
    </div>
  );
}
