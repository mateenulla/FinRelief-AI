import { Bell, Search, UserCircle2, CalendarDays } from "lucide-react";

export default function Navbar() {

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (

        <div className="navbar">

            <div className="nav-left">

                <h2>Financial Dashboard</h2>

                <p>

                    <CalendarDays size={15} />

                    {today}

                </p>

            </div>

            <div className="nav-center">

                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search anything..."
                />

            </div>

            <div className="nav-right">

                <div className="notification">

                    <Bell size={20} />

                    <span>3</span>

                </div>

                <div className="profile">

                    <UserCircle2 size={40} />

                    <div>

                        <h4>Welcome</h4>

                        <small>FinRelief User</small>

                    </div>

                </div>

            </div>

        </div>

    );

}