import { useState } from "react";
import "./Login.css";
import logo from "../../../assets/logo.png";

import Loader from "../../../components/common/Loader/Loader";
import { adminLogin } from "../../../services/auth.service";
import { useAuth } from "../../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      const res = await adminLogin(form);

      // 🔒 SAFE TOKEN EXTRACTION
      const token =
        res?.data?.token ||
        res?.data?.data?.token;

      if (!token) {
        throw new Error("Token missing");
      }

      // save token via context
      login(token);

      // redirect AFTER token saved
      window.location.replace("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || (err.response ? "Login failed" : "Cannot connect to server"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card">
        <div className="login-eyebrow">AYLISH • MANAGEMENT</div>
        <img className="login-brand" src={logo} alt="Aylish Salon"/><h2>Welcome back</h2>
        <p>Sign in to your salon management workspace.</p>

        {error && <div className="error-msg" role="alert">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email" autoComplete="username" required
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
          />

          <label htmlFor="admin-password">Password</label>
          <div className="login-password">
          <input
            id="admin-password" autoComplete="current-password" required
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button className="password-toggle" type="button" aria-pressed={showPassword} onClick={() => setShowPassword(v => !v)}>{showPassword ? "Hide" : "Show"}</button>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Sign in"}
          </button>
        </form>

        {loading && <Loader />}
        <div className="login-note">Authorized salon staff only</div>
      </div>
    </div>
  );
};

export default Login;
