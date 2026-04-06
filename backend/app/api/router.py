from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.v1.health import router as health_router
from app.api.deps import get_db

router = APIRouter()
router.include_router(health_router)

@router.get("/test")
def test(_: Session = Depends(get_db)):
    return {"message": "db session created"}
