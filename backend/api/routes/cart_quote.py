from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from schemas.cart_quote import (
    CartQuoteResponse,
    CartQuoteRequest,
    CartItemQuote
)
from core.database import get_db
from models.product import Product
from core.limiter import limiter



router = APIRouter(prefix="/api/cart/quote", tags=["Products_quote"])


@router.post("", response_model=CartQuoteResponse, status_code=200)
@limiter.limit("5/minute")
def get_cart_quote(
    products: CartQuoteRequest,
    request: Request = None,
    db: Session = Depends(get_db),
):

    item_total = 0
    handling_charge = 20
    delivery_charge = 0

    quoted_items = []

    for item in products.items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        if not product:
            raise HTTPException(
                status_code=404,
                detail="Product not found"
            )

        if item.quantity > product.stock:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}"
            )

        line_total = product.price * item.quantity

        item_total += line_total

        quoted_items.append(
            CartItemQuote(
                product_id=product.id,
                name=product.name,
                image_url=product.image_url,
                unit_price=product.price,
                quantity=item.quantity,
                line_total=line_total
            )
        )

    if item_total < 300:
        delivery_charge = 40
    elif item_total < 800:
        delivery_charge = 25
    else:
        delivery_charge = 0


    final_total = item_total + delivery_charge + handling_charge

    return CartQuoteResponse(
        items=quoted_items,
        subtotal=item_total,
        delivery_charge=delivery_charge,
        handling_charge=handling_charge,
        total=final_total
    )