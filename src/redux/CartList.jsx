import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearItem, addItem } from "./slice";
import { useNavigate } from "react-router";

export default function CartList() {
  const [placing, setPlacing] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart?.items ?? []);

  // group items to compute quantities per product
  const grouped = cartItems.reduce((acc, it) => {
    if (!acc[it.id]) acc[it.id] = { ...it, qty: 0 };
    acc[it.id].qty += 1;
    return acc;
  }, {});
  const items = Object.values(grouped);

  const handleQtyChange = (item, value) => {
    const parsed = parseInt(value || "0", 10);
    const newQty = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    const diff = newQty - item.qty;
    if (diff === 0) return;
    if (diff > 0) {
      for (let i = 0; i < diff; i++) dispatch(addItem(item));
    } else {
      for (let i = 0; i < -diff; i++) dispatch(removeItem(item.id));
    }
  };

  const handleRemoveAll = (itemId) => {
    const item = items.find((it) => it.id === itemId);
    if (item) {
      for (let i = 0; i < item.qty; i++) {
        dispatch(removeItem(itemId));
      }
    }
  };

  const applyCoupon = () => {
    const validCoupons = {
      SAVE10: 10,
      SAVE20: 20,
      WELCOME15: 15,
      NEWYEAR25: 25,
    };

    if (validCoupons[couponCode.toUpperCase()]) {
      setDiscount(validCoupons[couponCode.toUpperCase()]);
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code");
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setCouponCode("");
    setCouponApplied(false);
  };

  const totalUnits = items.reduce((t, it) => t + it.qty, 0);
  const subtotal = items.reduce((t, it) => t + it.price * it.qty, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const discountAmount = (subtotal * discount) / 100;
  const tax = (subtotal - discountAmount) * 0.08; // 8% tax
  const totalPrice = subtotal - discountAmount + shipping + tax;

  const placeOrder = async () => {
    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    setPlacing(true);
    try {
      // simulate processing delay
      await new Promise((res) => setTimeout(res, 1000));

      // clear cart in redux and localStorage
      dispatch(clearItem());
      localStorage.removeItem("cartItems");

      alert(
        `Order placed successfully! 🎉\nTotal: $${totalPrice.toFixed(
          2
        )}\nYou saved: $${discountAmount.toFixed(2)}`
      );
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <div>
          <h1>Shopping Cart</h1>
          <p
            style={{
              color: "var(--gray)",
              marginTop: "0.5rem",
              fontSize: "1rem",
            }}
          >
            {totalUnits} {totalUnits === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        {items.length > 0 && (
          <button
            className="clear-btn"
            onClick={() => {
              if (window.confirm("Are you sure you want to clear your cart?")) {
                dispatch(clearItem());
                localStorage.removeItem("cartItems");
                removeCoupon();
              }
            }}
          >
            🗑️ Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🛒</div>
          <h2
            style={{
              background:
                "linear-gradient(135deg, var(--primary-start) 0%, var(--primary-end) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "1rem",
              fontSize: "2rem",
            }}
          >
            Your cart is empty
          </h2>
          <p style={{ marginBottom: "2rem" }}>
            Looks like you haven't added anything yet
          </p>
          <button className="cta-button" onClick={() => navigate("/products")}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content-grid">
          {/* Left Side - Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-left">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="cart-item-details">
                      <h3>{item.title}</h3>
                      <p
                        style={{
                          textTransform: "capitalize",
                          color: "var(--primary-start)",
                          fontSize: "0.9rem",
                          fontWeight: "600",
                        }}
                      >
                        {item.category}
                      </p>
                      <p
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: "700",
                          marginTop: "0.5rem",
                        }}
                      >
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <div className="quantity-controls">
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(removeItem(item.id))}
                        disabled={placing}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={item.qty}
                        disabled={placing}
                        onChange={(e) => handleQtyChange(item, e.target.value)}
                        className="quantity-input"
                      />
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(addItem(item))}
                        disabled={placing}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-actions">
                      <div className="line-total">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => {
                          if (
                            window.confirm(
                              `Remove all ${item.qty} ${item.title} from cart?`
                            )
                          ) {
                            handleRemoveAll(item.id);
                          }
                        }}
                        disabled={placing}
                      >
                        🗑️ Remove All
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommended Products Section */}
            <div className="recommended-section">
              <h3
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary-start) 0%, var(--primary-end) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  marginBottom: "1rem",
                }}
              >
                💡 You might also like
              </h3>
              <p style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
                Continue shopping to discover more amazing products!
              </p>
              <button
                className="continue-shopping-btn"
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </button>
            </div>
          </div>

          {/* Right Side - Order Summary */}
          <div className="order-summary-section">
            <div className="order-summary">
              <h2
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary-start) 0%, var(--primary-end) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  marginBottom: "1.5rem",
                  fontSize: "1.8rem",
                }}
              >
                Order Summary
              </h2>

              <div className="summary-row">
                <span>Subtotal ({totalUnits} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="summary-row discount-row">
                  <span>
                    Discount ({discount}%)
                    <button
                      className="remove-coupon-btn"
                      onClick={removeCoupon}
                      title="Remove coupon"
                    >
                      ✕
                    </button>
                  </span>
                  <span className="discount-amount">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="summary-row">
                <span>
                  Shipping
                  {shipping === 0 && <span className="free-badge">FREE</span>}
                </span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {subtotal < 50 && subtotal > 0 && (
                <div className="shipping-info">
                  💰 Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
                </div>
              )}

              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="summary-row total-row">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              {/* Coupon Section */}
              {!couponApplied ? (
                <div className="coupon-section">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="coupon-input"
                  />
                  <button className="apply-coupon-btn" onClick={applyCoupon}>
                    Apply
                  </button>
                </div>
              ) : (
                <div className="coupon-applied">
                  ✅ Coupon "{couponCode.toUpperCase()}" applied!
                </div>
              )}

              <div className="available-coupons">
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--gray)",
                    marginBottom: "0.5rem",
                  }}
                >
                  💳 Available coupons:
                </p>
                <div className="coupon-chips">
                  <span className="coupon-chip">SAVE10</span>
                  <span className="coupon-chip">SAVE20</span>
                  <span className="coupon-chip">WELCOME15</span>
                  <span className="coupon-chip">NEWYEAR25</span>
                </div>
              </div>

              <button
                onClick={placeOrder}
                disabled={placing || items.length === 0}
                className="place-order-btn"
              >
                {placing ? "Processing... 🔄" : "Proceed to Checkout 🎉"}
              </button>

              <div className="security-badges">
                <div className="security-item">🔒 Secure Checkout</div>
                <div className="security-item">💳 Safe Payment</div>
                <div className="security-item">🚚 Fast Delivery</div>
              </div>
            </div>

            {/* Savings Summary */}
            {discount > 0 && (
              <div className="savings-card">
                <h4>🎉 You're Saving!</h4>
                <p className="savings-amount">${discountAmount.toFixed(2)}</p>
                <p style={{ fontSize: "0.85rem", color: "var(--gray)" }}>
                  with {couponCode.toUpperCase()} coupon
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
