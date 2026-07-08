from sqlalchemy import Column, Integer, Text, ForeignKey

from app.database import Base


class AIHistory(Base):
    __tablename__ = "ai_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    negotiation_strategy = Column(Text)

    settlement_letter = Column(Text)

    ai_response = Column(Text)