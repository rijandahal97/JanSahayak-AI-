import { useParams } from "react-router-dom";
import Icon from "../components/Icon.jsx";

const SPRINT = {
  "my-complaints": "Sprint 2 - Citizen complaint submission",
  "submit-complaint": "Sprint 2 - Citizen complaint submission",
  notifications: "Sprint 4 - Tracking and feedback",
  complaints: "Sprint 3 - Admin and staff portal",
  "hotspot-map": "Sprint 6 - Duplicates, hotspot, time estimate",
  reports: "Sprint 7 - Integration and dashboard",
  "audit-log": "Sprint 4 - Tracking and feedback",
  completed: "Sprint 3 - Admin and staff portal",
};

export default function ComingSoon() {
  const { feature } = useParams();
  const title = feature.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  return (
    <div className="container">
      <div className="card pad empty">
        <Icon name="clock" size={28} color="#2563EB" />
        <h2>{title}</h2>
        <p className="slate">Planned in {SPRINT[feature] || "a later sprint"}.</p>
      </div>
    </div>
  );
}
