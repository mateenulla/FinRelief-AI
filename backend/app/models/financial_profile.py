from sqlalchemy import Column, Integer, Float, ForeignKey

from app.database import Base


class FinancialProfile(Base):
    __tablename__ = "financial_profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    monthly_income = Column(Float)

    monthly_expenses = Column(Float)

    existing_debts = Column(Float)

    financial_health_score = Column(Float)