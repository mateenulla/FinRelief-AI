def predict_settlement(
    outstanding_amount,
    overdue_months,
    stress_level
):

    percentage = 100

    if overdue_months >= 6:
        percentage -= 20

    if overdue_months >= 12:
        percentage -= 15

    if stress_level == "High":
        percentage -= 15

    elif stress_level == "Medium":
        percentage -= 10

    recommended_amount = outstanding_amount * (percentage / 100)

    risk = "Low"

    if percentage <= 60:
        risk = "High"

    elif percentage <= 80:
        risk = "Medium"

    return {

        "recommended_amount": round(recommended_amount, 2),

        "settlement_percentage": percentage,

        "risk_level": risk

    }