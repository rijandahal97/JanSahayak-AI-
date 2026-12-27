import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import Icon from "../components/Icon.jsx";

const STATS = [
  { label: "Total reported", icon: "list", color: "#2563EB", bg: "#EFF6FF" },
  { label: "Pending review", icon: "clock", color: "#D97706", bg: "#FEF3C7" },
  { label: "In progress", icon: "gear", color: "#7C3AED", bg: "#F5F3FF" },
  { label: "Resolved", icon: "check", color: "#16A34A", bg: "#DCFCE7" },
];

export default function CitizenDashboard() {
  const { user } = useAuth();
  return (
    <div className="container">
      <div className="head">
        <div>
          <h1>Hello, {user.fullName.split(" ")[0]}</h1>
          <div className="sub">Here is the status of the problems you have reported.</div>
        </div>
        <Link to="/app/soon/submit-complaint" className="btn primary">
          <Icon name="plus" size={20} color="#fff" stroke={2.5} />Report a problem
        </Link>
      </div>

      <div className="grid4">
        {STATS.map((s) => (
          <div className="card stat" key={s.label}>
            <div className="ic" style={{ background: s.bg }}><Icon name={s.icon} size={24} color={s.color} /></div>
            <div><div className="n">0</div><div className="l">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="card pad empty">
        <Icon name="spark" size={28} color="#2563EB" />
        <h2>You have not reported any problems yet</h2>
        <p className="slate">Complaint submission is built in Sprint 2. Your account and login are working.</p>
      </div>
    </div>
  );
}
