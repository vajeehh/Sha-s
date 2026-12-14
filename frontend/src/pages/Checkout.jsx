
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingBag,
    Smartphone,
    Banknote,
    ShieldCheck,
    CheckCircle,
    User,
    Phone,
    Mail,
    Package,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { customerApi } from "../services/api";
import "../styles/checkout.css";

function Checkout() {
    const { cartItems, cartSubtotal, clearCart } = useCart();
    const location = useLocation();

    const customerToken = localStorage.getItem("customer_access");

    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
        email: "",
        payment_method: "gpay",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Authentication check
        if (!localStorage.getItem("customer_access")) {
            setError("Please login before placing your order.");
            return;
        }

        if (!formData.full_name.trim()) {
            setError("Please enter your name.");
            return;
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            setError("Please enter a valid 10-digit phone number.");
            return;
        }

        if (cartItems.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        setLoading(true);

        try {
            const orderData = {
                full_name: formData.full_name.trim(),
                phone: formData.phone,
                email: formData.email.trim(),
                payment_method: formData.payment_method,
                items: cartItems.map((item) => ({
                    product_id: item.id,
                    quantity: item.quantity,
                })),
            };

            const response = await customerApi.post(
                "orders/create/",
                orderData
            );

            setOrderSuccess(response.data);
            clearCart();

        } catch (err) {
            console.error("Order creation error:", err);

            if (err.response?.status === 401) {
                setError(
                    "Your customer session has expired. Please login again."
                );
            } else if (err.response?.data) {
                const responseData = err.response.data;

                if (typeof responseData === "string") {
                    setError(responseData);
                } else {
                    setError(
                        responseData.detail ||
                        responseData.message ||
                        responseData.items?.join?.(" ") ||
                        JSON.stringify(responseData)
                    );
                }
            } else {
                setError("Unable to connect to the server. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    // Login is mandatory for checkout.
    // Return to checkout after successful login.
    if (!customerToken) {
        return (
            <Navigate
                to="/login"
                state={{
                    from: location.pathname,
                    message: "Please login to continue checkout.",
                }}
                replace
            />
        );
    }

    // Order success screen
    if (orderSuccess) {
        return (
            <div className="shas-checkout-page shas-checkout-success-page">
                <div className="shas-success-card">

                    <div className="shas-success-icon">
                        <CheckCircle size={64} />
                    </div>

                    <span className="shas-success-label">
                        Order Confirmation
                    </span>

                    <h1>Order Placed Successfully!</h1>

                    <p className="shas-success-message">
                        Thank you for shopping with Sha's.
                        Your order has been successfully received.
                    </p>

                    <div className="shas-success-details">

                        <div className="shas-success-detail">
                            <span>Order Number</span>
                            <strong>{orderSuccess.order_number || orderSuccess.id}</strong>
                        </div>

                        <div className="shas-success-detail">
                            <span>Customer</span>
                            <strong>
                                {orderSuccess.customer_name ||
                                    orderSuccess.message ||
                                    formData.full_name}
                            </strong>
                        </div>

                        <div className="shas-success-detail">
                            <span>Payment Method</span>
                            <strong>
                                {orderSuccess.payment_method === "gpay"
                                    ? "Google Pay"
                                    : "Cash by Hand"}
                            </strong>
                        </div>

                        <div className="shas-success-total">
                            <span>Order Total</span>
                            <strong>
                                ₹{Number(orderSuccess.total_amount || 0).toFixed(2)}
                            </strong>
                        </div>

                    </div>

                    <p className="shas-success-note">
                        Your order details have been saved successfully.
                    </p>

                    <Link to="/my-orders" className="shas-checkout-primary-btn">
                        View My Orders
                    </Link>

                    <Link to="/" className="shas-checkout-primary-btn">
                        Continue Shopping
                    </Link>

                </div>
            </div>
        );
    }

    // Empty cart screen
    if (cartItems.length === 0) {
        return (
            <div className="shas-checkout-page shas-checkout-empty-page">
                <div className="shas-checkout-empty-card">

                    <div className="shas-empty-icon">
                        <ShoppingBag size={42} />
                    </div>

                    <h2>Your Cart is Empty</h2>

                    <p>
                        Please add some products to your cart
                        before proceeding to checkout.
                    </p>

                    <Link to="/" className="shas-checkout-primary-btn">
                        Continue Shopping
                    </Link>

                </div>
            </div>
        );
    }

    return (
        <div className="shas-checkout-page">

            <div className="shas-checkout-container">

                <Link to="/cart" className="shas-checkout-back">
                    <ArrowLeft size={18} />
                    <span>Back to Cart</span>
                </Link>

                <div className="shas-checkout-header">
                    <span className="shas-checkout-eyebrow">
                        Secure Checkout
                    </span>

                    <h1>Complete Your Order</h1>

                    <p>
                        Provide your details and select your preferred
                        payment method.
                    </p>
                </div>

                <div className="shas-checkout-layout">

                    {/* Customer Form */}
                    <div className="shas-checkout-form-column">

                        <form onSubmit={handleSubmit}>

                            <div className="shas-checkout-card">

                                <div className="shas-checkout-section-heading">
                                    <div className="shas-checkout-heading-icon">
                                        <User size={22} />
                                    </div>

                                    <div>
                                        <h2>Customer Information</h2>
                                        <p>Enter your contact details</p>
                                    </div>
                                </div>

                                <div className="shas-checkout-field">
                                    <label htmlFor="full_name">
                                        Full Name <span>*</span>
                                    </label>

                                    <div className="shas-checkout-input-wrapper">
                                        <User size={18} />

                                        <input
                                            id="full_name"
                                            type="text"
                                            name="full_name"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="shas-checkout-field">
                                    <label htmlFor="phone">
                                        Phone Number <span>*</span>
                                    </label>

                                    <div className="shas-checkout-input-wrapper">
                                        <Phone size={18} />

                                        <input
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="10-digit phone number"
                                            maxLength={10}
                                            autoComplete="tel"
                                            inputMode="numeric"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="shas-checkout-field">
                                    <label htmlFor="email">
                                        Email Address
                                        <span className="shas-optional">
                                            Optional
                                        </span>
                                    </label>

                                    <div className="shas-checkout-input-wrapper">
                                        <Mail size={18} />

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            autoComplete="email"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* Payment Methods */}
                            <div className="shas-checkout-card">

                                <div className="shas-checkout-section-heading">
                                    <div className="shas-checkout-heading-icon">
                                        <Banknote size={22} />
                                    </div>

                                    <div>
                                        <h2>Payment Method</h2>
                                        <p>Choose how you would like to pay</p>
                                    </div>
                                </div>

                                <div className="shas-payment-options">

                                    <label
                                        className={`shas-payment-option ${formData.payment_method === "gpay"
                                                ? "shas-payment-selected"
                                                : ""
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="gpay"
                                            checked={formData.payment_method === "gpay"}
                                            onChange={handleChange}
                                        />

                                        <div className="shas-payment-icon gpay-icon">
                                            <Smartphone size={25} />
                                        </div>

                                        <div className="shas-payment-content">
                                            <h3>Google Pay (GPay)</h3>
                                            <p>Payment through UPI</p>
                                        </div>

                                        <div className="shas-payment-radio">
                                            {formData.payment_method === "gpay" && (
                                                <CheckCircle size={20} />
                                            )}
                                        </div>
                                    </label>

                                    <label
                                        className={`shas-payment-option ${formData.payment_method === "cash"
                                                ? "shas-payment-selected"
                                                : ""
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cash"
                                            checked={formData.payment_method === "cash"}
                                            onChange={handleChange}
                                        />

                                        <div className="shas-payment-icon cash-icon">
                                            <Banknote size={25} />
                                        </div>

                                        <div className="shas-payment-content">
                                            <h3>Cash by Hand</h3>
                                            <p>Cash payment</p>
                                        </div>

                                        <div className="shas-payment-radio">
                                            {formData.payment_method === "cash" && (
                                                <CheckCircle size={20} />
                                            )}
                                        </div>
                                    </label>

                                </div>

                            </div>

                            {error && (
                                <div className="shas-checkout-error">
                                    <strong>Unable to place order</strong>
                                    <p>{error}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className={`shas-checkout-submit ${loading ? "shas-checkout-submit-loading" : ""
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <span className="shas-checkout-spinner" />
                                        Placing Order...
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag size={19} />
                                        Place Order
                                    </>
                                )}
                            </button>

                            <div className="shas-checkout-security-note">
                                <ShieldCheck size={18} />
                                <span>
                                    Your order information is securely processed.
                                </span>
                            </div>

                        </form>

                    </div>

                    {/* Order Summary */}
                    <div className="shas-checkout-summary-column">

                        <div className="shas-checkout-summary-card">

                            <div className="shas-summary-header">
                                <div>
                                    <h2>Order Summary</h2>
                                    <p>Review your items</p>
                                </div>

                                <div className="shas-summary-bag-icon">
                                    <ShoppingBag size={22} />
                                </div>
                            </div>

                            <div className="shas-checkout-items">

                                {cartItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="shas-checkout-summary-item"
                                    >
                                        <div className="shas-summary-item-info">
                                            <h3>{item.name}</h3>
                                            <span>Qty: {item.quantity}</span>
                                        </div>

                                        <strong>
                                            ₹{(
                                                Number(item.offer_price || item.price) *
                                                item.quantity
                                            ).toFixed(2)}
                                        </strong>
                                    </div>
                                ))}

                            </div>

                            <div className="shas-checkout-totals">

                                <div className="shas-checkout-total-row">
                                    <span>Items</span>
                                    <span>
                                        {cartItems.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )}
                                    </span>
                                </div>

                                <div className="shas-checkout-total-row">
                                    <span>Subtotal</span>
                                    <span>₹{cartSubtotal.toFixed(2)}</span>
                                </div>

                                <div className="shas-checkout-total-row shas-checkout-grand-total">
                                    <span>Order Total</span>
                                    <strong>₹{cartSubtotal.toFixed(2)}</strong>
                                </div>

                            </div>

                            <div className="shas-checkout-summary-security">
                                <ShieldCheck size={23} />

                                <div>
                                    <strong>Secure Order</strong>
                                    <p>
                                        Your information is protected
                                        and your order is safely recorded.
                                    </p>
                                </div>
                            </div>

                            <div className="shas-checkout-summary-note">
                                <Package size={19} />

                                <p>
                                    Thank you for choosing Sha's.
                                    We appreciate your order!
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;
