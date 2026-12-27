
import React, { useState } from "react";
import { supabase } from "./supabase";

export default function Auth({ onAuth, onCancel }) {
  const [isSignup, setIsSignup] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  const handleEmailAuth = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (isSignup) {
        const cleanName = fullName.trim();

        if (!cleanName) {
          throw new Error("Please enter your full name.");
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: cleanName,
              name: cleanName,
              display_name: cleanName,
            },
          },
        });

        if (error) throw error;

        if (data.session && data.user) {
          onAuth?.(data.user);
        } else {
          setMessage(
            "Your account has been created! Please confirm your email, then log in."
          );
          setIsSignup(false);
        }
      } else {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (error) throw error;

        if (!data.user) {
          throw new Error("Login succeeded, but your account details could not be loaded.");
        }

        onAuth?.(data.user);
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginBottom: "14px",
    border: "1px solid #dbe3ef",
    borderRadius: "9px",
    fontSize: "14px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "9px",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "14px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f6fc",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#fff",
          padding: "30px",
          borderRadius: "18px",
          boxShadow: "0 10px 35px rgba(20,50,100,0.10)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1557c0",
            marginBottom: "8px",
          }}
        >
          MENNOM STUDYHUB
        </h2>

        <h3 style={{ textAlign: "center", color: "#172554" }}>
          {isSignup ? "Create Your Account" : "Welcome Back"}
        </h3>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            fontSize: "14px",
            marginBottom: "22px",
          }}
        >
          {isSignup
            ? "Join MENNOM STUDYHUB and start learning."
            : "Log in to continue your learning journey."}
        </p>

        {error && (
          <p
            style={{
              background: "#fef2f2",
              color: "#b91c1c",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          >
            {error}
          </p>
        )}

        {message && (
          <p
            style={{
              background: "#ecfdf5",
              color: "#047857",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          >
            {message}
          </p>
        )}

        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          style={{
            ...buttonStyle,
            background: "#fff",
            border: "1px solid #dbe3ef",
            color: "#263449",
            marginBottom: "20px",
            opacity: loading ? 0.7 : 1,
          }}
        >
          <strong style={{ marginRight: "10px" }}>G</strong>
          Continue with Google
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            color: "#94a3b8",
            fontSize: "12px",
            marginBottom: "20px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }} />
          OR
          <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }} />
        </div>

        <form onSubmit={handleEmailAuth}>
          {isSignup && (
            <input
              style={inputStyle}
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />
          )}

          <input
            style={inputStyle}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <input
            style={inputStyle}
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...buttonStyle,
              background: "#1557c0",
              color: "#fff",
              border: "none",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading
              ? "Please wait..."
              : isSignup
              ? "Create Account"
              : "Log In"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "22px",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          {isSignup
            ? "Already have an account? "
            : "Don't have an account? "}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              setMessage("");
            }}
            style={{
              border: "none",
              background: "none",
              color: "#1557c0",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            {isSignup ? "Log In" : "Sign Up"}
          </button>
        </p>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              ...buttonStyle,
              marginTop: "12px",
              background: "transparent",
              color: "#64748b",
              border: "none",
            }}
          >
            Back to Home
          </button>
        )}
      </div>
    </div>
  );
}
