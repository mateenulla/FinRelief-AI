from sqlalchemy import Column, Integer, Float, String, ForeignKey

from app.database import Base


class Settlement(Base):
    __tablename__ = "settlement_records"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    loan_id = Column(Integer, ForeignKey("loans.id"))

    settlement_prediction = Column(String(100))

    recommended_amount = Column(Float)

    priority_level = Column(String(50))