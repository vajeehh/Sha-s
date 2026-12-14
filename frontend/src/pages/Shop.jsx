
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import { useCart } from "../context/CartContext";
import "../styles/shop.css";

const IMAGE_BASE_URL = "https://sha-s-production.up.railway.app";

export default function Shop() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();

    useEffect(() => {
        loadShop();
    }, []);

    const loadShop = async () => {
        try {
            setLoading(true);
            setError("");

            const [productResponse, categoryResponse] =
                await Promise.all([
                    api.get("products/"),
                    api.get("categories/")
                ]);

            setProducts(
                Array.isArray(productResponse.data)
                    ? productResponse.data
                    : productResponse.data.results || []
            );

            setCategories(
                Array.isArray(categoryResponse.data)
                    ? categoryResponse.data
                    : categoryResponse.data.results || []
            );

        } catch (err) {
            console.error("Shop loading error:", err);
            setError("Unable to load products. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Search and category filtering
    const filteredProducts = useMemo(() => {

        return products.filter((product) => {

            const matchesSearch =
                (product.name || "")
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === "all" ||
                String(product.category) === String(selectedCategory) ||
                String(product.category?.id) === String(selectedCategory);

            return matchesSearch && matchesCategory;
        });

    }, [products, search, selectedCategory]);

    // Get primary image
    const getImage = (product) => {

        const primaryImage =
            product.images?.find((img) => img.is_primary) ||
            product.images?.[0];

        const image = primaryImage?.image || product.image;

        if (!image) return null;

        return image.startsWith("http")
            ? image
            : `${IMAGE_BASE_URL}${image}`;
    };

    const hasOffer = (product) => {
        return (
            product.offer_price &&
            Number(product.offer_price) < Number(product.price)
        );
    };

    const getFinalPrice = (product) => {
        return hasOffer(product)
            ? product.offer_price
            : product.price;
    };

    return (
        <div className="shop-page">

            {/* SHOP HERO */}
            <section className="shop-hero">
                <div className="shop-hero-content">

                    <span className="shop-eyebrow">
                        WELCOME TO SHA'S
                    </span>

                    <h1>Our Sweet Shop</h1>

                    <p>
                        Explore our delicious collection of treats
                        and discover your next favourite.
                    </p>

                </div>
            </section>

            {/* SHOP CONTENT */}
            <section className="shop-container">

                {/* SEARCH AND CATEGORY */}
                <div className="shop-filter-bar">

                    <div className="shop-search-box">

                        <span className="shop-search-icon">
                            🔍
                        </span>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                        />

                    </div>

                    <div className="shop-category-box">

                        <select
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value)
                            }
                        >
                            <option value="all">
                                All Categories
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}

                        </select>

                    </div>

                </div>

                {/* RESULTS */}
                {!loading && !error && (
                    <div className="shop-results-info">
                        <p>
                            Showing <strong>{filteredProducts.length}</strong> products
                        </p>
                    </div>
                )}

                {/* LOADING */}
                {loading && (
                    <div className="shop-status">
                        <div className="shop-loader"></div>
                        <p>Loading products...</p>
                    </div>
                )}

                {/* ERROR */}
                {error && (
                    <div className="shop-error">
                        <p>{error}</p>

                        <button onClick={loadShop}>
                            Try Again
                        </button>
                    </div>
                )}

                {/* PRODUCT GRID */}
                {!loading && !error && filteredProducts.length > 0 && (

                    <div className="shop-product-grid">

                        {filteredProducts.map((product) => {

                            const image = getImage(product);
                            const offer = hasOffer(product);
                            const finalPrice = getFinalPrice(product);

                            return (

                                <article
                                    key={product.id}
                                    className="shop-product-card"
                                >

                                    {/* PRODUCT IMAGE */}
                                    <Link
                                        to={`/product/${product.id}`}
                                        className="shop-product-image"
                                    >

                                        {image ? (
                                            <img
                                                src={image}
                                                alt={product.name}
                                            />
                                        ) : (
                                            <div className="shop-image-placeholder">
                                                🍰
                                            </div>
                                        )}

                                        {offer && (
                                            <span className="shop-offer-badge">
                                                SPECIAL OFFER
                                            </span>
                                        )}

                                        {product.stock <= 0 && (
                                            <span className="shop-stock-badge">
                                                SOLD OUT
                                            </span>
                                        )}

                                    </Link>

                                    {/* PRODUCT DETAILS */}
                                    <div className="shop-product-details">

                                        <h3>
                                            {product.name}
                                        </h3>

                                        <p className="shop-product-description">
                                            {product.description}
                                        </p>

                                        {/* PRICE */}
                                        <div className="shop-price-container">

                                            <span className="shop-current-price">
                                                ₹{finalPrice}
                                            </span>

                                            {offer && (
                                                <span className="shop-original-price">
                                                    ₹{product.price}
                                                </span>
                                            )}

                                        </div>

                                        {product.stock > 0 && (
                                            <p className="shop-stock-info">
                                                Available
                                            </p>
                                        )}

                                        {/* VIEW DETAILS */}
                                        <Link
                                            to={`/product/${product.id}`}
                                            className="shop-view-details"
                                        >
                                            View Details
                                        </Link>

                                        {/* ADD TO CART */}
                                        <button
                                            className="shop-add-to-cart"
                                            onClick={() => addToCart(product)}
                                            disabled={
                                                product.stock <= 0 ||
                                                product.is_active === false
                                            }
                                        >
                                            {product.stock <= 0
                                                ? "Out of Stock"
                                                : product.is_active === false
                                                    ? "Unavailable"
                                                    : "Add to Cart"}
                                        </button>

                                    </div>

                                </article>

                            );
                        })}

                    </div>
                )}

                {/* EMPTY RESULTS */}
                {!loading &&
                    !error &&
                    filteredProducts.length === 0 && (

                        <div className="shop-empty-state">

                            <div className="shop-empty-icon">
                                🍰
                            </div>

                            <h3>No Products Found</h3>

                            <p>
                                Try another search or category.
                            </p>

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setSelectedCategory("all");
                                }}
                            >
                                Clear Filters
                            </button>

                        </div>
                    )}

            </section>

        </div>
    );
}
