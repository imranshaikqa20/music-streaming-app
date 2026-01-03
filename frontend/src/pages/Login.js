import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/users/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE 👉", res.data);

      // backend returns User object
      localStorage.setItem("authUser", JSON.stringify(res.data));

      navigate("/search", { replace: true });
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.logo}>Music App</h1>
        <p style={styles.subtitle}>Log in to your account</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            LOG IN
          </button>
        </form>

        {/* SIGN UP LINK */}
        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <Link to="/register" style={styles.signupLink}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

/* =====================
   UI STYLES ONLY
   ===================== */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #121212, #000)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "360px",
    padding: "40px",
    backgroundColor: "#121212",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
    textAlign: "center",
  },

  logo: {
    color: "#1DB954",
    fontSize: "34px",
    fontWeight: "bold",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#b3b3b3",
    marginBottom: "25px",
    fontSize: "14px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  input: {
    height: "42px",
    padding: "0 12px",
    borderRadius: "6px",
    border: "1px solid #333",
    backgroundColor: "#181818",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    height: "44px",
    marginTop: "10px",
    borderRadius: "30px",
    border: "none",
    backgroundColor: "#1DB954",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "14px",
  },

  signupText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#b3b3b3",
  },

  signupLink: {
    color: "#1DB954",
    fontWeight: "bold",
    textDecoration: "none",
  },

  error: {
    backgroundColor: "#2a0000",
    color: "#ff4d4f",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "13px",
    marginBottom: "15px",
  },
};
