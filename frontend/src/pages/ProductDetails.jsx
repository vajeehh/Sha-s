
import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import api from "../services/api";
import { useCart } from "../context/CartContext";

import "../styles/product-details.css";

const IMAGE_BASE_URL = "https://sha-s-production.up.railway.app";

export default function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [touchStart, setTouchStart] = useState(null);

    // Load selected product
    useEffect(() => {

        const loadProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`products/${id}/`);

                setProduct(response.data);
                setActiveIndex(0);

            } catch (err) {
                console.error("Product details error:", err);
                setError("Unable to load this product.");
            } finally {
                setLoading(false);
            }
        };

        loadProduct();

    }, [id]);

    // Primary image first
    const images = useMemo(() => {

        if (!product?.images) return [];

        return [...product.images].sort(
            (a, b) => Number(b.is_primary) - Number(a.is_primary)
        );

    }, [product]);

    // Image URL
    const getImageUrl = (image) => {

        if (!image) return "";

        return image.startsWith("http")
            ? image
            : `${IMAGE_BASE_URL}${image}`;

    };

    // Next image
    const nextImage = () => {

        if (images.length <= 1) return;

        setActiveIndex((previous) =>
            (previous + 1) % images.length
        );
    };

    // Previous image
    const previousImage = () => {

        if (images.length <= 1) return;

        setActiveIndex((previous) =>
            (previous - 1 + images.length) % images.length
        );
    };

    // Mobile swipe
    const handleTouchStart = (e) => {

        setTouchStart(e.changedTouches[0].clientX);

    };

    const handleTouchEnd = (e) => {

        if (touchStart === null) return;

        const touchEnd = e.changedTouches[0].clientX;
        const difference = touchStart - touchEnd;

        if (Math.abs(difference) > 45) {

            if (difference > 0) {
                nextImage();
            } else {
                previousImage();
            }

        }

        setTouchStart(null);

    };

    // Offer price
    const hasOffer =
        product?.offer_price &&
        Number(product.offer_price) < Number(product.price);

    const finalPrice = hasOffer
        ? product.offer_price
        : product?.price;

    // Loading
    if (loading) {
        return (
            <div className="product-details-status">
                Loading product...
            </div>
        );
    }

    // Error
    if (error || !product) {
        return (
            <div className="product-details-status">
                <h2>{error || "Product not found."}</h2>

                <button onClick={() => navigate("/shop")}>
                    Back to Shop
                </button>
            </div>
        );
    }

    const currentImage = images[activeIndex];

    return (

        <div className="product-details-page">

            <button
                className="product-back-button"
                onClick={() => navigate("/shop")}
            >
                ← Back to Shop
            </button>

            <div className="product-details-container">

                {/* IMAGE GALLERY */}

                <div className="product-gallery">

                    <div
                        className="product-main-image"
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >

                        {currentImage?.image ? (

                            <img
                                key={currentImage.id}
                                src={getImageUrl(currentImage.image)}
                                alt={
                                    currentImage.alt_text ||
                                    product.name
                                }
                            />

                        ) : (

                            <div className="product-no-image">
                                🍰
                            </div>

                        )}

                        {images.length > 1 && (
                            <>
                                <button
                                    className="gallery-arrow gallery-prev"
                                    onClick={previousImage}
                                    aria-label="Previous image"
                                >
                                    ‹
                                </button>

                                <button
                                    className="gallery-arrow gallery-next"
                                    onClick={nextImage}
                                    aria-label="Next image"
                                >
                                    ›
                                </button>
                            </>
                        )}

                        {images.length > 0 && (
                            <span className="gallery-counter">
                                {activeIndex + 1} / {images.length}
                            </span>
                        )}

                    </div>

                    {/* THUMBNAILS */}

                    {images.length > 1 && (

                        <div className="product-thumbnails">

                            {images.map((image, index) => (

                                <button
                                    key={image.id}
                                    className={`product-thumbnail ${activeIndex === index
                                            ? "active"
                                            : ""
                                        }`}
                                    onClick={() => setActiveIndex(index)}
                                >

                                    <img
                                        src={getImageUrl(image.image)}
                                        alt={`${product.name} ${index + 1}`}
                                    />

                                </button>

                            ))}

                        </div>

                    )}

                    {images.length > 1 && (
                        <p className="gallery-swipe-hint">
                            Swipe or select thumbnails to view images
                        </p>
                    )}

                </div>

                {/* PRODUCT INFORMATION */}

                <div className="product-info">

                    <span className="product-brand">
                        SHA'S COLLECTION
                    </span>

                    <h1>{product.name}</h1>

                    <div className="product-detail-price">

                        <strong>₹{finalPrice}</strong>

                        {hasOffer && (
                            <del>₹{product.price}</del>
                        )}

                    </div>

                    {hasOffer && (
                        <span className="product-offer-label">
                            SPECIAL OFFER
                        </span>
                    )}

                    <div className="product-detail-divider" />

                    <h3>Product Description</h3>

                    <p className="product-detail-description">
                        {product.description}
                    </p>

                    <div className="product-detail-stock">

                        {product.stock > 0 ? (
                            <span className="in-stock">
                                In Stock – {product.stock} available
                            </span>
                        ) : (
                            <span className="out-stock">
                                Out of Stock
                            </span>
                        )}

                    </div>

                    <button
                        className="product-detail-cart-button"
                        onClick={() => addToCart(product)}
                        disabled={
                            product.stock <= 0 ||
                            product.is_active === false
                        }
                    >
                        {product.stock <= 0
                            ? "Out of Stock"
                            : "Add to Cart"}
                    </button>

                </div>

            </div>

        </div>
    );
}
