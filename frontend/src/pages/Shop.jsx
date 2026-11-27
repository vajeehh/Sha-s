
import { useEffect, useMemo, useState } from "react";

import api from "../services/api";
import { useCart } from "../context/CartContext";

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
            setError("Unable to load products. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Filter products
    const filteredProducts = useMemo(() => {

        return products.filter((product) => {

            const matchesSearch =
                product.name.toLowerCase().includes(
                    search.toLowerCase()
                );

            const matchesCategory =
                selectedCategory === "all" ||
                String(product.category) === String(selectedCategory) ||
                String(product.category?.id) === String(selectedCategory);

            return matchesSearch && matchesCategory;
        });

    }, [products, search, selectedCategory]);

    // Product image helper
    const getImage = (product) => {
        if (product.image) return product.image;

        if (product.images?.length > 0) {
            return product.images[0].image;
        }

        return null;
    };

    return (
        <div className="min-h-screen bg-[#fffaf5] text-[#75432f]">

            {/* SHOP HERO */}
            <section className="bg-[#f5e6dc] px-6 py-16 text-center">

                <h1 className="text-4xl md:text-5xl font-bold">
                    Our Sweet Shop
                </h1>

                <p className="mt-5 max-w-2xl mx-auto text-[#805843]">
                    Explore our delicious collection of treats
                    and discover your next favourite.
                </p>

            </section>

            {/* SEARCH & FILTER */}
            <section className="max-w-7xl mx-auto px-5 py-10">

                <div className="flex flex-col md:flex-row gap-4">

                    {/* SEARCH */}
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search products..."
                        className="flex-1 border border-[#eadfd5] rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-[#75432f]"
                    />

                    {/* CATEGORY */}
                    <select
                        value={selectedCategory}
                        onChange={(e) =>
                            setSelectedCategory(e.target.value)
                        }
                        className="border border-[#eadfd5] rounded-xl px-5 py-3 bg-white outline-none"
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

                {/* PRODUCTS */}
                <div className="mt-10">

                    {loading && (
                        <p className="text-center py-16">
                            Loading products...
                        </p>
                    )}

                    {error && (
                        <p className="text-center text-red-600 py-10">
                            {error}
                        </p>
                    )}

                    {!loading && !error && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                            {filteredProducts.map((product) => {

                                const image = getImage(product);

                                const hasOffer =
                                    product.offer_price &&
                                    Number(product.offer_price) <
                                    Number(product.price);

                                const finalPrice = hasOffer
                                    ? product.offer_price
                                    : product.price;

                                return (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-2xl overflow-hidden border border-[#eadfd5] shadow-sm hover:shadow-xl transition"
                                    >

                                        {/* IMAGE */}
                                        <div className="relative h-64 bg-[#f5e6dc]">

                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="h-full flex items-center justify-center text-6xl">
                                                    🍰
                                                </div>
                                            )}

                                            {hasOffer && (
                                                <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-2 rounded-full">
                                                    OFFER
                                                </span>
                                            )}

                                        </div>

                                        {/* DETAILS */}
                                        <div className="p-5">

                                            <h3 className="text-lg font-bold">
                                                {product.name}
                                            </h3>

                                            <p className="text-sm text-[#805843] mt-2 line-clamp-3">
                                                {product.description}
                                            </p>

                                            {/* PRICE */}
                                            <div className="flex items-center gap-3 mt-4">

                                                <span className="text-xl font-bold">
                                                    ₹{finalPrice}
                                                </span>

                                                {hasOffer && (
                                                    <span className="text-gray-400 line-through">
                                                        ₹{product.price}
                                                    </span>
                                                )}

                                            </div>

                                            {/* STOCK */}
                                            {product.stock <= 0 && (
                                                <p className="text-red-500 text-sm mt-3">
                                                    Out of stock
                                                </p>
                                            )}

                                            {/* ADD TO CART */}
                                            <button
                                                onClick={() => addToCart(product)}
                                                disabled={
                                                    product.stock <= 0 ||
                                                    product.is_active === false
                                                }
                                                className="w-full mt-5 bg-[#75432f] text-white py-3 rounded-xl hover:bg-[#593222] transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                                            >
                                                {product.stock <= 0
                                                    ? "Out of Stock"
                                                    : "Add to Cart"}
                                            </button>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    )}

                    {!loading &&
                        !error &&
                        filteredProducts.length === 0 && (
                            <div className="text-center py-16">
                                <div className="text-5xl mb-4">
                                    🍰
                                </div>

                                <h3 className="text-xl font-bold">
                                    No Products Found
                                </h3>

                                <p className="mt-3 text-[#805843]">
                                    Try another search or category.
                                </p>
                            </div>
                        )}

                </div>

            </section>

        </div>
    );
}
