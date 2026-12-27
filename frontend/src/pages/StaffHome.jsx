import { useAuth } from "../AuthContext.jsx";
import Icon from "../components/Icon.jsx";

export default function StaffHome() {
  const { user } = useAuth();
  return (
    <>
      <h1 style={{ fontSize: 28 }}>My assigned tasks</h1>
      <div className="sub" style={{ fontSize: 14, marginBottom: 24 }}>
        {user.departmentName || "No department"} | 0 open tasks
      </div>
      <div className="card pad empty">
        <Icon name="list" size={28} color="#2563EB" />
        <h2>No tasks assigned yet</h2>
        <p className="slate">Task assignment is built in Sprint 3.</p>
      </div>
    </>
  );
}
