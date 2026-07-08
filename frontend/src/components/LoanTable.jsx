export default function LoanTable({ loans }) {

    return (

        <table className="loan-table">

            <thead>

                <tr>
                    <th>Bank</th>
                    <th>Loan</th>
                    <th>Outstanding</th>
                    <th>Interest</th>
                    <th>EMI</th>
                </tr>

            </thead>

            <tbody>

                {loans.map((loan) => (

                    <tr key={loan.id}>

                        <td>{loan.bank_name}</td>

                        <td>{loan.loan_type}</td>

                        <td>₹{loan.outstanding_amount}</td>

                        <td>{loan.interest_rate}%</td>

                        <td>₹{loan.emi}</td>

                    </tr>

                ))}

            </tbody>

        </table>

    );
}