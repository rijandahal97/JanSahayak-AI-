import { useEffect, useState } from "react";
import api, { errorMessage } from "../api.js";

export default function DepartmentsStaff() {
  const [departments, setDepartments] = useState([]);
  const [staff, setStaff] = useState([]);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [deptForm, setDeptForm] = useState({ name: "", headOfDept: "", contactNumber: "" });
  const [staffForm, setStaffForm] = useState({ fullName: "", email: "", phone: "", designation: "", password: "", departmentId: "" });

  async function load() {
    try {
      const [d, s] = await Promise.all([api.get("/api/departments"), api.get("/api/staff")]);
      setDepartments(d.data);
      setStaff(s.data);
    } catch (err) {
      setMsg({ type: "error", text: errorMessage(err) });
    }
  }
  useEffect(() => { load(); }, []);

  async function addDepartment(e) {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    try {
      await api.post("/api/departments", deptForm);
      setDeptForm({ name: "", headOfDept: "", contactNumber: "" });
      setMsg({ type: "ok", text: "Department created." });
      load();
    } catch (err) { setMsg({ type: "error", text: errorMessage(err) }); }
  }

  async function addStaff(e) {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    try {
      await api.post("/api/staff", { ...staffForm, departmentId: Number(staffForm.departmentId), phone: staffForm.phone || null, designation: staffForm.designation || null });
      setStaffForm({ fullName: "", email: "", phone: "", designation: "", password: "", departmentId: "" });
      setMsg({ type: "ok", text: "Staff account created." });
      load();
    } catch (err) { setMsg({ type: "error", text: errorMessage(err) }); }
  }

  async function toggleActive(person) {
    try {
      await api.put(`/api/staff/${person.id}/active`, null, { params: { value: !person.isActive } });
      load();
    } catch (err) { setMsg({ type: "error", text: errorMessage(err) }); }
  }

  const setD = (k) => (e) => setDeptForm({ ...deptForm, [k]: e.target.value });
  const setS = (k) => (e) => setStaffForm({ ...staffForm, [k]: e.target.value });

  return (
    <>
      <div className="head">
        <div>
          <h1 style={{ fontSize: 28 }}>Departments and Staff</h1>
          <div className="sub" style={{ fontSize: 14 }}>Create departments and staff accounts. Staff log in with the email and password you set.</div>
        </div>
      </div>

      {msg.text && <div className={msg.type === "ok" ? "ok-box" : "error-box"} style={{ marginBottom: 20 }}>{msg.text}</div>}

      <div className="two-col">
        <div className="card pad">
          <h2>Departments</h2>
          <table className="table">
            <thead><tr><th>Name</th><th>Head</th><th>Contact</th><th>Staff</th></tr></thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.id}><td><b>{d.name}</b></td><td>{d.headOfDept || "-"}</td><td>{d.contactNumber || "-"}</td><td>{d.staffCount}</td></tr>
              ))}
            </tbody>
          </table>
          <form onSubmit={addDepartment} className="mini-form">
            <h3>Add department</h3>
            <input className="input" placeholder="Department name" value={deptForm.name} onChange={setD("name")} required />
            <input className="input" placeholder="Head of department (optional)" value={deptForm.headOfDept} onChange={setD("headOfDept")} />
            <input className="input" placeholder="Contact number (optional)" value={deptForm.contactNumber} onChange={setD("contactNumber")} />
            <button className="btn primary">Add department</button>
          </form>
        </div>

        <div className="card pad">
          <h2>Staff accounts</h2>
          <table className="table">
            <thead><tr><th>Name</th><th>Department</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {staff.map((p) => (
                <tr key={p.id}>
                  <td><b>{p.fullName}</b><div className="muted tiny">{p.email}</div></td>
                  <td>{p.departmentName}<div className="muted tiny">{p.designation || ""}</div></td>
                  <td><span className={"badge " + (p.isActive ? "b-green" : "b-grey")}>{p.isActive ? "Active" : "Inactive"}</span></td>
                  <td><button className="btn outline sm" onClick={() => toggleActive(p)}>{p.isActive ? "Deactivate" : "Activate"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <form onSubmit={addStaff} className="mini-form">
            <h3>Create staff account</h3>
            <input className="input" placeholder="Full name" value={staffForm.fullName} onChange={setS("fullName")} required />
            <input className="input" type="email" placeholder="Email" value={staffForm.email} onChange={setS("email")} required />
            <input className="input" placeholder="Phone (optional)" value={staffForm.phone} onChange={setS("phone")} />
            <input className="input" placeholder="Designation (optional)" value={staffForm.designation} onChange={setS("designation")} />
            <input className="input" type="password" placeholder="Temporary password (min 8 characters)" value={staffForm.password} onChange={setS("password")} required minLength={8} />
            <select className="input" value={staffForm.departmentId} onChange={setS("departmentId")} required>
              <option value="">Select department</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <button className="btn primary">Create staff</button>
          </form>
        </div>
      </div>
    </>
  );
}
