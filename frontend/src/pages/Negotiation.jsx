import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../api/axios";

export default function Negotiation() {

    const [borrowerName, setBorrowerName] = useState("");
    const [loanType, setLoanType] = useState("");
    const [outstandingAmount, setOutstandingAmount] = useState("");
    const [stressLevel, setStressLevel] = useState("Medium");

    const [letter, setLetter] = useState("");
    const [strategy, setStrategy] = useState("");

    const [loading, setLoading] = useState(false);

    const generateLetter = async () => {

        if (!borrowerName.trim()) {

            alert("Borrower Name is required.");

            return;

        }

        if (!loanType.trim()) {

            alert("Loan Type is required.");

            return;

        }

        if (Number(outstandingAmount) <= 0) {

            alert("Enter a valid Outstanding Amount.");

            return;

        }

        try {

            setLoading(true);

            const response = await api.post(
                "/ai/generate",
                {
                    borrower_name: borrowerName,
                    loan_type: loanType,
                    outstanding_amount: Number(outstandingAmount),
                    stress_level: stressLevel
                }
            );

            setLetter(response.data.letter);

            setStrategy(response.data.strategy);

        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.detail);

            } else {

                alert("Unable to generate negotiation letter.");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <DashboardLayout>

            <h1>AI Negotiation Strategy</h1>

            <div className="dashboard-panel">

                <input
                    placeholder="Borrower Name"
                    value={borrowerName}
                    onChange={(e)=>setBorrowerName(e.target.value)}
                />

                <input
                    placeholder="Loan Type"
                    value={loanType}
                    onChange={(e)=>setLoanType(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Outstanding Amount"
                    value={outstandingAmount}
                    onChange={(e)=>setOutstandingAmount(e.target.value)}
                />

                <select
                    value={stressLevel}
                    onChange={(e)=>setStressLevel(e.target.value)}
                >

                    <option>Low</option>

                    <option>Medium</option>

                    <option>High</option>

                </select>

                <button
                    className="add-loan-btn"
                    onClick={generateLetter}
                    disabled={loading}
                >

                    {loading ? "Generating..." : "Generate Letter"}

                </button>

            </div>

            {strategy && (

                <div className="dashboard-panel">

                    <h2>AI Strategy</h2>

                    <p>{strategy}</p>

                </div>

            )}

            {letter && (

                <div className="dashboard-panel">

                    <h2>Negotiation Letter</h2>

                    <textarea
                        rows={14}
                        readOnly
                        value={letter}
                    />

                </div>

            )}

        </DashboardLayout>

    );

}