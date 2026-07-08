import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function FinanceChart({ summary }) {

    const data = {

        labels: [
            "Income",
            "Expenses",
            "Surplus"
        ],

        datasets: [

            {

                label: "Financial Overview",

                data: [

                    summary.monthly_income,

                    summary.monthly_expenses,

                    summary.monthly_surplus

                ]

            }

        ]

    };

    return <Bar data={data} />;
}