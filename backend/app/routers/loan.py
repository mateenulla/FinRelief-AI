from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.loan import Loan
from app.schemas.loan_schema import LoanCreate
from app.utils.security import get_current_user

router = APIRouter(
    prefix="/loan",
    tags=["Loan Management"]
)


# ==========================
# Add Loan
# ==========================
@router.post("/add")
def add_loan(
    loan: LoanCreate,
    current_user: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:

        new_loan = Loan(
            user_id=current_user,
            loan_type=loan.loan_type,
            bank_name=loan.bank_name,
            loan_amount=loan.loan_amount,
            outstanding_amount=loan.outstanding_amount,
            interest_rate=loan.interest_rate,
            emi=loan.emi,
            overdue_months=loan.overdue_months,
            due_date=loan.due_date
        )

        db.add(new_loan)
        db.commit()
        db.refresh(new_loan)

        return {
            "message": "Loan Added Successfully",
            "loan_id": new_loan.id
        }

    except HTTPException:
        raise

    except Exception as e:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Loan Creation Error: {str(e)}"
        )


# ==========================
# Get All Loans
# ==========================
@router.get("/all")
def get_loans(
    current_user: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:

        loans = db.query(Loan).filter(
            Loan.user_id == current_user
        ).all()

        return loans

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Unable to fetch loans: {str(e)}"
        )


# ==========================
# Delete Loan
# ==========================
@router.delete("/delete/{loan_id}")
def delete_loan(
    loan_id: int,
    current_user: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:

        loan = db.query(Loan).filter(
            Loan.id == loan_id,
            Loan.user_id == current_user
        ).first()

        if loan is None:

            raise HTTPException(
                status_code=404,
                detail="Loan not found"
            )

        db.delete(loan)
        db.commit()

        return {
            "message": "Loan deleted successfully"
        }

    except HTTPException:
        raise

    except Exception as e:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Loan Deletion Error: {str(e)}"
        )