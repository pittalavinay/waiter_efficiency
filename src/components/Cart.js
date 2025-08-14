import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart({ cart, removeFromCart }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section" aria-label="Cart">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <article
                key={`${item.id}-${item.table}`}
                className="cart-item"
                tabIndex={0}
                aria-label={`${item.name}, quantity ${item.quantity}, table number ${item.table}`}
              >
                <img src={item.image} alt={item.name} className="cart-image" />
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>Table No: {item.table}</p>  {/* Added table no here */}
                  <p className="cart-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p>Quantity: {item.quantity}</p>
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item)}
                    aria-label={`Remove one ${item.name}`}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <footer className="cart-footer" aria-live="polite">
            <p>
              Total: <strong>${totalPrice.toFixed(2)}</strong>
            </p>
          </footer>
        </>
      )}

      <Link to="/">Back to Home</Link>
    </section>
  );
}

export default Cart;
