import React from "react";
import { Link } from "react-router";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to MyShop</h1>
        <p>
          Discover amazing products at unbeatable prices. Your one-stop
          destination for quality shopping!
        </p>
        <Link to="/products" className="cta-button">
          Start Shopping
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          marginTop: "2rem",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🚚</div>
          <h3 style={{ marginBottom: "0.5rem", color: "#667eea" }}>
            Free Shipping
          </h3>
          <p style={{ color: "#666" }}>On orders over $50</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💳</div>
          <h3 style={{ marginBottom: "0.5rem", color: "#667eea" }}>
            Secure Payment
          </h3>
          <p style={{ color: "#666" }}>100% secure transactions</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔄</div>
          <h3 style={{ marginBottom: "0.5rem", color: "#667eea" }}>
            Easy Returns
          </h3>
          <p style={{ color: "#666" }}>30-day return policy</p>
        </div>
      </div>
    </div>
  );
}
