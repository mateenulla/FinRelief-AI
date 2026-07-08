import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import Loader from "../components/Loader";

import { getFinancialHealth } from "../api/financial";

export default function FinancialHealth() {

    const [loading, setLoading] = useState(true);

    const [health, setHealth] = useState(null);

    useEffect(() => {

        loadHealth();

    }, []);

    const loadHealth = async () => {

        try {

            setLoading(true);

            const data = await getFinancialHealth();

            setHealth(data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <DashboardLayout>

                <Loader />

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <h1>Financial Health</h1>

            <div className="cards-grid">

                <div className="dashboard-card">

                    <h3>Monthly Surplus</h3>

                    <h2>

                        ₹{health.monthly_surplus}

                    </h2>

                </div>

                <div className="dashboard-card">

                    <h3>EMI Ratio</h3>

                    <h2>

                        {health.emi_ratio}%

                    </h2>

                </div>

                <div className="dashboard-card">

                    <h3>Debt Ratio</h3>

                    <h2>

                        {health.debt_to_income}%

                    </h2>

                </div>

                <div className="dashboard-card">

                    <h3>Stress Level</h3>

                    <h2>

                        {health.stress_level}

                    </h2>

                </div>

            </div>

            <div className="dashboard-panel">

                <h2>

                    AI Financial Recommendation

                </h2>

                <p>

                    {health.recommendation}

                </p>

            </div>

        </DashboardLayout>

    );

}