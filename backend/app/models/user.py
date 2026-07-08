from sqlalchemy import Column, Integer, String, Float

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100))

    email = Column(String(255), unique=True, index=True)

    password = Column(String(255))

    monthly_income = Column(Float, default=0)

    monthly_expenses = Column(Float, default=0)

    lump_sum_available = Column(Float, default=0)