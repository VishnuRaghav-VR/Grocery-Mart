from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from core.database import get_db
from models.product import Product
from schemas.product import ProductResponse
from core.limiter import limiter

router = APIRouter(prefix="/api/products", tags=["Products"])


# Read product collections and individual product records.
@router.get("", response_model=list[ProductResponse])
@limiter.limit("60/minute")
def get_products(db: Session = Depends(get_db), request: Request = None):
    return db.query(Product).all()


@router.get("/{product_id}", response_model=ProductResponse)
@limiter.limit("60/minute")
def get_product(product_id: int, db: Session = Depends(get_db), request: Request = None):
    product = db.query(Product).filter(Product.id == product_id).first()

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    return product


# Create a product from validated request data.
# @router.post("", response_model=ProductResponse, status_code=201)
# def create_product(
#     product_data: ProductCreate,
#     db: Session = Depends(get_db),
# ):
#     product = Product(**product_data.model_dump())

#     db.add(product)
#     db.commit()
#     db.refresh(product)

#     return product


# # Apply only fields supplied in the partial update request.
# @router.patch("/{product_id}", response_model=ProductResponse)
# def update_product(
#     product_id: int,
#     product_data: ProductUpdate,
#     db: Session = Depends(get_db),
# ):
#     product = db.query(Product).filter(Product.id == product_id).first()

#     if not product:
#         raise HTTPException(status_code=404, detail="Product not found")

#     for field, value in product_data.model_dump(exclude_unset=True).items():
#         setattr(product, field, value)

#     db.commit()
#     db.refresh(product)

#     return product


# # Remove a product record.
# @router.delete("/{product_id}")
# def delete_product(
#     product_id: int,
#     db: Session = Depends(get_db),
# ):
#     product = db.query(Product).filter(Product.id == product_id).first()

#     if not product:
#         raise HTTPException(status_code=404, detail="Product not found")

#     db.delete(product)
#     db.commit()

#     return {"message": "Product deleted successfully"}