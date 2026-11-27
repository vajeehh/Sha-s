
import { createContext, useContext, useEffect, useState } from "react";

// Create Cart Context
const CartContext = createContext();

// Cart Provider
export function CartProvider({ children }) {

    // Load cart from localStorage
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("sha_place_cart");

            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    // Save cart to localStorage
    useEffect(() => {
        localStorage.setItem(
            "sha_place_cart",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Add Product to Cart
    const addToCart = (product) => {

        setCartItems((prevItems) => {

            const existingItem = prevItems.find(
                (item) => item.id === product.id
            );

            if (existingItem) {

                return prevItems.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: Math.min(
                                item.quantity + 1,
                                product.stock
                            ),
                        }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    };

    // Increase Quantity
    const increaseQuantity = (productId) => {

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === productId
                    ? {
                        ...item,
                        quantity: Math.min(
                            item.quantity + 1,
                            item.stock
                        ),
                    }
                    : item
            )
        );
    };

    // Decrease Quantity
    const decreaseQuantity = (productId) => {

        setCartItems((prevItems) =>
            prevItems
                .map((item) =>
                    item.id === productId
                        ? {
                            ...item,
                            quantity: item.quantity - 1,
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Remove Product
    const removeFromCart = (productId) => {

        setCartItems((prevItems) =>
            prevItems.filter(
                (item) => item.id !== productId
            )
        );
    };

    // Clear Cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Cart Item Count
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Cart Subtotal
    const cartSubtotal = cartItems.reduce(
        (total, item) =>
            total +
            Number(item.offer_price || item.price) *
            item.quantity,
        0
    );

    // Context Values
    const value = {
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// Custom Cart Hook
export function useCart() {
    return useContext(CartContext);
}
