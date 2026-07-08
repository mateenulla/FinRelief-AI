def calculate_emi_ratio(monthly_income, total_emi):

    if monthly_income <= 0:
        return 0

    return round((total_emi / monthly_income) * 100, 2)


def calculate_debt_to_income(monthly_income, total_debt):

    if monthly_income <= 0:
        return 0

    return round((total_debt / monthly_income) * 100, 2)


def calculate_monthly_surplus(
    monthly_income,
    monthly_expenses,
    total_emi
):

    return monthly_income - monthly_expenses - total_emi


def classify_stress_level(emi_ratio):

    if emi_ratio < 30:
        return "Low"

    elif emi_ratio < 50:
        return "Medium"

    else:
        return "High"


def financial_health(

    monthly_income,

    monthly_expenses,

    total_emi,

    total_debt

):

    emi_ratio = calculate_emi_ratio(
        monthly_income,
        total_emi
    )

    debt_ratio = calculate_debt_to_income(
        monthly_income,
        total_debt
    )

    surplus = calculate_monthly_surplus(
        monthly_income,
        monthly_expenses,
        total_emi
    )

    stress = classify_stress_level(
        emi_ratio
    )

    if stress == "High":

        recommendation = (
            "Your debt burden is high. Negotiate with lenders and reduce unnecessary expenses."
        )

    elif stress == "Medium":

        recommendation = (
            "Your finances are stable. Continue timely EMI payments and reduce debt gradually."
        )

    else:

        recommendation = (
            "Excellent financial health. Maintain your repayment schedule and continue saving."
        )

    return {

        "monthly_surplus": surplus,

        "emi_ratio": emi_ratio,

        "debt_to_income": debt_ratio,

        "stress_level": stress,

        "recommendation": recommendation

    }