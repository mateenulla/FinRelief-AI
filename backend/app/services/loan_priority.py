def calculate_priority(overdue_months, interest_rate, emi):

    score = 0

    score += overdue_months * 5
    score += interest_rate * 2
    score += emi / 1000

    if score >= 60:
        return "High"

    elif score >= 35:
        return "Medium"

    return "Low"


def sort_loans(loans):

    return sorted(
        loans,
        key=lambda loan: (
            loan["overdue_months"],
            loan["interest_rate"],
            loan["emi"]
        ),
        reverse=True
    )