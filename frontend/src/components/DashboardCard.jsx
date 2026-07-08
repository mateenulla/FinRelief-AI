import { motion } from "framer-motion";
import CountUp from "react-countup";
import { ArrowUpRight } from "lucide-react";

export default function DashboardCard({

    title,

    value,

    icon,

    color = "#3b82f6"

}) {

    const number = Number(
        String(value).replace(/[₹,%]/g, "")
    );

    return (

        <motion.div

            className="dashboard-card"

            whileHover={{
                y: -8,
                scale: 1.03
            }}

            transition={{
                duration: .25
            }}

        >

            <div className="card-top">

                <div
                    className="card-icon"
                    style={{
                        background: `linear-gradient(135deg, ${color}, #8b5cf6)`
                    }}
                >

                    {icon}

                </div>

                <ArrowUpRight
                    size={20}
                    color="#94a3b8"
                />

            </div>

            <h3>

                {title}

            </h3>

            <h2>

                ₹

                <CountUp

                    end={number}

                    duration={2}

                    separator=","

                />

            </h2>

            <small>

                Updated just now

            </small>

        </motion.div>

    );

}