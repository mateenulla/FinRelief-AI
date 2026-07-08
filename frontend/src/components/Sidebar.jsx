import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  FileText,
  ShieldCheck,
  History,
  LogOut,
  Landmark,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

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
      name: "Loan Management",
      path: "/loan",
      icon: <Landmark size={20} />,
    },

    {
      name: "History",
      path: "/history",
      icon: <History size={20} />,
    },

    {
      name: "Know Your Rights",
      path: "/rights",
      icon: <ShieldCheck size={20} />,
    }

  ];

  return (

    <motion.aside

      className="sidebar"

      initial={{ x: -80, opacity: 0 }}

      animate={{ x: 0, opacity: 1 }}

      transition={{ duration: .5 }}

    >

      <div>

        <div className="logo-area">

          <div className="logo-icon">

            💎

          </div>

          <div>

            <h2>FinRelief AI</h2>

            <small>Debt Recovery Platform</small>

          </div>

        </div>

        <div className="menu">

          {

            menu.map((item)=>(

              <NavLink

                key={item.name}

                to={item.path}

                className={({isActive})=>

                  isActive

                  ?

                  "menu-item active"

                  :

                  "menu-item"

                }

              >

                {item.icon}

                <span>{item.name}</span>

              </NavLink>

            ))

          }

        </div>

      </div>

      <button

        className="logout-btn"

        onClick={logout}

      >

        <LogOut size={18}/>

        Logout

      </button>

    </motion.aside>

  );

}