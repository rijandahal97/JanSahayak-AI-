import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, homePathFor } from "../AuthContext.jsx";
import { errorMessage } from "../api.js";
import Icon from "../components/Icon.jsx";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", wardNumber: "", address: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = mode === "login"
        ? await login(form.email, form.password)
        : await register(form.fullName, form.email, form.password, form.phone || null, form.wardNumber ? Number(form.wardNumber) : null, form.address || null);
      navigate(homePathFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const points = [
    "Report with a photo and exact location",
    "AI-assisted review, always verified by staff",
    "Follow status and the expected resolution time",
  ];

  return (
    <div className="login-wrap">
      <div className="login-left">
        <div className="logo white"><i className="inv">J</i><span>JanSahayak AI</span></div>
        <div>
          <h1>Report local problems.<br />Track every step.</h1>
          <p>A transparent way to report, verify, assign and resolve problems in your community.</p>
          <ul>
            {points.map((t) => (
              <li key={t}><span className="tick"><Icon name="check" size={18} color="#fff" stroke={2.5} /></span>{t}</li>
            ))}
          </ul>
        </div>
        <small>Final Year Project prototype | Itahari International College</small>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={submit}>
          <h2 className="big">{mode === "login" ? "Welcome back" : "Create your account"}</h2>
          <div className="slate lead">
            {mode === "login" ? "Log in to report and track your complaints." : "Register as a citizen to report problems."}
          </div>

          <div className="segment">
            <button type="button" className={mode === "login" ? "on" : ""} onClick={() => { setMode("login"); setError(""); }}>Log in</button>
            <button type="button" className={mode === "register" ? "on" : ""} onClick={() => { setMode("register"); setError(""); }}>Register</button>
          </div>

          {mode === "register" && (
            <div className="field">
              <label>Full name</label>
              <input className="input" placeholder="e.g. Rijan Dahal" value={form.fullName} onChange={set("fullName")} required />
            </div>
          )}
          <div className="field">
            <label>Email address</label>
            <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
          </div>
          {mode === "register" && (
            <div className="field">
              <label>Phone (optional)</label>
              <input className="input" placeholder="98XXXXXXXX" value={form.phone} onChange={set("phone")} />
            </div>
          )}
          {mode === "register" && (
            <div className="two-fields">
              <div className="field">
                <label>Ward number (optional)</label>
                <input className="input" type="number" min="1" max="100" placeholder="e.g. 4" value={form.wardNumber} onChange={set("wardNumber")} />
              </div>
              <div className="field">
                <label>Address (optional)</label>
                <input className="input" placeholder="Tole / street" value={form.address} onChange={set("address")} />
              </div>
            </div>
          )}
          <div className="field">
            <label>Password</label>
            <input className="input" type="password" placeholder={mode === "register" ? "At least 8 characters" : "Enter your password"}
                   value={form.password} onChange={set("password")} required minLength={mode === "register" ? 8 : 1} />
          </div>

          {mode === "login" && <p style={{ textAlign: "right", marginBottom: 16 }}><Link to="/forgot-password" style={{ color: "#2563EB" }}>Forgot password?</Link></p>}{error && <div className="error-box">{error}</div>}

          <button className="btn primary full tall" disabled={busy}>
            {busy ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
          </button>

          <div className="muted center small-note">
            Admin and staff accounts are created by the municipal administrator.
          </div>
        </form>
      </div>
    </div>
  );
}
