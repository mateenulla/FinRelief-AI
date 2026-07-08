from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.settlement_engine import predict_settlement

router = APIRouter(
    prefix="/settlement",
    tags=["Settlement"]
)


class SettlementRequest(BaseModel):
    outstanding_amount: float
    overdue_months: int
    stress_level: str


@router.post("/predict")
def settlement(data: SettlementRequest):

    try:

        return predict_settlement(
            outstanding_amount=data.outstanding_amount,
            overdue_months=data.overdue_months,
            stress_level=data.stress_level
        )

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Settlement Error: {str(e)}"
        )