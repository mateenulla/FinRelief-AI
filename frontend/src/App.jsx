import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import FinancialHealth from "./pages/FinancialHealth";
import Settlement from "./pages/Settlement";
import Negotiation from "./pages/Negotiation";
import History from "./pages/History";
import Rights from "./pages/Rights";
import LoanManagement from "./pages/LoanManagement";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

    return (

        <Routes>

            {/* Redirect Home */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/financial-health"
                element={
                    <ProtectedRoute>
                        <FinancialHealth />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/settlement"
                element={
                    <ProtectedRoute>
                        <Settlement />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/negotiation"
                element={
                    <ProtectedRoute>
                        <Negotiation />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/history"
                element={
                    <ProtectedRoute>
                        <History />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/rights"
                element={
                    <ProtectedRoute>
                        <Rights />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/loan"
                element={
                    <ProtectedRoute>
                        <LoanManagement />
                    </ProtectedRoute>
                }
            />

            {/* Unknown routes */}
            <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>

    );

}