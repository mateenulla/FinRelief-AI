import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getLoans, addLoan, deleteLoan } from "../api/loan";

export default function LoanManagement() {

    const [loans, setLoans] = useState([]);

    const [form, setForm] = useState({
        bank_name: "",
        loan_type: "",
        loan_amount: "",
        outstanding_amount: "",
        interest_rate: "",
        emi: "",
        overdue_months: "",
        due_date: ""
    });

    useEffect(() => {
        loadLoans();
    }, []);

    const loadLoans = async () => {

        try {

            const data = await getLoans();

            setLoans(data);

        } catch (error) {

            console.log(error);

            alert("Unable to load loans.");

        }

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const saveLoan = async () => {

        // Validation

        if (!form.bank_name.trim()) {

            alert("Bank Name is required.");

            return;

        }

        if (!form.loan_type.trim()) {

            alert("Loan Type is required.");

            return;

        }

        if (Number(form.loan_amount) <= 0) {

            alert("Enter a valid Loan Amount.");

            return;

        }

        if (Number(form.outstanding_amount) <= 0) {

            alert("Enter a valid Outstanding Amount.");

            return;

        }

        if (Number(form.interest_rate) <= 0) {

            alert("Enter a valid Interest Rate.");

            return;

        }

        if (Number(form.emi) <= 0) {

            alert("Enter a valid EMI.");

            return;

        }

        if (Number(form.overdue_months) < 0) {

            alert("Overdue Months cannot be negative.");

            return;

        }

        if (!form.due_date) {

            alert("Please select a Due Date.");

            return;

        }

        try {

            await addLoan({

                ...form,

                loan_amount: Number(form.loan_amount),

                outstanding_amount: Number(form.outstanding_amount),

                interest_rate: Number(form.interest_rate),

                emi: Number(form.emi),

                overdue_months: Number(form.overdue_months)

            });

            alert("Loan Added Successfully");

            loadLoans();

            setForm({

                bank_name: "",

                loan_type: "",

                loan_amount: "",

                outstanding_amount: "",

                interest_rate: "",

                emi: "",

                overdue_months: "",

                due_date: ""

            });

        } catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.detail);

            } else {

                alert("Unable to save loan.");

            }

        }

    };

    const removeLoan = async (id) => {

        if (!window.confirm("Are you sure you want to delete this loan?")) {

            return;

        }

        try {

            await deleteLoan(id);

            alert("Loan Deleted Successfully");

            loadLoans();

        } catch (error) {

            console.log(error);

            alert("Unable to delete loan.");

        }

    };

    return (

        <DashboardLayout>

            <h1>Loan Management</h1>

            <div className="dashboard-panel">

                <input
                    name="bank_name"
                    placeholder="Bank Name"
                    value={form.bank_name}
                    onChange={handleChange}
                />

                <input
                    name="loan_type"
                    placeholder="Loan Type"
                    value={form.loan_type}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="loan_amount"
                    placeholder="Loan Amount"
                    value={form.loan_amount}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="outstanding_amount"
                    placeholder="Outstanding Amount"
                    value={form.outstanding_amount}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="interest_rate"
                    placeholder="Interest Rate"
                    value={form.interest_rate}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="emi"
                    placeholder="Monthly EMI"
                    value={form.emi}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="overdue_months"
                    placeholder="Overdue Months"
                    value={form.overdue_months}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="due_date"
                    value={form.due_date}
                    onChange={handleChange}
                />

                <button
                    className="add-loan-btn"
                    onClick={saveLoan}
                >
                    Add Loan
                </button>

            </div>

            <table className="loan-table">

                <thead>

                    <tr>

                        <th>Bank</th>
                        <th>Loan Type</th>
                        <th>Outstanding</th>
                        <th>EMI</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {loans.length === 0 ? (

                        <tr>

                            <td colSpan="5" style={{ textAlign: "center" }}>

                                No Loans Added

                            </td>

                        </tr>

                    ) : (

                        loans.map((loan) => (

                            <tr key={loan.id}>

                                <td>{loan.bank_name}</td>

                                <td>{loan.loan_type}</td>

                                <td>₹{loan.outstanding_amount}</td>

                                <td>₹{loan.emi}</td>

                                <td>

                                    <button
                                        onClick={() => removeLoan(loan.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </DashboardLayout>

    );

}