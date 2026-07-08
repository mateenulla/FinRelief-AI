def simulate_repayment(
    outstanding_amount,
    monthly_payment
):
    """
    Simulate monthly repayment timeline.
    """

    timeline = []

    month = 1

    balance = outstanding_amount

    while balance > 0:

        balance -= monthly_payment

        if balance < 0:
            balance = 0

        timeline.append({
            "month": month,
            "remaining_balance": round(balance, 2)
        })

        month += 1

    return timeline