import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const getGuestKey = () => "mbs_cart_guest";

const getUserKey = (userId) => `mbs_cart_${userId}`;

const normalizeItems = (items) =>
  items.map((item) => ({
    bookId: item.bookId,
    title: item.title,
    author: item.author,
    image: item.image,
    price: Number(item.price),
    quantity: Math.max(1, Number(item.quantity || 1))
  }));

export const CartProvider = ({ children }) => {
  const { user, token, authLoading } = useAuth();
  const [items, setItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(true);
  const hasHydrated = useRef(false);

  useEffect(() => {
    const hydrateCart = async () => {
      setCartLoading(true);
      hasHydrated.current = false;

      if (!user || !token) {
        const guestCart = JSON.parse(localStorage.getItem(getGuestKey()) || "[]");
        setItems(normalizeItems(guestCart));
        hasHydrated.current = true;
        setCartLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/cart");
        const serverItems = normalizeItems(data.items || []);
        setItems(serverItems);
        localStorage.setItem(getUserKey(user.id), JSON.stringify(serverItems));
      } catch (error) {
        const cachedItems = JSON.parse(localStorage.getItem(getUserKey(user.id)) || "[]");
        setItems(normalizeItems(cachedItems));
      } finally {
        hasHydrated.current = true;
        setCartLoading(false);
      }
    };

    if (!authLoading) {
      hydrateCart();
    }
  }, [user, token, authLoading]);

  useEffect(() => {
    if (!hasHydrated.current) {
      return;
    }

    if (user?.id) {
      localStorage.setItem(getUserKey(user.id), JSON.stringify(items));
    } else {
      localStorage.setItem(getGuestKey(), JSON.stringify(items));
    }
  }, [items, user]);

  useEffect(() => {
    if (!hasHydrated.current || !user?.id || !token) {
      return undefined;
    }

    const timer = setTimeout(() => {
      api.put("/cart", { items }).catch(() => {
        // Fire-and-forget sync to keep the UI responsive.
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [items, user, token]);

  const addToCart = (book) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.bookId === book.id);
      if (existing) {
        return prev.map((item) =>
          item.bookId === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          bookId: book.id,
          title: book.title,
          author: book.author,
          image: book.image,
          price: Number(book.price),
          quantity: 1
        }
      ];
    });
  };

  const removeFromCart = (bookId) => {
    setItems((prev) => prev.filter((item) => item.bookId !== bookId));
  };

  const increaseQty = (bookId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.bookId === bookId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (bookId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.bookId === bookId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = useMemo(
    () => ({
      items,
      subtotal,
      count,
      cartLoading,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart
    }),
    [items, subtotal, count, cartLoading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

