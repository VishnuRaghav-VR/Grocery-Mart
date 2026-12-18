from fastapi import FastAPI
from contextlib import asynccontextmanager
from sqlalchemy import text

from core.database import engine, Base
from models.product import Product
from api.routes.products import router as products_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(lifespan=lifespan)

app.include_router(products_router)


@app.get("/api/health/db")
def database_health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {"database": "connected"}



