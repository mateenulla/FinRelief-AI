import DashboardLayout from "../layouts/DashboardLayout";

export default function Rights() {

    const rights = [

        {
            title: "No Harassment",
            description:
                "Banks and recovery agents cannot threaten, abuse or harass borrowers."
        },

        {
            title: "Right to Settlement",
            description:
                "You can negotiate a One-Time Settlement (OTS) if you face financial hardship."
        },

        {
            title: "Right to Account Statement",
            description:
                "You may request a detailed loan statement at any time."
        },

        {
            title: "Right to NOC",
            description:
                "After repayment or settlement, you must receive a No Objection Certificate."
        },

        {
            title: "Privacy Protection",
            description:
                "Recovery agents cannot disclose your loan details to relatives or neighbours."
        },

        {
            title: "Complaint to RBI",
            description:
                "You can file a complaint through the RBI Integrated Ombudsman Scheme."
        }

    ];

    return (

        <DashboardLayout>

            <h1>Know Your Rights</h1>

            <p className="page-description">
                RBI borrower protection guidelines.
            </p>

            <div className="cards-grid">

                {

                    rights.map((item, index) => (

                        <div
                            key={index}
                            className="dashboard-card"
                        >

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                        </div>

                    ))

                }

            </div>

        </DashboardLayout>

    );

}