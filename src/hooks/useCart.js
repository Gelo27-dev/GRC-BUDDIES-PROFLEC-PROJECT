import { useState, useMemo } from "react";

export function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const increaseQuantity = (product) => {
    if (product) {
      setCart((prevCart) => [...prevCart, product]);
    }
  };

  const decreaseQuantity = (productId) => {
    setCart((prevCart) => {
      const removeIndex = prevCart.findIndex((item) => item.id === productId);
      if (removeIndex === -1) return prevCart;
      const nextCart = [...prevCart];
      nextCart.splice(removeIndex, 1);
      return nextCart;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const groupedCart = useMemo(() => {
    return cart.reduce((acc, item) => {
      const existing = acc[item.id];
      if (existing) {
        existing.quantity += 1;
      } else {
        acc[item.id] = { product: item, quantity: 1 };
      }
      return acc;
    }, {});
  }, [cart]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const cartCount = cart.length;

  return {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    groupedCart,
    cartTotal,
    cartCount,
  };
}