from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    monthly_income: float
    monthly_expenses: float
    lump_sum_available: float


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    monthly_income: float
    monthly_expenses: float
    lump_sum_available: float

    class Config:
        from_attributes = True