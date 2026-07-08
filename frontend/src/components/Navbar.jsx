import { Bell, UserCircle } from "lucide-react";

export default function Navbar() {

    return(

        <div className="navbar">

            <div>

                <h2>Financial Dashboard</h2>

                <p>
                    Welcome back 👋
                </p>

            </div>

            <div className="nav-right">

                <Bell size={22}/>

                <UserCircle size={35}/>

            </div>

        </div>

    )

}