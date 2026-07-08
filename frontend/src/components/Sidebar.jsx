import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  FileText,
  ShieldCheck,
  History,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  const menu = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },

    {
      name: "Financial Health",
      path: "/financial-health",
      icon: <BarChart3 size={20} />,
    },

    {
      name: "Settlement",
      path: "/settlement",
      icon: <Wallet size={20} />,
    },

    {
      name: "Negotiation",
      path: "/negotiation",
      icon: <FileText size={20} />,
    },

    {
      name: "Know Your Rights",
      path: "/rights",
      icon: <ShieldCheck size={20} />,
    },

    {
      name: "History",
      path: "/history",
      icon: <History size={20} />,
    },

    {
      name: "Loan Management",
      path: "/loan",   // ✅ Fixed
      icon: <Wallet size={20} />,
    },

  ];

  return (

    <div className="sidebar">

      <h2 className="logo">
        💰 FinRelief AI
      </h2>

      <div className="menu">

        {menu.map((item) => (

          <NavLink
            key={item.name}
            to={item.path}
            className="menu-item"
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>

        ))}

      </div>

      <button
        className="logout-btn"
        onClick={logout}
      >

        <LogOut size={18} />

        Logout

      </button>

    </div>

  );

}