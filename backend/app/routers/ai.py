from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.ai_service import generate_negotiation_strategy

router = APIRouter(
    prefix="/ai",
    tags=["AI Negotiation"]
)


class AIRequest(BaseModel):

    borrower_name: str
    loan_type: str
    outstanding_amount: float
    stress_level: str


@router.post("/generate")
def generate(data: AIRequest):

    try:

        result = generate_negotiation_strategy(

            borrower_name=data.borrower_name,

            loan_type=data.loan_type,

            outstanding_amount=data.outstanding_amount,

            stress_level=data.stress_level

        )

        return result

    except Exception:

        # AI Fallback

        return {

            "strategy": "Rule-based fallback strategy.",

            "letter": f"""
Dear Loan Officer,

I am writing regarding my {data.loan_type} loan.

Due to my present financial condition, I kindly request your consideration for a loan settlement.

Outstanding Amount: ₹{data.outstanding_amount}

Financial Stress Level: {data.stress_level}

I appreciate your understanding and support.

Sincerely,

{data.borrower_name}
"""

        }