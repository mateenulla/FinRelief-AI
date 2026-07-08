import { useState } from "react";
import { addLoan } from "../api/loan";

export default function LoanModal({ onClose, onLoanAdded }) {

    const [loan, setLoan] = useState({
        loan_type: "",
        bank_name: "",
        loan_amount: "",
        outstanding_amount: "",
        interest_rate: "",
        emi: "",
        overdue_months: "",
        due_date: ""
    });

    const handleChange = (e) => {
        setLoan({
            ...loan,
            [e.target.name]: e.target.value
        });
    };

    const saveLoan = async () => {
        try {

            await addLoan(loan);

            alert("Loan Added Successfully");

            onLoanAdded();

            onClose();

        } catch (err) {

            console.log(err);

            alert("Failed to Add Loan");

        }
    };

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>Add Loan</h2>

                <input
                    name="bank_name"
                    placeholder="Bank Name"
                    onChange={handleChange}
                />

                <input
                    name="loan_type"
                    placeholder="Loan Type"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="loan_amount"
                    placeholder="Loan Amount"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="outstanding_amount"
                    placeholder="Outstanding Amount"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="interest_rate"
                    placeholder="Interest Rate"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="emi"
                    placeholder="Monthly EMI"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="overdue_months"
                    placeholder="Overdue Months"
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="due_date"
                    onChange={handleChange}
                />

                <div className="modal-buttons">

                    <button onClick={saveLoan}>
                        Save Loan
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    );

}