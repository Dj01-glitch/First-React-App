import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./checkout.css";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { total, method, user } = location.state || {};

  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success

  useEffect(() => {
    if (!total) {
      navigate("/payment");
    } else {
      // Simulate loading
      setTimeout(() => {
        setLoading(false);
        setStep(2);
      }, 1500);
    }
  }, [total, navigate]);

  const handleCompletePayment = () => {
    setStep(3); // Show success animation
    setTimeout(() => {
      alert("Payment Successful!");
      navigate("/");
    }, 2000);
  };

  if (loading) {
    return (
      <div className="checkout-container">
        <div className="checkout-box loader-box">
          <div className="spinner"></div>
          <h3>Initializing Secure Checkout...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-box">
        {/* Progress Bar */}
        <div className="progress-bar">
          <div className={`step ${step >= 1 ? "active" : ""}`}>1</div>
          <div className={`line ${step >= 2 ? "active" : ""}`}></div>
          <div className={`step ${step >= 2 ? "active" : ""}`}>2</div>
          <div className={`line ${step >= 3 ? "active" : ""}`}></div>
          <div className={`step ${step >= 3 ? "active" : ""}`}>3</div>
        </div>

        {/* Step 2: Payment */}
        {step === 2 && (
          <>
            <div className="checkout-header">
              <h2>Secure Payment</h2>
              <p>My Store</p>
            </div>

            <div className="checkout-summary">
              <p>
                Amount: <strong>₹{total?.toLocaleString()}</strong>
              </p>
              <p>
                Method: <strong>{method?.toUpperCase()}</strong>
              </p>
              <p>
                Name: <strong>{user?.name || "Guest"}</strong>
              </p>
            </div>

            {method === "card" && (
              <div className="checkout-form">
                <input type="text" placeholder="Card Number (16 digits)" />
                <input type="text" placeholder="Name on Card" />
                <div className="checkout-row">
                  <input type="text" placeholder="MM/YY" />
                  <input type="text" placeholder="CVV" />
                </div>
              </div>
            )}

            {method === "upi" && (
              <div className="checkout-form">
                <input type="text" placeholder="Enter UPI ID (e.g., user@upi)" />
              </div>
            )}

            {method === "phonepe" && (
              <div className="checkout-form">
                <p>Open PhonePe on your mobile and approve the payment request.</p>
              </div>
            )}

            <button className="checkout-pay-button" onClick={handleCompletePayment}>
              Pay ₹{total?.toLocaleString()}
            </button>
            <button className="checkout-cancel-button" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </>
        )}

        {/* Step 3: Success Animation */}
        {step === 3 && (
          <div className="success-screen">
            <div className="checkmark">
              <div className="checkmark-circle"></div>
              <div className="checkmark-stem"></div>
              <div className="checkmark-kick"></div>
            </div>
            <h3>Payment Successful!</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
