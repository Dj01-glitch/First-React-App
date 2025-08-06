import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";
import { auth, googleProvider} from "./firebase";
import "./auth.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userExists, setUserExists] = useState(false);
  const navigate = useNavigate();

  // Email/Password Signup
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup Successful! Now Login.");
      navigate("/login");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setUserExists(true);
      } else {
        alert(error.message);
      }
    }
  };

  // Google Auth
  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      alert("Signed in with Google!");
      navigate("/home"); // ✅ redirect to home
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="auth-container">
      <h2 className="auth-title">Signup</h2>

      {/* Email Signup */}
      <form className="auth-form" onSubmit={handleSignup}>
        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="auth-button" type="submit">
          Sign Up
        </button>
      </form>

      {/* User Exists Alert */}
      {userExists && (
        <div className="auth-alert">
          <p>User already exists. Please login.</p>
          <button
            className="auth-button secondary"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>
      )}

      {/* Social Auth */}
      <div className="social-auth">
        <button className="auth-button google" onClick={handleGoogleSignup}>
          Sign up with Google
        </button>
      </div>
    </div>
  );
}

export default Signup;
