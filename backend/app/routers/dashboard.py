from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


# ==========================
# Dashboard Summary
# ==========================
@router.get("/summary")
def dashboard_summary():

    try:

        return {

            "monthly_income": 50000,

            "monthly_expenses": 20000,

            "monthly_surplus": 18000,

            "active_loans": 2,

            "total_outstanding": 700000

        }

    except Exception as e:

        raise HTTPException(

            status_code=500,

            detail=f"Dashboard Error: {str(e)}"

        )