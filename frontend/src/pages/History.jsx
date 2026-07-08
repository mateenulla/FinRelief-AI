import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import { getHistory } from "../api/history";

import Loader from "../components/Loader";

export default function History() {

    const [loading, setLoading] = useState(true);

    const [history, setHistory] = useState([]);

    useEffect(() => {

        loadHistory();

    }, []);

    const loadHistory = async () => {

        try {

            const data = await getHistory();

            setHistory(data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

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

            <h1>History</h1>

            {

                history.length === 0 ?

                (

                    <div className="dashboard-panel">

                        <h2>No History Found</h2>

                        <p>

                            Generate settlement predictions or negotiation letters to see them here.

                        </p>

                    </div>

                )

                :

                (

                    history.map((item) => (

                        <div

                            key={item.id}

                            className="dashboard-panel"

                            style={{ marginBottom: "20px" }}

                        >

                            <h2>

                                {item.title}

                            </h2>

                            <p>

                                <strong>Type :</strong>

                                {" "}

                                {item.type}

                            </p>

                            <p>

                                <strong>Date :</strong>

                                {" "}

                                {item.created_at}

                            </p>

                            <textarea

                                rows={8}

                                readOnly

                                value={item.content}

                            />

                        </div>

                    ))

                )

            }

        </DashboardLayout>

    );

}