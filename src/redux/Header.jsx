import React from "react";
import NavBar from "./Navbar.jsx";
import { Route, Routes } from "react-router";
import Home from "./Home.jsx";
import ProductList from "./Product.jsx";
import Contacts from "./Contacts.jsx";
import CartList from "./CartList.jsx";

export default function Header() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/cartList" element={<CartList />} />
      </Routes>
    </>
  );
}
