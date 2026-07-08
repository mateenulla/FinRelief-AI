import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Wallet,
    TrendingUp,
    CreditCard,
    Landmark
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCard from "../components/DashboardCard";
import LoanTable from "../components/LoanTable";
import FinanceChart from "../components/FinanceChart";
import Loader from "../components/Loader";

import { getDashboardSummary } from "../api/dashboard";
import { getLoans } from "../api/loan";

export default function Dashboard() {

    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState(null);
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const dashboard = await getDashboardSummary();

            setSummary(dashboard);

            const loanData = await getLoans();

            setLoans(loanData);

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

            <motion.div

                initial={{ opacity: 0, y: 20 }}

                animate={{ opacity: 1, y: 0 }}

            >

                <div className="hero-banner">

                    <div>

                        <h1>

                            Welcome Back 👋

                        </h1>

                        <p>

                            Here's an overview of your financial recovery journey.

                        </p>

                    </div>

                </div>

                <div className="cards-grid">

                    <DashboardCard

                        title="Monthly Income"

                        value={`₹${summary.monthly_income}`}

                        icon={<Wallet size={28} />}

                    />

                    <DashboardCard

title="Monthly Income"

value={summary.monthly_income}

icon={<Wallet size={26}/>}

color="#10b981"

/>

<DashboardCard

title="Monthly Expenses"

value={summary.monthly_expenses}

icon={<CreditCard size={26}/>}

color="#ef4444"

/>

<DashboardCard

title="Monthly Surplus"

value={summary.monthly_surplus}

icon={<TrendingUp size={26}/>}

color="#3b82f6"

/>

<DashboardCard

title="Outstanding Loan"

value={summary.total_outstanding}

icon={<Landmark size={26}/>}

color="#f59e0b"

/>

                </div>

                <div className="grid-two">

                    <div className="dashboard-panel">

                        <h2>

                            Financial Overview

                        </h2>

                        <FinanceChart

                            summary={summary}

                        />

                    </div>

                    <div className="dashboard-panel">

                        <h2>

                            AI Recommendation

                        </h2>

                        <p>

                            Based on your current financial profile,

                            focus on clearing loans with the highest overdue months.

                        </p>

                        <div className="recommendation-box">

                            <h3>

                                Recommended Priority

                            </h3>

                            <strong>

                                High Overdue Loan

                            </strong>

                        </div>

                    </div>

                </div>

                <div className="dashboard-panel">

                    <h2>

                        Active Loans

                    </h2>

                    <LoanTable loans={loans} />

                </div>

            </motion.div>

        </DashboardLayout>

    );

}