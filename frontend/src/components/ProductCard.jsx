
import { useState, useEffect } from "react";
import {
    ShoppingCart,
    ImageOff,
    Check
} from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/product-card.css";

function ProductCard({ product }) {

    const { addToCart } = useCart();

    // Toast notification state
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");

    // Automatically hide toast notification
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

    // Convert relative image path into full URL
    const imageUrl = primaryImage
        ? primaryImage.startsWith("http")
            ? primaryImage
            : `http://127.0.0.1:8000${primaryImage}`
        : null;

    // Calculate product prices
    const originalPrice = Number(product.price);

    const finalPrice = Number(
        product.offer_price || product.price
    );

    // Check whether product has a valid offer
    const hasOffer =
        product.offer_price &&
        Number(product.offer_price) < originalPrice;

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

        <article className="product-card">

            {/* SUCCESS TOAST */}
            {showToast && (

                <div className="product-toast">

                    <div className="product-toast-icon">
                        <Check size={18} />
                    </div>

                    <p>
                        {toastMessage}
                    </p>

                </div>

            )}

            {/* PRODUCT IMAGE */}
            <div className="product-card-image">

                {imageUrl ? (

                    <img
                        src={imageUrl}
                        alt={product.name}
                    />

                ) : (

                    <div className="product-image-placeholder">
                        <ImageOff size={45} />
                    </div>

                )}

                {/* FEATURED BADGE */}
                {product.featured && (

                    <span className="product-featured-badge">
                        Featured
                    </span>

                )}

                {/* OFFER BADGE */}
                {hasOffer && (

                    <span className="product-offer-badge">
                        Special Offer
                    </span>

                )}

                {/* OUT OF STOCK BADGE */}
                {product.stock <= 0 && (

                    <span className="product-out-stock-badge">
                        Out of Stock
                    </span>

                )}

            </div>

            {/* PRODUCT DETAILS */}
            <div className="product-card-details">

                {/* PRODUCT NAME */}
                <h3>
                    {product.name}
                </h3>

                {/* DESCRIPTION */}
                <p className="product-card-description">
                    {product.description}
                </p>

                {/* PRICE */}
                <div className="product-card-price">

                    <span className="product-current-price">
                        ₹{finalPrice.toFixed(2)}
                    </span>

                    {hasOffer && (

                        <span className="product-original-price">
                            ₹{originalPrice.toFixed(2)}
                        </span>

                    )}

                </div>

                {/* STOCK STATUS */}
                {product.stock > 0 && (

                    <p className="product-available-status">
                        <span className="product-status-dot"></span>
                        In Stock
                    </p>

                )}

                {/* ADD TO CART BUTTON */}
                <button
                    onClick={handleAddToCart}
                    disabled={
                        product.stock <= 0 ||
                        product.is_active === false
                    }
                    className="product-add-cart-button"
                >

                    <ShoppingCart size={18} />

                    {product.stock <= 0
                        ? "Out of Stock"
                        : product.is_active === false
                        ? "Unavailable"
                        : "Add to Cart"}

                </button>

            </div>

        </article>

    );
}

export default ProductCard;
