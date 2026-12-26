from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


# Validated request fields for creating a product.
class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    category: str = Field(min_length=1, max_length=100)
    price: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    old_price: Decimal | None = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    image_url: str | None = Field(default=None, max_length=500)
    description: str | None = None
    stock: int = Field(default=0, ge=0)


# Response shape returned by the product API.
class ProductResponse(BaseModel):
    id: int
    name: str
    category: str
    price: Decimal
    old_price: Decimal | None
    image_url: str | None
    description: str | None
    stock: int

    model_config = ConfigDict(from_attributes=True)


# Optional fields accepted when partially updating a product.
class ProductUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    category: str | None = Field(default=None, min_length=1, max_length=100)
    price: Decimal | None = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    old_price: Decimal | None = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    image_url: str | None = Field(default=None, max_length=500)
    description: str | None = None
    stock: int | None = Field(default=None, ge=0)


  
    