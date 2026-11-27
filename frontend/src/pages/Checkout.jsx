import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingBag,
    Smartphone,
    Banknote,
    ShieldCheck,
    CheckCircle,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import api from "../services/api";

function Checkout() {
    const { cartItems, cartSubtotal, clearCart } = useCart();

    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
        email: "",
        payment_method: "gpay",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(null);

    // Handle form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Submit order to Django backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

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

            const response = await api.post("orders/create/", orderData);

            // Save order response before clearing cart
            setOrderSuccess(response.data);

            // Clear cart only after successful API response
            clearCart();

        } catch (err) {
            console.error("Order creation error:", err);

            if (err.response?.data) {
                const responseData = err.response.data;

                if (typeof responseData === "string") {
                    setError(responseData);
                } else if (responseData.items) {
                    const itemErrors = responseData.items;

                    setError(
                        Array.isArray(itemErrors)
                            ? itemErrors.join(" ")
                            : typeof itemErrors === "string"
                                ? itemErrors
                                : JSON.stringify(itemErrors)
                    );
                } else {
                    setError(
                        responseData.detail ||
                        responseData.message ||
                        "Unable to place order. Please check your information."
                    );
                }
            } else {
                setError(
                    "Unable to connect to the server. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    // Successful order screen
    if (orderSuccess) {
        return (
            <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4 py-10">

                <div className="bg-white max-w-lg w-full rounded-3xl shadow-lg p-8 md:p-10 text-center">

                    <CheckCircle
                        size={70}
                        className="mx-auto text-green-600 mb-5"
                    />

                    <h1 className="text-3xl font-bold text-amber-950 mb-3">
                        Order Placed Successfully!
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Thank you for ordering from Sha's Place.
                    </p>

                    <div className="bg-amber-50 rounded-2xl p-5 text-left space-y-3 mb-6">

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-600">
                                Order Number
                            </span>

                            <span className="font-bold text-amber-900">
                                {orderSuccess.order_number}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-600">
                                Customer
                            </span>

                            <span className="font-medium">
                                {orderSuccess.customer_name}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-600">
                                Payment
                            </span>

                            <span className="font-medium">
                                {orderSuccess.payment_method === "gpay"
                                    ? "Google Pay"
                                    : "Cash by Hand"}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-600">
                                Payment Status
                            </span>

                            <span className="text-amber-700 font-medium">
                                {orderSuccess.payment_status}
                            </span>
                        </div>

                        <div className="border-t border-amber-200 pt-3 flex justify-between gap-4">
                            <span className="font-semibold">
                                Order Total
                            </span>

                            <span className="text-xl font-bold text-amber-950">
                                ₹{Number(orderSuccess.total_amount).toFixed(2)}
                            </span>
                        </div>

                    </div>

                    <p className="text-sm text-gray-500 mb-6">
                        Your order details have been saved successfully.
                    </p>

                    <Link
                        to="/"
                        className="block w-full bg-amber-900 text-white py-4 rounded-xl font-semibold hover:bg-amber-800 transition"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>
        );
    }

    // Empty cart screen
    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-amber-50 flex items-center justify-center p-6">

                <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">

                    <ShoppingBag
                        className="mx-auto mb-4 text-amber-800"
                        size={48}
                    />

                    <h2 className="text-2xl font-bold text-gray-800 mb-3">
                        Your Cart is Empty
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Please add products before checkout.
                    </p>

                    <Link
                        to="/"
                        className="inline-block bg-amber-900 text-white px-6 py-3 rounded-xl hover:bg-amber-800"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-amber-50 py-10 px-4">

            <div className="max-w-6xl mx-auto">

                {/* Back to Cart */}
                <Link
                    to="/cart"
                    className="inline-flex items-center gap-2 text-amber-900 mb-6 hover:text-amber-700"
                >
                    <ArrowLeft size={18} />
                    Back to Cart
                </Link>

                <h1 className="text-3xl font-bold text-amber-950 mb-8">
                    Checkout
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Customer Form */}
                    <div className="lg:col-span-2">

                        <form onSubmit={handleSubmit}>

                            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

                                <h2 className="text-xl font-semibold mb-6 text-gray-800">
                                    Customer Information
                                </h2>

                                {/* Name */}
                                <div className="mb-5">

                                    <label className="block text-sm font-medium mb-2">
                                        Customer Name *
                                    </label>

                                    <input
                                        type="text"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                                    />

                                </div>

                                {/* Phone */}
                                <div className="mb-5">

                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number *
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="10-digit phone number"
                                        maxLength="10"
                                        required
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                                    />

                                </div>

                                {/* Email */}
                                <div className="mb-6">

                                    <label className="block text-sm font-medium mb-2">
                                        Email (Optional)
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                                    />

                                </div>

                                {/* Payment */}
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">
                                    Payment Method
                                </h2>

                                <div className="space-y-4">

                                    {/* GPay */}
                                    <label
                                        className={`flex items-center gap-4 border rounded-xl p-5 cursor-pointer transition ${formData.payment_method === "gpay"
                                                ? "border-amber-800 bg-amber-50"
                                                : "border-gray-200"
                                            }`}
                                    >

                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="gpay"
                                            checked={formData.payment_method === "gpay"}
                                            onChange={handleChange}
                                            className="accent-amber-900"
                                        />

                                        <Smartphone
                                            size={30}
                                            className="text-green-600"
                                        />

                                        <div>
                                            <p className="font-semibold text-gray-800">
                                                Google Pay (GPay)
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Payment through UPI
                                            </p>
                                        </div>

                                    </label>

                                    {/* Cash */}
                                    <label
                                        className={`flex items-center gap-4 border rounded-xl p-5 cursor-pointer transition ${formData.payment_method === "cash"
                                                ? "border-amber-800 bg-amber-50"
                                                : "border-gray-200"
                                            }`}
                                    >

                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cash"
                                            checked={formData.payment_method === "cash"}
                                            onChange={handleChange}
                                            className="accent-amber-900"
                                        />

                                        <Banknote
                                            size={30}
                                            className="text-green-600"
                                        />

                                        <div>
                                            <p className="font-semibold text-gray-800">
                                                Cash (By Hand)
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Cash payment
                                            </p>
                                        </div>

                                    </label>

                                </div>

                                {/* API Error */}
                                {error && (
                                    <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                                        {error}
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full mt-8 py-4 rounded-xl font-semibold transition ${loading
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-amber-900 hover:bg-amber-800 text-white"
                                        }`}
                                >
                                    {loading
                                        ? "Placing Order..."
                                        : "Place Order"}
                                </button>

                            </div>

                        </form>

                    </div>

                    {/* Order Summary */}
                    <div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">

                            <h2 className="text-xl font-semibold mb-6">
                                Order Summary
                            </h2>

                            <div className="space-y-4">

                                {cartItems.map((item) => (

                                    <div
                                        key={item.id}
                                        className="flex justify-between gap-4 border-b pb-4"
                                    >

                                        <div>
                                            <p className="font-medium text-gray-800">
                                                {item.name}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>

                                        <p className="font-medium text-gray-800">
                                            ₹
                                            {(
                                                Number(item.offer_price || item.price) *
                                                item.quantity
                                            ).toFixed(2)}
                                        </p>

                                    </div>

                                ))}

                            </div>

                            {/* Summary */}
                            <div className="border-t mt-6 pt-5">

                                <div className="flex justify-between text-gray-600 mb-3">
                                    <span>Items</span>
                                    <span>
                                        {cartItems.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )}
                                    </span>
                                </div>

                                <div className="flex justify-between text-gray-600 mb-3">
                                    <span>Subtotal</span>
                                    <span>
                                        ₹{cartSubtotal.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-xl font-bold text-amber-950 mt-4">
                                    <span>Order Total</span>
                                    <span>
                                        ₹{cartSubtotal.toFixed(2)}
                                    </span>
                                </div>

                            </div>

                            {/* Security */}
                            <div className="flex items-center gap-3 bg-green-50 rounded-xl p-4 mt-6">

                                <ShieldCheck
                                    className="text-green-700"
                                    size={24}
                                />

                                <p className="text-sm text-green-800">
                                    Your order information will be saved securely.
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