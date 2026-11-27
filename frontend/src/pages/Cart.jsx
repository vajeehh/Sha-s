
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
            product.images?.[0]?.image;

        if (!primaryImage) return null;

        return primaryImage.startsWith("http")
            ? primaryImage
            : `http://127.0.0.1:8000${primaryImage}`;
    };

    // Empty Cart
    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-[#fffaf5] px-4 py-20">

                <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-sm border border-[#eadfd5]">

                    <div className="mb-6 flex justify-center">
                        <div className="rounded-full bg-rose-100 p-6">
                            <ShoppingCart
                                size={50}
                                className="text-[#75432f]"
                            />
                        </div>
                    </div>

                    <h1 className="mb-3 text-3xl font-bold text-[#75432f]">
                        Your Cart is Empty
                    </h1>

                    <p className="mb-8 text-gray-500">
                        Discover our delicious desserts and add
                        your favourites to your cart.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#75432f] px-6 py-3 font-semibold text-white transition hover:bg-[#593222]"
                    >
                        <ShoppingBag size={20} />
                        Explore Products
                    </Link>

                </div>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fffaf5] px-4 py-10 md:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10">

                    <Link
                        to="/"
                        className="mb-5 inline-flex items-center gap-2 text-sm text-[#75432f] hover:text-rose-600"
                    >
                        <ArrowLeft size={18} />
                        Continue Shopping
                    </Link>

                    <h1 className="text-3xl font-bold text-[#75432f] md:text-4xl">
                        Shopping Cart
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Review your delicious selections.
                    </p>

                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Cart Products */}
                    <div className="space-y-5 lg:col-span-2">

                        {cartItems.map((item) => {

                            const price = Number(
                                item.offer_price || item.price
                            );

                            const image = getImage(item);

                            return (
                                <div
                                    key={item.id}
                                    className="rounded-2xl border border-[#eadfd5] bg-white p-4 shadow-sm sm:p-6"
                                >

                                    <div className="flex flex-col gap-5 sm:flex-row">

                                        {/* Product Image */}
                                        <div className="h-36 w-full overflow-hidden rounded-xl bg-gray-100 sm:w-36 sm:flex-shrink-0">

                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-gray-400">
                                                    No Image
                                                </div>
                                            )}

                                        </div>

                                        {/* Product Details */}
                                        <div className="flex flex-1 flex-col justify-between">

                                            <div>

                                                <h2 className="text-lg font-semibold text-[#75432f]">
                                                    {item.name}
                                                </h2>

                                                <p className="mt-2 text-sm text-gray-500">
                                                    Unit Price
                                                </p>

                                                <p className="font-semibold text-rose-600">
                                                    ₹{price.toFixed(2)}
                                                </p>

                                            </div>

                                            {/* Controls */}
                                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                                                {/* Quantity */}
                                                <div className="flex items-center gap-3 rounded-xl border border-[#eadfd5] p-2">

                                                    <button
                                                        onClick={() =>
                                                            decreaseQuantity(item.id)
                                                        }
                                                        aria-label="Decrease quantity"
                                                        className="rounded-md p-1 hover:bg-rose-100"
                                                    >
                                                        <Minus size={18} />
                                                    </button>

                                                    <span className="min-w-8 text-center font-semibold">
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
                                                        className="rounded-md p-1 hover:bg-rose-100 disabled:opacity-40"
                                                    >
                                                        <Plus size={18} />
                                                    </button>

                                                </div>

                                                {/* Item Total */}
                                                <div className="text-lg font-bold text-[#75432f]">
                                                    ₹{(price * item.quantity).toFixed(2)}
                                                </div>

                                                {/* Remove */}
                                                <button
                                                    onClick={() =>
                                                        removeFromCart(item.id)
                                                    }
                                                    className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700"
                                                >
                                                    <Trash2 size={18} />
                                                    Remove
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                </div>
                            );
                        })}

                        {/* Delivery Note */}
                        <div className="flex items-start gap-4 rounded-2xl border border-[#eadfd5] bg-white p-5">

                            <Truck
                                className="mt-1 text-[#75432f]"
                                size={24}
                            />

                            <div>

                                <h3 className="font-semibold text-[#75432f]">
                                    Freshly prepared for you
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Delivery details and availability
                                    will be confirmed during checkout.
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">

                        <div className="sticky top-24 rounded-2xl border border-[#eadfd5] bg-white p-6 shadow-sm">

                            <h2 className="mb-6 text-xl font-bold text-[#75432f]">
                                Order Summary
                            </h2>

                            {/* Items */}
                            <div className="mb-4 flex justify-between text-gray-600">

                                <span>Items</span>

                                <span>
                                    {cartItems.reduce(
                                        (total, item) => total + item.quantity,
                                        0
                                    )}
                                </span>

                            </div>

                            {/* Subtotal */}
                            <div className="mb-4 flex justify-between text-gray-600">

                                <span>Subtotal</span>

                                <span>
                                    ₹{cartSubtotal.toFixed(2)}
                                </span>

                            </div>

                            {/* Delivery */}
                            <div className="mb-4 flex justify-between text-gray-600">

                                <span>Delivery</span>

                                <span className="text-sm">
                                    At checkout
                                </span>

                            </div>

                            {/* Total */}
                            <div className="border-t border-[#eadfd5] pt-5">

                                <div className="flex justify-between text-lg font-bold text-[#75432f]">

                                    <span>Total</span>

                                    <span>
                                        ₹{cartSubtotal.toFixed(2)}
                                    </span>

                                </div>

                            </div>
                            <Link
                                to="/checkout"
                                className="block w-full rounded-xl bg-amber-900 px-6 py-4 text-center font-semibold text-white transition hover:bg-amber-800"
                            >
                                Proceed to Checkout
                            </Link>

                            {/* Continue Shopping */}
                            <Link
                                to="/"
                                className="mt-4 block text-center text-sm text-gray-500 hover:text-rose-600"
                            >
                                Continue Shopping
                            </Link>

                            {/* Secure Info */}
                            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">

                                <ShieldCheck size={16} />

                                <span>Secure shopping experience</span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
