from fastapi import APIRouter

router = APIRouter(tags=["example"])


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/hello")
async def hello() -> dict[str, str]:
    return {"message": "Hello from the FastAPI backend"}
