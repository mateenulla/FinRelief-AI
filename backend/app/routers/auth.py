from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.user_schema import UserCreate, UserResponse
from app.schemas.auth_schema import LoginRequest, Token
from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# ==========================
# Register User
# ==========================
@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):

    try:

        existing_user = db.query(User).filter(
            User.email == user.email
        ).first()

        if existing_user:

            raise HTTPException(
                status_code=400,
                detail="Email already registered"
            )

        hashed_password = hash_password(user.password)

        print("\n========== REGISTER ==========")
        print("Original Password :", user.password)
        print("Hashed Password   :", hashed_password)
        print("==============================\n")

        new_user = User(
            name=user.name,
            email=user.email,
            password=hashed_password,
            monthly_income=user.monthly_income,
            monthly_expenses=user.monthly_expenses,
            lump_sum_available=user.lump_sum_available
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user

    except HTTPException:
        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Registration Error: {str(e)}"
        )


# ==========================
# Login User
# ==========================
@router.post("/login", response_model=Token)
def login(request: LoginRequest, db: Session = Depends(get_db)):

    try:

        print("\n========== LOGIN ==========")
        print("Email Entered :", request.email)

        user = db.query(User).filter(
            User.email == request.email
        ).first()

        if user is None:

            print("User NOT Found")

            raise HTTPException(
                status_code=401,
                detail="Invalid Email"
            )

        print("User Found")

        print("Entered Password :", request.password)
        print("Stored Password  :", user.password)

        password_match = verify_password(
            request.password,
            user.password
        )

        print("Password Match :", password_match)
        print("===========================\n")

        if not password_match:

            raise HTTPException(
                status_code=401,
                detail="Invalid Password"
            )

        token = create_access_token(
            {"sub": str(user.id)}
        )

        return {
            "access_token": token,
            "token_type": "bearer"
        }

    except HTTPException:
        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Login Error: {str(e)}"
        )