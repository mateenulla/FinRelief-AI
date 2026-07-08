import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Building2,
    CreditCard,
    IndianRupee,
    Percent,
    Calendar,
    Trash2,
    PlusCircle
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { getLoans, addLoan, deleteLoan } from "../api/loan";
import toast from "react-hot-toast";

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

        }

        catch {

            toast.error("Unable to load loans.");

        }

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const saveLoan = async () => {

        try {

            await addLoan({

                ...form,

                loan_amount:Number(form.loan_amount),

                outstanding_amount:Number(form.outstanding_amount),

                interest_rate:Number(form.interest_rate),

                emi:Number(form.emi),

                overdue_months:Number(form.overdue_months)

            });

            toast.success("Loan Added");

            loadLoans();

        }

        catch{

            toast.error("Unable to save loan");

        }

    };

    const removeLoan = async(id)=>{

        await deleteLoan(id);

        toast.success("Loan Deleted");

        loadLoans();

    };

    return(

        <DashboardLayout>

            <h1>Loan Management</h1>

            <div className="dashboard-panel">

                <div className="loan-form-grid">

                    <div className="input-group">
                        <Building2 size={18}/>
                        <input
                            name="bank_name"
                            placeholder="Bank Name"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <CreditCard size={18}/>
                        <input
                            name="loan_type"
                            placeholder="Loan Type"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <IndianRupee size={18}/>
                        <input
                            name="loan_amount"
                            placeholder="Loan Amount"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <IndianRupee size={18}/>
                        <input
                            name="outstanding_amount"
                            placeholder="Outstanding Amount"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <Percent size={18}/>
                        <input
                            name="interest_rate"
                            placeholder="Interest %"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <IndianRupee size={18}/>
                        <input
                            name="emi"
                            placeholder="Monthly EMI"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <CreditCard size={18}/>
                        <input
                            name="overdue_months"
                            placeholder="Overdue Months"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <Calendar size={18}/>
                        <input
                            type="date"
                            name="due_date"
                            onChange={handleChange}
                        />
                    </div>

                </div>

                <button
                    className="primary-btn"
                    onClick={saveLoan}
                >

                    <PlusCircle size={18}/>

                    Add Loan

                </button>

            </div>

            <div className="loan-card-grid">

                {

                    loans.map((loan)=>(

                        <motion.div

                            key={loan.id}

                            whileHover={{scale:1.03}}

                            className="loan-card"

                        >

                            <h3>

                                {loan.bank_name}

                            </h3>

                            <p>

                                {loan.loan_type}

                            </p>

                            <div className="loan-progress">

                                <div
                                    className="loan-progress-fill"
                                    style={{width:"70%"}}
                                />

                            </div>

                            <h2>

                                ₹{loan.outstanding_amount}

                            </h2>

                            <small>

                                EMI ₹{loan.emi}

                            </small>

                            <button

                                className="delete-btn"

                                onClick={()=>removeLoan(loan.id)}

                            >

                                <Trash2 size={16}/>

                                Delete

                            </button>

                        </motion.div>

                    ))

                }

            </div>

        </DashboardLayout>

    );

}