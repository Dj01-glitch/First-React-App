import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./payment.css";

const Payment = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state?.auth?.user || null);
  const navigate = useNavigate();

  const [method, setMethod] = useState("card");
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handleProceedToCheckout = () => {
    navigate("/checkout", {
      state: {
        total,
        method,
        user,
      },
    });
  };

  return (
    <div className="payment-container">
      <h2 className="payment-title">Choose Payment Method</h2>
      <p className="payment-amount">Total: ₹{total.toLocaleString()}</p>

      <div className="payment-methods">
        {["card", "upi", "phonepe"].map((option) => (
          <label
            key={option}
            className={`payment-option ${method === option ? "active" : ""}`}
          >
            <input
              type="radio"
              value={option}
              checked={method === option}
              onChange={() => setMethod(option)}
            />
            {option === "card"
              ? "Credit/Debit Card"
              : option === "upi"
              ? "UPI"
              : "PhonePe"}
          </label>
        ))}
      </div>

      <button className="pay-now-button" onClick={handleProceedToCheckout}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
