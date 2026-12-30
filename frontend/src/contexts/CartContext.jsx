import { useCallback, useEffect, useMemo, useState , useRef} from "react";
import { CartContext } from "./cart-context";
import { getCartQuote } from "../api/cartAPI";

const CART_STORAGE_KEY = "subh-mart-cart";
const EMPTY_CART_QUOTE = {
  items: [],
  subtotal: 0,
  delivery_charge: 0,
  handling_charge: 0,
  total: 0,
  discount: 0,
};

const readStoredItems = () => {
  if (typeof window === "undefined") return [];

  try {
    const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedItems) return [];

    const parsedItems = JSON.parse(storedItems);
    const isValidCart =
      Array.isArray(parsedItems) &&
      parsedItems.every(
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

  
  const removeFromCart = useCallback((itemId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => String(item.id) !== String(itemId)),
    );
  }, []);

  
  // Cart quote state and effect
  const [cartQuote, setCartQuote] = useState(EMPTY_CART_QUOTE);
  const [quoteError, setQuoteError] = useState("");
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const timerRef = useRef(null);

  const onRetry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  useEffect(() => {
    // Step 1: Check karo cart empty toh nahi hai
    setQuoteLoading(true);
    setQuoteError("");
    if (items.length === 0) {
      setCartQuote(EMPTY_CART_QUOTE);
      setQuoteError("");
      setQuoteLoading(false);
      return;
    }

    // Step 2: Request ka status
    let requestIsActive = true;
    
    // Step 3: Backend se cart quote mangwao
    timerRef.current = setTimeout(() => {
    getCartQuote(items)
      .then((quote) => {
        // Step 4: Check karo request abhi active hai ya nahi
        if (requestIsActive === true) {
          // Latest quote save karo
          setCartQuote(quote);
          // Error clear karo
          setQuoteLoading(false);
          setQuoteError("");
        }
      })
      .catch((error) => {
        // Purani request ka error ignore karo
        if (requestIsActive === false) {
          return;
        }

        // Error console mein dikhao
        console.error("Could not load the cart quote.", error);

        // User ko error message dikhao
        setQuoteLoading(false);
        setQuoteError("Could not update your cart total. Please try again.: {" + error.message + "}");
      })
      .finally(() => {
        // Step 4: Check karo request abhi active hai ya nahi
        if (requestIsActive === true) {
          setQuoteLoading(false);
        }
      });
    

    }, 500); // Debounce delay
    // Step 5: Cleanup
    return () => {
      requestIsActive = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [items, retryCount]);


  const changeQuantity = useCallback((itemId, difference) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (String(item.id) !== String(itemId)) return item;

        const nextQuantity = item.quantity + difference;

        if (nextQuantity < 1) return item;

        const stockQuantity = Number(item.stock);
        if (
          difference > 0 &&
          Number.isFinite(stockQuantity) &&
          nextQuantity > stockQuantity
        ) {
          return item;
        }

        return { ...item, quantity: nextQuantity };
      }),
    );
  }, []);


  const addToCart = useCallback((product) => {
    const priceAmount = Number(
      String(product.priceAmount ?? product.price).replace(/[^\d.]/g, ""),
    );
  
    if (!Number.isFinite(priceAmount)) {
      throw new TypeError(`Invalid price for cart item "${product.name}".`);
    }

    const stockQuantity = Number(product.stock);
    if (
      product.stock !== undefined &&
      product.stock !== null &&
      Number.isFinite(stockQuantity) &&
      stockQuantity < 1
    ) {
      throw new Error(`Cannot add "${product.name}" to cart. Out of stock.`);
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
  
      if (
        Number.isFinite(stockQuantity) &&
        existingItem.quantity >= stockQuantity
      ) {
        return currentItems;
      }

      return currentItems.map((item) =>
        String(item.id) === String(cartItem.id)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  }, []);
  
  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      changeQuantity,
      cartQuote,
      quoteError,
      quoteLoading,
      onRetry,
    }),
    [items, addToCart, removeFromCart, changeQuantity, cartQuote, quoteError,quoteLoading, onRetry],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
