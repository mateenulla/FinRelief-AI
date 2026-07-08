import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const register = async () => {

        if (!form.name.trim()) {

            alert("Name is required");

            return;

        }

        if (!form.email.trim()) {

            alert("Email is required");

            return;

        }

        if (!form.password.trim()) {

            alert("Password is required");

            return;

        }

        if (Number(form.monthly_income) <= 0) {

            alert("Enter a valid Monthly Income");

            return;

        }

        if (Number(form.monthly_expenses) < 0) {

            alert("Enter valid Monthly Expenses");

            return;

        }

        if (Number(form.lump_sum_available) < 0) {

            alert("Enter valid Lump Sum");

            return;

        }

        try {

            await registerUser(form);

            alert("Registration Successful");

            navigate("/login");

        }

        catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.detail);

            }

            else {

                alert("Cannot connect to backend");

            }

        }

    };

    return (

        <div className="login-container">

            <div className="login-left">

                <h1>Create Your Account</h1>

                <p>Start managing your debts with AI.</p>

            </div>

            <div className="login-right">

                <div className="login-card">

                    <h2>Register</h2>

                    <input
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <input
                        name="monthly_income"
                        type="number"
                        placeholder="Monthly Income"
                        value={form.monthly_income}
                        onChange={handleChange}
                    />

                    <input
                        name="monthly_expenses"
                        type="number"
                        placeholder="Monthly Expenses"
                        value={form.monthly_expenses}
                        onChange={handleChange}
                    />

                    <input
                        name="lump_sum_available"
                        type="number"
                        placeholder="Available Lump Sum"
                        value={form.lump_sum_available}
                        onChange={handleChange}
                    />

                    <button onClick={register}>

                        Register

                    </button>

                    <p style={{ marginTop: "20px" }}>

                        Already have an account?

                        <Link to="/login">

                            Login

                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}