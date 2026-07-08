from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/history",
    tags=["History"]
)


@router.get("")
def get_history():

    try:

        return [

            {
                "id": 1,
                "type": "Negotiation",
                "title": "Negotiation Letter",
                "content": "Settlement request generated successfully.",
                "created_at": "2026-07-08 10:30 AM"
            },

            {
                "id": 2,
                "type": "Settlement",
                "title": "Settlement Prediction",
                "content": "Recommended settlement is 60%.",
                "created_at": "2026-07-08 10:45 AM"
            }

        ]

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"History Error: {str(e)}"
        )