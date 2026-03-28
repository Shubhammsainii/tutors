import React from "react";
import {
  Home,
  Users,
  Clock,
  Settings
} from "lucide-react";

const Sidebar = ({
  active,
  setActive,
  isOpen,
  closeSidebar
}) => {
  const menu = [
    { name: "Selected Tutors", icon: <Users size={18} /> }
  ];

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      
      {/* Header (Logo + Close for mobile) */}
      <div className="sidebar-header">
        <h2 className="logo">Academic Curator</h2>

        {/* Mobile close button */}
        <button
          className="close-btn"
          onClick={closeSidebar}
        >
          ✕
        </button>
      </div>

      {/* Panel text */}
      <div className="panel">
        <h4>Curator Panel</h4>
        <p>Manage your learning journey</p>
      </div>

      {/* Menu */}
      <div className="menu">
        {menu.map((item) => (
          <div
            key={item.name}
            className={`menu-item ${
              active === item.name ? "active" : ""
            }`}
            onClick={() => {
              setActive(item.name);

              // close only on mobile
              if (closeSidebar) closeSidebar();
            }}
          >
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      
    </div>
  );
};

export default Sidebar;