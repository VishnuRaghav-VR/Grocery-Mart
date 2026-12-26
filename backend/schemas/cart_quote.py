from decimal import Decimal

from pydantic import BaseModel, Field


class CartItemRequest(BaseModel):
    product_id: int = Field(gt=0)
    quantity: int = Field(gt=0)


class CartQuoteRequest(BaseModel):
    items: list[CartItemRequest] = Field(min_length=1)


class CartItemQuote(BaseModel):
    product_id: int
    name: str
    image_url: str | None
    unit_price: Decimal
    quantity: int
    line_total: Decimal


class CartQuoteResponse(BaseModel):
    items: list[CartItemQuote]
    subtotal: Decimal
    delivery_charge: Decimal
    handling_charge: Decimal
    total: Decimal