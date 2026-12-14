from fastapi import APIRouter

from app.services.visit_counter import visit_counter

router = APIRouter()


@router.post("/visits")
async def record_visit():
    return visit_counter.record_visit()
