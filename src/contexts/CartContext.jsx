import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartContext } from "./cart-context";

const CART_STORAGE_KEY = "subh-mart-cart";

const readStoredItems = () => {
  if (typeof window === "undefined") return [];

  try {
    const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedItems) return [];

    const parsedItems = JSON.parse(storedItems);
    const isValidCart = Array.isArray(parsedItems) && parsedItems.every(
      (item) =>
        item &&
        (typeof item.id === "string" || typeof item.id === "number") &&
        typeof item.name === "string" &&
        Number.isFinite(item.priceAmount) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );

    if (!isValidCart) {
      throw new TypeError("Saved cart data has an invalid format.");
    }

    return parsedItems;
  } catch (error) {
    console.error("Could not load the saved cart from localStorage.", error);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the cart to localStorage.", error);
    }
  }, [items]);

  const addToCart = useCallback((product) => {
    const priceAmount = Number(
      String(product.priceAmount ?? product.price).replace(/[^\d.]/g, ""),
    );

    if (!Number.isFinite(priceAmount)) {
      throw new TypeError(`Invalid price for cart item "${product.name}".`);
    }

    const cartItem = {
      ...product,
      image: product.image || product.images?.[0] || "",
      priceAmount,
    };

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => String(item.id) === String(cartItem.id),
      );

      if (!existingItem) {
        return [...currentItems, { ...cartItem, quantity: 1 }];
      }

      return currentItems.map((item) =>
        String(item.id) === String(cartItem.id)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => String(item.id) !== String(itemId)),
    );
  }, []);

  const changeQuantity = useCallback((itemId, difference) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        String(item.id) === String(itemId)
          ? { ...item, quantity: Math.max(1, item.quantity + difference) }
          : item,
      ),
    );
  }, []);

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, changeQuantity }),
    [items, addToCart, removeFromCart, changeQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
