from sqlalchemy import Column, Integer, String, Text, DECIMAL
from core.database import Base


# SQLAlchemy table mapping for stored grocery products.
class Product(Base):
    __tablename__ = "products"

    id = Column("product_id", Integer, primary_key=True, index=True)
    name = Column("product_name", String(100), nullable=False)
    category = Column(String(100), nullable=False)
    price = Column(DECIMAL(10, 2), nullable=False)
    old_price = Column(DECIMAL(10, 2), nullable=True)
    image_url = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    stock = Column(Integer, default=0, nullable=False)