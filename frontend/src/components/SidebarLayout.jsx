import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import Icon from "./Icon.jsx";

// Used for both Admin and Staff portals (same look, different menu)
export default function SidebarLayout({ role, items, searchHint }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = user.fullName.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="shell">
      <div className="side">
        <div className="logo"><i>J</i>JanSahayak AI</div>
        <small>{role.toUpperCase()}</small>
        {items.map((it) => (
          <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => (isActive ? "active" : "")}>
            {({ isActive }) => (
              <>
                <Icon name={it.icon} size={20} color={isActive ? "#fff" : "#94A3B8"} />
                {it.label}
              </>
            )}
          </NavLink>
        ))}
      </div>
      <div className="main">
        <div className="topbar">
          <div className="search"><Icon name="search" size={20} color="#94A3B8" />{searchHint}</div>
          <div className="right">
            <Icon name="bell" size={24} />
            <span>{user.fullName}</span>
            <span className="avatar">{initials}</span>
            <button className="btn outline sm" onClick={() => { logout(); navigate("/login"); }}>
              <Icon name="logout" size={16} color="#0F172A" />Log out
            </button>
          </div>
        </div>
        <div className="content"><Outlet /></div>
      </div>
    </div>
  );
}
