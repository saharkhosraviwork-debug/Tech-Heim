import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [appliedDiscount, setAppliedDiscount] = useState(() => {
    const savedDiscount = localStorage.getItem("appliedDiscount");
    return savedDiscount ? JSON.parse(savedDiscount) : null;
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  function applyDiscount(discount) {
    setAppliedDiscount(discount);
  }

  function removeDiscount() {
    setAppliedDiscount(null);
  }

  useEffect(() => {
    if (appliedDiscount) {
      localStorage.setItem("appliedDiscount", JSON.stringify(appliedDiscount));
    } else {
      localStorage.removeItem("appliedDiscount");
    }
  }, [appliedDiscount]);

  function addToCart(product) {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          selectedColor: product.color?.[0] || "",
        },
      ];
    });
  }

  function increaseQuantity(id) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalQuantity,
        grandTotal,

        appliedDiscount,
        applyDiscount,
        removeDiscount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
