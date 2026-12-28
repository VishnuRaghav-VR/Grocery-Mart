from fastapi import FastAPI
from contextlib import asynccontextmanager
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from core.database import engine, Base
from models.product import Product
from api.routes.products import router as products_router
from api.routes.cart_quote import router as quote_router
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from core.limiter import limiter


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure product tables exist before the API starts serving requests.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(lifespan=lifespan)

# Configure SlowAPI
app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)

# Register routers
app.include_router(products_router)
app.include_router(quote_router)

# Configure cross-origin access for the local frontend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://vishnuraghav-vr.github.io",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Lightweight endpoint for checking database connectivity.
@app.get("/api/health/db")
def database_health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {"database": "connected"}



