import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/auth";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        // Validation
        if (!email.trim()) {
            alert("Email is required.");
            return;
        }

        if (!password.trim()) {
            alert("Password is required.");
            return;
        }

        try {

            const response = await loginUser({
                email,
                password
            });

            // Save JWT Token
            localStorage.setItem(
                "token",
                response.access_token
            );

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.detail);

            } else {

                alert("Cannot connect to backend.");

            }

        }

    };

    return (

        <div className="login-container">

            <div className="login-left">

                <h1>Take Control of Your Financial Future</h1>

                <p>AI Powered Debt Relief Platform</p>

            </div>

            <div className="login-right">

                <div className="login-card">

                    <h2>Welcome Back</h2>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button onClick={login}>
                        Login
                    </button>

                    <p style={{ marginTop: "20px" }}>
                        Don't have an account?{" "}
                        <Link to="/register">
                            Register
                        </Link>
                    </p>

                </div>

            </div>

        </div>

    );

}