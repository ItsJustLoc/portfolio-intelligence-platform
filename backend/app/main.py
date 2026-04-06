from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.api.router import router as api_router
from sqlalchemy import text
from app.db.session import engine

@asynccontextmanager
async def lifespan(_: FastAPI):
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    print("Database connection successful")

    yield
    
    print("Shutting down...")

app = FastAPI(lifespan=lifespan)
app.include_router(api_router)

@app.get("/")
async def root() -> dict[str, str]:
    return {"message": "Portfolio Intelligence Platform API"}


