import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Mail, Lock, BarChart3, MessageCircle, TrendingUp, Eye } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import "../styles/login.css";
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

                <div className="login-side-icon">

                    <ShieldCheck size={28} />

                </div>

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

                <ul className="login-features">

                    <li>

                        <BarChart3 size={18} />

                        Smart Financial Analysis

                    </li>

                    <li>

                        <TrendingUp size={18} />

                        Settlement Prediction

                    </li>

                    <li>

                        <MessageCircle size={18} />

                        AI Negotiation Strategies

                    </li>

                </ul>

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

                <p className="login-subtitle">

                    Sign in to continue to your account

                </p>

                <label className="field-label" htmlFor="email">Email</label>

                <div className="input-group">

                    <Mail size={18} />

                    <input

                        id="email"

                        type="email"

                        placeholder="Enter your email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                </div>

                <label className="field-label" htmlFor="password">Password</label>

                <div className="input-group password-group">

                    <Lock size={18} />

                    <input

                        id="password"

                        type="password"

                        placeholder="Enter your password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <Eye size={18} className="password-eye" />

                </div>

                <div className="login-meta">

                    <label className="remember-group">

                        <input

                            type="checkbox"

                        />

                        Remember me

                    </label>

                    <a href="/forgot-password" className="forgot-link">

                        Forgot password?

                    </a>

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