import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./ProductSlice";
import { addItem, removeItem } from "./slice";

export default function ProductList() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const products = useSelector((state) => state.product?.items ?? []);
  const cartItems = useSelector((state) => state.cart?.items ?? []);

  return (
    <>
      <div
        className="product-list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
          justifyContent: "center",
          padding: "1rem",
        }}
      >
        {products.map((product) => {
          const qty = cartItems.filter((it) => it.id === product.id).length;
          return (
            <div className="item-card" key={product.id}>
              <div className="item-image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="item-info">
                <h3 className="item-title">
                  {product.title.length < 50
                    ? product.title
                    : product.title.substring(0, 50) + "..."}
                </h3>
                <p className="item-description">
                  {product.description.length < 100
                    ? product.description
                    : product.description.substring(0, 100) + "..."}
                </p>
                <p className="item-price">${product.price}</p>

                <button
                  className="add-to-cart"
                  onClick={() => dispatch(addItem(product))}
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => dispatch(removeItem(product.id))}
                  disabled={qty === 0}
                >
                  Remove
                </button>

                {qty > 0 && <div>In cart: {qty}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
