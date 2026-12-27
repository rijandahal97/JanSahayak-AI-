import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../api.js";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: "", code: "", newPassword: "" });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setMsg(""); setError(""); setBusy(true);
    try {
      const res = await api.post(step === 1 ? "/api/password/forgot" : "/api/password/reset", form);
      setMsg(res.data.message);
      setStep(step + 1);
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }

  return (
    <div className="login-right" style={{ width: "100%", minHeight: "100vh" }}>
      <form className="login-form" onSubmit={submit}>
        <h2 className="big">Reset password</h2>
        <p className="slate lead" style={{ marginBottom: 24 }}>{step === 1 ? "We will email you a 6 digit code." : "Enter the code from your email."}</p>
        {msg && <div className="ok-box" style={{ marginBottom: 16 }}>{msg}</div>}
        {error && <div className="error-box">{error}</div>}
        {step === 1 && <div className="field"><label>Email address</label><input className="input" type="email" value={form.email} onChange={set("email")} required /></div>}
        {step === 2 && <>
          <div className="field"><label>6 digit code</label><input className="input" inputMode="numeric" maxLength={6} value={form.code} onChange={set("code")} required /></div>
          <div className="field"><label>New password</label><input className="input" type="password" minLength={8} value={form.newPassword} onChange={set("newPassword")} required /></div>
        </>}
        {step < 3 && <button className="btn primary full tall" disabled={busy}>{busy ? "Please wait..." : step === 1 ? "Send code" : "Change password"}</button>}
        {step === 2 && <p className="center small-note"><button type="button" className="btn sm" onClick={() => { setStep(1); setMsg(""); setError(""); }}>Send a new code</button></p>}
        <p className="center small-note"><Link to="/login">Back to log in</Link></p>
      </form>
    </div>
  );
}