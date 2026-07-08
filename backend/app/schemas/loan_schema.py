from pydantic import BaseModel


class LoanCreate(BaseModel):
    loan_type: str
    bank_name: str
    loan_amount: float
    outstanding_amount: float
    interest_rate: float
    emi: float
    overdue_months: int
    due_date: str


class LoanResponse(LoanCreate):
    id: int

    class Config:
        from_attributes = True