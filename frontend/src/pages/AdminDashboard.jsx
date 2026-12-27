import Icon from "../components/Icon.jsx";

const KPIS = [
  { label: "Pending verification", icon: "clock", color: "#D97706", bg: "#FEF3C7" },
  { label: "In progress", icon: "gear", color: "#7C3AED", bg: "#F5F3FF" },
  { label: "Resolved this month", icon: "check", color: "#16A34A", bg: "#DCFCE7" },
  { label: "High priority", icon: "bell", color: "#DC2626", bg: "#FEE2E2" },
];

export default function AdminDashboard() {
  return (
    <>
      <div className="head">
        <div>
          <h1 style={{ fontSize: 28 }}>Dashboard</h1>
          <div className="sub" style={{ fontSize: 14 }}>Overview of complaints in your municipality</div>
        </div>
      </div>
      <div className="grid4">
        {KPIS.map((k) => (
          <div className="card kpi" key={k.label}>
            <div className="ic" style={{ background: k.bg }}><Icon name={k.icon} size={24} color={k.color} /></div>
            <div><div className="n">0</div><div className="l">{k.label}</div></div>
          </div>
        ))}
      </div>
      <div className="card pad empty">
        <Icon name="map" size={28} color="#2563EB" />
        <h2>Hotspot map and analytics</h2>
        <p className="slate">These panels are built in Sprints 6 and 7. Use "Departments and Staff" to set up your team now.</p>
      </div>
    </>
  );
}
