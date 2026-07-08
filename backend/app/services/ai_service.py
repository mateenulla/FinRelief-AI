def generate_negotiation_strategy(
    borrower_name,
    loan_type,
    outstanding_amount,
    stress_level
):

    try:

        # Future Gemini AI integration goes here

        strategy = "AI-generated negotiation strategy."

    except Exception:

        strategy = (
            "Rule-based fallback: Request a settlement due to financial hardship."
        )

    letter = f"""
Dear Loan Officer,

My name is {borrower_name}.

I request a settlement for my {loan_type}.

Outstanding Amount: ₹{outstanding_amount}

Stress Level: {stress_level}

Thank you.

Regards,
{borrower_name}
"""

    return {
        "strategy": strategy,
        "letter": letter
    }