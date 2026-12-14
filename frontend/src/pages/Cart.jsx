
import { Link } from "react-router-dom";

import {
    ShoppingBag,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    ShoppingCart,
    Truck,
    ShieldCheck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/cart.css";

export default function Cart() {

    const {
        cartItems,
        cartSubtotal,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
    } = useCart();

    // Get product image
    const getImage = (product) => {

        const primaryImage =
            product.images?.find((img) => img.is_primary)?.image ||
            product.images?.[0]?.image ||
            product.image;

        if (!primaryImage) return null;

        return primaryImage.startsWith("http")
            ? primaryImage
            : `http://127.0.0.1:8000${primaryImage}`;
    };

    // Empty cart
    if (cartItems.length === 0) {

        return (

            <div className="cart-page">

                <div className="cart-empty-card">

                    <div className="cart-empty-icon">
                        <ShoppingCart size={48} />
                    </div>

                    <h1>Your Cart is Empty</h1>

                    <p>
                        Discover our delicious desserts and add
                        your favourites to your cart.
                    </p>

                    <Link
                        to="/shop"
                        className="cart-primary-button cart-empty-button"
                    >
                        <ShoppingBag size={20} />
                        Explore Products
                    </Link>

                </div>

            </div>

        );
    }

    return (

        <div className="cart-page">

            <div className="cart-container">

                {/* CART HEADER */}
                <div className="cart-header">

                    <Link
                        to="/shop"
                        className="cart-back-link"
                    >
                        <ArrowLeft size={18} />
                        Continue Shopping
                    </Link>

                    <h1>Shopping Cart</h1>

                    <p>
                        Review your delicious selections.
                    </p>

                </div>

                {/* CART LAYOUT */}
                <div className="cart-layout">

                    {/* CART ITEMS */}
                    <div className="cart-items-section">

                        {cartItems.map((item) => {

                            const price = Number(
                                item.offer_price || item.price
                            );

                            const image = getImage(item);

                            return (

                                <article
                                    key={item.id}
                                    className="cart-item-card"
                                >

                                    {/* PRODUCT IMAGE */}
                                    <div className="cart-item-image">

                                        {image ? (

                                            <img
                                                src={image}
                                                alt={item.name}
                                            />

                                        ) : (

                                            <div className="cart-image-placeholder">
                                                <ShoppingBag size={35} />
                                            </div>

                                        )}

                                    </div>

                                    {/* PRODUCT DETAILS */}
                                    <div className="cart-item-details">

                                        <div className="cart-item-info">

                                            <h2>
                                                {item.name}
                                            </h2>

                                            <p className="cart-unit-label">
                                                Unit Price
                                            </p>

                                            <p className="cart-unit-price">
                                                ₹{price.toFixed(2)}
                                            </p>

                                        </div>

                                        {/* ITEM CONTROLS */}
                                        <div className="cart-item-controls">

                                            {/* QUANTITY */}
                                            <div className="cart-quantity-control">

                                                <button
                                                    onClick={() =>
                                                        decreaseQuantity(item.id)
                                                    }
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={17} />
                                                </button>

                                                <span>
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        increaseQuantity(item.id)
                                                    }
                                                    disabled={
                                                        item.quantity >= item.stock
                                                    }
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={17} />
                                                </button>

                                            </div>

                                            {/* ITEM TOTAL */}
                                            <div className="cart-item-total">

                                                ₹{(
                                                    price * item.quantity
                                                ).toFixed(2)}

                                            </div>

                                            {/* REMOVE */}
                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                                className="cart-remove-button"
                                            >
                                                <Trash2 size={17} />
                                                Remove
                                            </button>

                                        </div>

                                    </div>

                                </article>

                            );

                        })}

                        {/* DELIVERY INFORMATION */}
                        <div className="cart-delivery-note">

                            <div className="cart-delivery-icon">
                                <Truck size={25} />
                            </div>

                            <div>

                                <h3>
                                    Freshly prepared for you
                                </h3>

                                <p>
                                    Delivery details and availability
                                    will be confirmed during checkout.
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* ORDER SUMMARY */}
                    <aside className="cart-summary-section">

                        <div className="cart-summary-card">

                            <h2>
                                Order Summary
                            </h2>

                            {/* ITEM COUNT */}
                            <div className="cart-summary-row">

                                <span>Items</span>

                                <span>
                                    {cartItems.reduce(
                                        (total, item) =>
                                            total + item.quantity,
                                        0
                                    )}
                                </span>

                            </div>

                            {/* SUBTOTAL */}
                            <div className="cart-summary-row">

                                <span>Subtotal</span>

                                <span>
                                    ₹{cartSubtotal.toFixed(2)}
                                </span>

                            </div>

                            {/* DELIVERY */}
                            <div className="cart-summary-row">

                                <span>Delivery</span>

                                <span className="cart-delivery-value">
                                    At checkout
                                </span>

                            </div>

                            {/* TOTAL */}
                            <div className="cart-summary-total">

                                <span>Total</span>

                                <span>
                                    ₹{cartSubtotal.toFixed(2)}
                                </span>

                            </div>

                            {/* CHECKOUT */}
                            <Link
                                to="/checkout"
                                className="cart-checkout-button"
                            >
                                Proceed to Checkout
                            </Link>

                            {/* CONTINUE SHOPPING */}
                            <Link
                                to="/shop"
                                className="cart-continue-link"
                            >
                                Continue Shopping
                            </Link>

                            {/* SECURE INFO */}
                            <div className="cart-secure-info">

                                <ShieldCheck size={17} />

                                <span>
                                    Secure shopping experience
                                </span>

                            </div>

                        </div>

                    </aside>

                </div>

            </div>

        </div>

    );
}
