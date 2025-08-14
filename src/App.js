// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = async (item) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.table === item.table
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.table === item.table
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });

    // Call backend but don't wait
    try {
      await fetch("http://localhost:5000/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1,
          meal_id: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          table_no: item.table,
          quantity: 1,
        }),
      });
    } catch (err) {
      console.error("Failed to add to backend cart:", err);
    }
  };

  const removeFromCart = async (item) => {
    setCart((prev) => {
      return prev
        .map((i) =>
          i.id === item.id && i.table === item.table
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0);
    });

    // Call backend delete
    try {
      await fetch(`http://localhost:5000/cart/remove/${item.id}`, {
        method: "DELETE",
      });
    } catch (err) {
      console.error("Failed to remove from backend cart:", err);
    }
  };

  return (
    <Router>
      <Navbar cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)} />
      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} removeFromCart={removeFromCart} />}
        />
      </Routes>
    </Router>
  );
}
