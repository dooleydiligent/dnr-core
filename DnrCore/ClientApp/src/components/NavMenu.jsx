import React from "react";
import { NavLink } from "react-router-dom";
import "./NavMenu.css";

export const NavMenu = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <button className="toggle-button" onClick={() => setCollapsed(!collapsed)}>
        ☰
      </button>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        {/* Additional links can be added here */}
      </nav>
    </aside>
  );
};
