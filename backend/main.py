from fastapi import FastAPI
from sqlalchemy import text
from core.database import engine

app = FastAPI()


@app.get("/api/health/db")
def database_health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {"database": "connected"}