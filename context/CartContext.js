import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ⭐ ADD TO CART
  function addToCart(item) {
    const exists = cart.find((i) => i.id === item.id);

    if (exists) {
      // Item already exists → increase qty
      setCart(
        cart.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      // Add new item with qty = 1
      setCart([...cart, { ...item, qty: 1 }]);
    }
  }

  // ⭐ REMOVE ITEM COMPLETELY
  function removeItem(id) {
    setCart(cart.filter((i) => i.id !== id));
  }

  // ⭐ INCREASE QUANTITY
  function increaseQty(id) {
    setCart(
      cart.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    );
  }

  // ⭐ DECREASE QUANTITY
  function decreaseQty(id) {
    setCart(
      cart.map((i) =>
        i.id === id
          ? { ...i, qty: i.qty > 1 ? i.qty - 1 : 1 }
          : i
      )
    );
  }


  function clearCart() {
  setCart([]);
}


  // ⭐ TOTAL CART PRICE
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,     // ⭐ correct function used in MenuList
        removeItem,
        increaseQty,
        decreaseQty,
        totalPrice,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
