
import { useState, useEffect } from "react";
import { ShoppingCart, ImageOff, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

    const { addToCart } = useCart();

    // Toast notification state
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");

    // Automatically hide notification
    useEffect(() => {
        if (!showToast) return;

        const timer = setTimeout(() => {
            setShowToast(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, [showToast]);

    // Get primary product image
    const primaryImage =
        product.images?.find((img) => img.is_primary)?.image ||
        product.images?.[0]?.image;

    // Convert image path into full URL
    const imageUrl = primaryImage
        ? primaryImage.startsWith("http")
            ? primaryImage
            : `http://127.0.0.1:8000${primaryImage}`
        : null;

    // Calculate price
    const finalPrice = Number(
        product.offer_price || product.price
    );

    const originalPrice = Number(product.price);

    // Add product to cart
    const handleAddToCart = () => {

        if (product.stock <= 0) {
            setToastMessage("Product is out of stock!");
            setShowToast(true);
            return;
        }

        addToCart(product);

        setToastMessage(`${product.name} added to cart!`);
        setShowToast(true);
    };

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Success Toast */}
            {showToast && (
                <div className="absolute left-3 right-3 top-3 z-30 flex items-center gap-3 rounded-xl bg-green-600 px-4 py-3 text-white shadow-lg animate-in fade-in duration-300">

                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-green-600">
                        <Check size={18} />
                    </div>

                    <p className="text-sm font-medium">
                        {toastMessage}
                    </p>

                </div>
            )}

            {/* Product Image */}
            <div className="relative h-64 overflow-hidden bg-gray-100">

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                        <ImageOff size={40} />
                    </div>
                )}

                {/* Featured Badge */}
                {product.featured && (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                        Featured
                    </span>
                )}

                {/* Out of Stock */}
                {product.stock <= 0 && (
                    <span className="absolute right-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                        Out of Stock
                    </span>
                )}

            </div>

            {/* Product Details */}
            <div className="p-5">

                {/* Product Name */}
                <h3 className="mb-2 text-lg font-semibold text-gray-800">
                    {product.name}
                </h3>

                {/* Description */}
                <p className="mb-4 line-clamp-2 text-sm text-gray-500">
                    {product.description}
                </p>

                {/* Price */}
                <div className="mb-4 flex items-center gap-3">

                    <span className="text-xl font-bold text-rose-600">
                        ₹{finalPrice.toFixed(2)}
                    </span>

                    {product.offer_price &&
                        Number(product.offer_price) < originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ₹{originalPrice.toFixed(2)}
                            </span>
                        )}

                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#75432f] px-4 py-3 font-medium text-white transition hover:bg-[#593222] disabled:cursor-not-allowed disabled:bg-gray-400"
                >

                    <ShoppingCart size={18} />

                    {product.stock <= 0
                        ? "Out of Stock"
                        : "Add to Cart"}

                </button>

            </div>

        </div>
    );
}

export default ProductCard;
