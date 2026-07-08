import { useEffect, useState } from "react";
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

            setLoading(true);

            const dashboard = await getDashboardSummary();
            setSummary(dashboard);

            const loanList = await getLoans();
            setLoans(loanList);

        } catch (err) {

            console.log(err);

        } finally {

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

            <h1>Dashboard Overview</h1>

            {summary && (

                <>

                    <div className="cards-grid">

                        <DashboardCard
                            title="Monthly Income"
                            value={`₹${summary.monthly_income}`}
                        />

                        <DashboardCard
                            title="Monthly Expenses"
                            value={`₹${summary.monthly_expenses}`}
                        />

                        <DashboardCard
                            title="Monthly Surplus"
                            value={`₹${summary.monthly_surplus}`}
                        />

                        <DashboardCard
                            title="Outstanding Loan"
                            value={`₹${summary.total_outstanding}`}
                        />

                    </div>

                    <div className="dashboard-panel">

                        <h2>Financial Overview</h2>

                        <FinanceChart summary={summary} />

                    </div>

                    <div className="dashboard-panel">

                        <h2>Loan Statistics</h2>

                        <p>
                            Active Loans :
                            <strong> {summary.active_loans}</strong>
                        </p>

                        <p>
                            Outstanding Debt :
                            <strong> ₹{summary.total_outstanding}</strong>
                        </p>

                    </div>

                    <div className="dashboard-panel">

                        <h2>AI Recommendation</h2>

                        <p>
                            Based on your financial profile,
                            consider settling the loan with the highest overdue months first.
                        </p>

                    </div>

                </>

            )}

            <h2 style={{ marginTop: "40px" }}>
                Active Loans
            </h2>

            <LoanTable loans={loans} />

        </DashboardLayout>

    );

}