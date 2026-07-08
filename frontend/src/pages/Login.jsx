import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { loginUser } from "../api/auth";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const login = async () => {

        if (!email || !password) {

            toast.error("Please fill all fields");

            return;

        }

        try {

            setLoading(true);

            const response = await loginUser({

                email,

                password

            });

            localStorage.setItem(

                "token",

                response.access_token

            );

            toast.success("Welcome Back!");

            navigate("/dashboard");

        }

        catch (error) {

            toast.error(

                error.response?.data?.detail ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <motion.div

                className="login-left"

                initial={{ x: -60, opacity: 0 }}

                animate={{ x: 0, opacity: 1 }}

            >

                <h1>

                    AI Powered

                    <span>

                        Financial Recovery

                    </span>

                </h1>

                <p>

                    Manage debt smarter using AI driven financial analysis,

                    settlement prediction and negotiation strategies.

                </p>

            </motion.div>

            <motion.div

                className="login-card"

                initial={{ x: 60, opacity: 0 }}

                animate={{ x: 0, opacity: 1 }}

            >

                <div className="login-logo">

                    <ShieldCheck size={45} />

                </div>

                <h2>

                    Welcome Back

                </h2>

                <div className="input-group">

                    <Mail size={18} />

                    <input

                        type="email"

                        placeholder="Email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                </div>

                <div className="input-group">

                    <Lock size={18} />

                    <input

                        type="password"

                        placeholder="Password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                </div>

                <button

                    className="primary-btn"

                    onClick={login}

                >

                    {

                        loading

                        ?

                        "Signing In..."

                        :

                        "Login"

                    }

                </button>

                <p className="login-footer">

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </p>

            </motion.div>

        </div>

    );

}