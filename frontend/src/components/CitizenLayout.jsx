import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import Icon from "./Icon.jsx";

const LINKS = [
  { to: "/app", label: "Dashboard", end: true },
  { to: "/app/soon/my-complaints", label: "My Complaints" },
  { to: "/app/soon/submit-complaint", label: "Submit Complaint" },
  { to: "/app/soon/notifications", label: "Notifications" },
];

export default function CitizenLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = user.fullName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div>
      <div className="topnav">
        <div className="logo"><i>J</i>JanSahayak AI</div>
        <div className="navlinks">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="right">
          <Icon name="bell" size={24} />
          <span>{user.fullName}</span>
          <span className="avatar">{initials}</span>
          <button className="btn outline sm" onClick={() => { logout(); navigate("/login"); }}>Log out</button>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
