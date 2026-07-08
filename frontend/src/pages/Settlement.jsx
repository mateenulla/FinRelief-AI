import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getLoans } from "../api/loan";
import { predictSettlement } from "../api/settlement";

export default function Settlement() {

    const [loans, setLoans] = useState([]);
    const [loanId, setLoanId] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadLoans();
    }, []);

    const loadLoans = async () => {

        try {

            const data = await getLoans();

            setLoans(data);

            if (data.length > 0) {
                setLoanId(data[0].id);
            }

        } catch (error) {

            console.log(error);

            alert("Unable to load loans.");

        }

    };

    const predict = async () => {

        if (!loanId) {

            alert("Please select a loan.");

            return;

        }

        const selectedLoan = loans.find(
            loan => loan.id === Number(loanId)
        );

        if (!selectedLoan) {

            alert("Invalid loan selected.");

            return;

        }

        try {

            setLoading(true);

            const response = await predictSettlement({

                outstanding_amount: Number(selectedLoan.outstanding_amount),

                overdue_months: Number(selectedLoan.overdue_months),

                stress_level: "Medium"

            });

            setResult(response);

        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.detail);

            } else {

                alert("Unable to generate settlement prediction.");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <DashboardLayout>

            <h1>Settlement Predictor</h1>

            <div className="dashboard-panel">

                <select
                    value={loanId}
                    onChange={(e) => setLoanId(e.target.value)}
                >

                    <option value="">
                        Select Loan
                    </option>

                    {

                        loans.map((loan) => (

                            <option
                                key={loan.id}
                                value={loan.id}
                            >

                                {loan.bank_name} - {loan.loan_type}

                            </option>

                        ))

                    }

                </select>

                <button
                    className="add-loan-btn"
                    onClick={predict}
                    disabled={loading}
                >

                    {

                        loading

                        ?

                        "Predicting..."

                        :

                        "Predict Settlement"

                    }

                </button>

            </div>

            {

                result && (

                    <div className="dashboard-panel">

                        <h2>Settlement Prediction</h2>

                        <p>

                            <strong>

                                Settlement Percentage:

                            </strong>

                            {" "}

                            {result.settlement_percentage}%

                        </p>

                        <p>

                            <strong>

                                Recommended Amount:

                            </strong>

                            ₹{result.recommended_amount}

                        </p>

                        <p>

                            <strong>

                                Risk Level:

                            </strong>

                            {result.risk_level}

                        </p>

                    </div>

                )

            }

        </DashboardLayout>

    );

}