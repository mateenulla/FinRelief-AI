import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    IndianRupee,
    Wallet
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { registerUser } from "../api/auth";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        name: "",
        email: "",
        password: "",
        monthly_income: "",
        monthly_expenses: "",
        lump_sum_available: ""

    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const register = async () => {

        if (

            !form.name ||

            !form.email ||

            !form.password

        ) {

            toast.error("Please fill all required fields");

            return;

        }

        try {

            setLoading(true);

            await registerUser({

                ...form,

                monthly_income: Number(form.monthly_income),

                monthly_expenses: Number(form.monthly_expenses),

                lump_sum_available: Number(form.lump_sum_available)

            });

            toast.success("Registration Successful");

            navigate("/login");

        }

        catch (error) {

            toast.error(

                error.response?.data?.detail ||

                "Registration Failed"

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

                initial={{ opacity: 0, x: -50 }}

                animate={{ opacity: 1, x: 0 }}

            >

                <h1>

                    Join

                    <span>

                        FinRelief AI

                    </span>

                </h1>

                <p>

                    Build a smarter financial future with AI-powered debt recovery and settlement recommendations.

                </p>

            </motion.div>

            <motion.div

                className="login-card"

                initial={{ opacity: 0, x: 50 }}

                animate={{ opacity: 1, x: 0 }}

            >

                <h2>Create Account</h2>

                <div className="input-group">

                    <User size={18} />

                    <input

                        name="name"

                        placeholder="Full Name"

                        value={form.name}

                        onChange={handleChange}

                    />

                </div>

                <div className="input-group">

                    <Mail size={18} />

                    <input

                        name="email"

                        placeholder="Email"

                        value={form.email}

                        onChange={handleChange}

                    />

                </div>

                <div className="input-group">

                    <Lock size={18} />

                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        value={form.password}

                        onChange={handleChange}

                    />

                </div>

                <div className="input-group">

                    <IndianRupee size={18} />

                    <input

                        name="monthly_income"

                        placeholder="Monthly Income"

                        value={form.monthly_income}

                        onChange={handleChange}

                    />

                </div>

                <div className="input-group">

                    <Wallet size={18} />

                    <input

                        name="monthly_expenses"

                        placeholder="Monthly Expenses"

                        value={form.monthly_expenses}

                        onChange={handleChange}

                    />

                </div>

                <div className="input-group">

                    <IndianRupee size={18} />

                    <input

                        name="lump_sum_available"

                        placeholder="Available Lump Sum"

                        value={form.lump_sum_available}

                        onChange={handleChange}

                    />

                </div>

                <button

                    className="primary-btn"

                    onClick={register}

                >

                    {

                        loading

                            ? "Creating Account..."

                            : "Register"

                    }

                </button>

                <p className="login-footer">

                    Already have an account?

                    <Link to="/login">

                        Login

                    </Link>

                </p>

            </motion.div>

        </div>

    );

}