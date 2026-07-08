from sqlalchemy import Column, Integer, String, Float, ForeignKey

from app.database import Base


class Loan(Base):
    __tablename__ = "loans"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    loan_type = Column(String(100))

    bank_name = Column(String(150))

    loan_amount = Column(Float)

    outstanding_amount = Column(Float)

    interest_rate = Column(Float)

    emi = Column(Float)

    overdue_months = Column(Integer)

    due_date = Column(String(50))