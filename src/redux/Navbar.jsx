import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./ProductSlice.js";
import { Link } from "react-router";

export default function NavBar() {
  const dispatch = useDispatch();
  const cartValue = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  return (
    <>
      <header
        className="site-header"
        style={{
          sticky: "top",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <div className="logo">MyShop</div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/contacts">Contacts</Link>
        </nav>
        <div style={{ display: "flex", gap: "15px" }}>
          <Link to="/cartList">
            <div className="cart">
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{cartValue.length}</span>
            </div>
          </Link>
        </div>
      </header>
    </>
  );
}
