from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.services.financial_engine import financial_health

from app.routers.auth import router as auth_router
from app.routers.loan import router as loan_router
from app.routers.ai import router as ai_router
from app.routers.dashboard import router as dashboard_router
from app.routers.history import router as history_router
from app.routers.settlement import router as settlement_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="FinRelief AI",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(loan_router)
app.include_router(ai_router)
app.include_router(history_router)
app.include_router(settlement_router)
app.include_router(dashboard_router)


@app.get("/")
def home():

    return {

        "message": "FinRelief AI Backend Running"

    }


@app.get("/financial-health")
def get_financial_health():

    return financial_health(

        monthly_income=50000,

        monthly_expenses=20000,

        total_emi=12000,

        total_debt=400000

    )