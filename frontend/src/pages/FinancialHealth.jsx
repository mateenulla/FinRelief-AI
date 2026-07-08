import { useState } from "react";
import { motion } from "framer-motion";
import {
    Wallet,
    TrendingUp,
    CreditCard,
    Activity
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";

export default function FinancialHealth() {

    const [data] = useState({

        income: 50000,

        expenses: 20000,

        emi: 12000,

        debtRatio: 45,

        stress: "Medium"

    });

    const surplus = data.income - data.expenses - data.emi;

    return (

        <DashboardLayout>

            <div className="page-title">

                <div>

                    <h1>

                        Financial Health

                    </h1>

                    <p>

                        AI Powered Financial Analysis

                    </p>

                </div>

            </div>

            <div className="cards-grid">

                <div className="dashboard-card">

                    <div className="card-icon">

                        <Wallet size={28}/>

                    </div>

                    <h3>Monthly Income</h3>

                    <h2>₹{data.income}</h2>

                </div>

                <div className="dashboard-card">

                    <div className="card-icon">

                        <CreditCard size={28}/>

                    </div>

                    <h3>Monthly EMI</h3>

                    <h2>₹{data.emi}</h2>

                </div>

                <div className="dashboard-card">

                    <div className="card-icon">

                        <TrendingUp size={28}/>

                    </div>

                    <h3>Monthly Surplus</h3>

                    <h2>

                        ₹{surplus}

                    </h2>

                </div>

                <div className="dashboard-card">

                    <div className="card-icon">

                        <Activity size={28}/>

                    </div>

                    <h3>Debt Ratio</h3>

                    <h2>

                        {data.debtRatio}%

                    </h2>

                </div>

            </div>

            <div className="grid-two">

                <motion.div

                    className="dashboard-panel"

                    whileHover={{scale:1.02}}

                >

                    <h2>

                        Financial Stress

                    </h2>

                    <div className="health-circle">

                        <svg width="220" height="220">

                            <circle

                                cx="110"

                                cy="110"

                                r="90"

                                stroke="#1f2937"

                                strokeWidth="14"

                                fill="none"

                            />

                            <circle

                                cx="110"

                                cy="110"

                                r="90"

                                stroke="#3b82f6"

                                strokeWidth="14"

                                fill="none"

                                strokeDasharray="565"

                                strokeDashoffset="250"

                                strokeLinecap="round"

                                transform="rotate(-90 110 110)"

                            />

                        </svg>

                        <div className="circle-text">

                            <h2>

                                {data.debtRatio}%

                            </h2>

                            <p>

                                {data.stress}

                            </p>

                        </div>

                    </div>

                </motion.div>

                <motion.div

                    className="dashboard-panel"

                    whileHover={{scale:1.02}}

                >

                    <h2>

                        AI Recommendation

                    </h2>

                    <div className="recommendation-box">

                        <h3>

                            Suggested Action

                        </h3>

                        <p>

                            Increase monthly surplus by reducing discretionary expenses.

                        </p>

                    </div>

                    <div className="recommendation-box">

                        <h3>

                            Priority Loan

                        </h3>

                        <p>

                            Pay the loan with the highest overdue months first.

                        </p>

                    </div>

                </motion.div>

            </div>

        </DashboardLayout>

    );

}