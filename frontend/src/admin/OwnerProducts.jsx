import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/owner-products.css";

export default function OwnerDashboard() {

    // =========================
    // STATES
    // =========================
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [deletingIds, setDeletingIds] = useState([]);

    const [editingProduct, setEditingProduct] = useState(null);

    const initialForm = {
        name: "",
        description: "",
        price: "",
        offer_price: "",
        cost_price: "",
        stock: "",
        category: "",
        featured: false,
        is_active: true,
        image: null,
    };

    const [formData, setFormData] = useState(initialForm);

    // =========================
    // LOAD PRODUCTS
    // =========================
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await api.get("products/");

            const data = response.data;

            setProducts(
                Array.isArray(data)
                    ? data
                    : data.results || []
            );

        } catch (error) {

            console.error("Product loading error:", error);

            alert(
                error.response?.data?.detail ||
                "Failed to load products."
            );

        } finally {
            setLoading(false);
        }
    };

    // =========================
    // LOAD CATEGORIES
    // =========================
    const fetchCategories = async () => {
        try {

            const response = await api.get("categories/");

            const data = response.data;

            setCategories(
                Array.isArray(data)
                    ? data
                    : data.results || []
            );

        } catch (error) {

            console.error("Category loading error:", error);
        }
    };

    // =========================
    // INITIAL LOAD
    // =========================
    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // =========================
    // INPUT CHANGE
    // =========================
    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // =========================
    // IMAGE CHANGE
    // =========================
    const handleImageChange = (e) => {

        const file = e.target.files?.[0];

        setFormData((previous) => ({
            ...previous,
            image: file || null,
        }));
    };

    // =========================
    // RESET FORM
    // =========================
    const resetForm = () => {

        setEditingProduct(null);
        setFormData({ ...initialForm });

    };

    // =========================
    // EDIT PRODUCT
    // =========================
    const handleEdit = (product) => {

        setEditingProduct(product);

        setFormData({
            name: product.name ?? "",
            description: product.description ?? "",
            price: product.price ?? "",
            offer_price: product.offer_price ?? "",
            cost_price: product.cost_price ?? "",
            stock: product.stock ?? "",
            category: product.category ?? "",
            featured: product.featured ?? false,
            is_active: product.is_active ?? true,
            image: null,
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // =========================
    // ADD / UPDATE PRODUCT
    // =========================
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (saving) return;

        setSaving(true);

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);
            data.append("price", formData.price);

            data.append(
                "offer_price",
                formData.offer_price || ""
            );

            data.append(
                "cost_price",
                formData.cost_price || ""
            );

            data.append("stock", formData.stock);
            data.append("category", formData.category);

            data.append(
                "featured",
                String(formData.featured)
            );

            data.append(
                "is_active",
                String(formData.is_active)
            );

            if (formData.image) {
                data.append("image", formData.image);
            }

            // UPDATE
            if (editingProduct) {

                await api.patch(
                    `products/${editingProduct.id}/`,
                    data
                );

                alert("Product updated successfully!");

            } else {

                // ADD
                await api.post(
                    "products/",
                    data
                );

                alert("Product added successfully!");
            }

            resetForm();

            await fetchProducts();

        } catch (error) {

            console.error("Product save error:", error);

            console.error(
                "Backend error:",
                error.response?.data
            );

            const errorData = error.response?.data;

            let errorMessage = "Product save failed.";

            if (errorData) {

                if (typeof errorData === "string") {
                    errorMessage = errorData;
                } else if (errorData.detail) {
                    errorMessage = errorData.detail;
                } else {
                    errorMessage = JSON.stringify(errorData);
                }
            }

            alert(errorMessage);

        } finally {

            setSaving(false);
        }
    };

    // =========================
    // DELETE PRODUCT
    // =========================
    const handleDelete = async (product) => {

        if (deletingIds.includes(product.id)) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to permanently delete "${product.name}"?`
        );

        if (!confirmed) return;

        // Prevent multiple delete clicks
        setDeletingIds((previous) => [
            ...previous,
            product.id,
        ]);

        try {

            const response = await api.delete(
                `products/${product.id}/`
            );

            console.log(
                "Delete response:",
                response.status
            );

            // Remove deleted product from frontend
            setProducts((previousProducts) =>
                previousProducts.filter(
                    (item) => item.id !== product.id
                )
            );

            // Reset edit form if this product is being edited
            if (editingProduct?.id === product.id) {
                resetForm();
            }

            alert("Product deleted successfully!");

        } catch (error) {

            console.error(
                "Delete product error:",
                error
            );

            console.error(
                "Delete server response:",
                error.response?.data
            );

            const status = error.response?.status;

            let message = "Product deletion failed.";

            if (status === 401) {
                message = "Authentication expired. Please login again.";
            } else if (status === 403) {
                message = "You don't have permission to delete this product.";
            } else if (status === 404) {
                message = "Product not found. Please refresh the product list.";
            } else if (status === 405) {
                message = "DELETE method is not allowed by the backend API.";
            } else if (error.response?.data?.detail) {
                message = error.response.data.detail;
            } else if (!error.response) {
                message = "Cannot connect to the server.";
            }

            alert(message);

        } finally {

            setDeletingIds((previous) =>
                previous.filter(
                    (id) => id !== product.id
                )
            );
        }
    };

    // =========================
    // PRODUCT DASHBOARD
    // =========================
    return (

        <div className="owner-product-dashboard">

            <h1>Sha's Product Management</h1>

            {/* PRODUCT FORM */}

            <div className="product-form-container">

                <h2>
                    {editingProduct
                        ? "Edit Product"
                        : "Add New Product"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Product Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="offer_price"
                        placeholder="Offer Price"
                        value={formData.offer_price}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="cost_price"
                        placeholder="Cost Price"
                        value={formData.cost_price}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock Quantity"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />

                    {/* CATEGORY */}

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Category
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

                    {/* IMAGE */}

                    <label>
                        Product Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />

                    {editingProduct && (
                        <small>
                            Select an image only if you want
                            to replace the existing image.
                        </small>
                    )}

                    {/* FEATURED */}

                    <label>

                        <input
                            type="checkbox"
                            name="featured"
                            checked={formData.featured}
                            onChange={handleChange}
                        />

                        Featured Product

                    </label>

                    {/* ACTIVE */}

                    <label>

                        <input
                            type="checkbox"
                            name="is_active"
                            checked={formData.is_active}
                            onChange={handleChange}
                        />

                        Active Product

                    </label>

                    {/* FORM BUTTONS */}

                    <div className="product-form-buttons">

                        <button
                            type="submit"
                            disabled={saving}
                        >

                            {saving
                                ? "Saving..."
                                : editingProduct
                                    ? "Update Product"
                                    : "Add Product"}

                        </button>

                        {editingProduct && (

                            <button
                                type="button"
                                onClick={resetForm}
                            >
                                Cancel Edit
                            </button>

                        )}

                    </div>

                </form>

            </div>

            {/* PRODUCT LIST */}

            <div className="product-list-container">

                <h2>Products</h2>

                <button
                    type="button"
                    onClick={fetchProducts}
                    disabled={loading}
                >
                    {loading
                        ? "Refreshing..."
                        : "Refresh Products"}
                </button>

                {loading ? (

                    <p>Loading products...</p>

                ) : products.length === 0 ? (

                    <p>No products available.</p>

                ) : (

                    <div className="owner-product-list">

                        {products.map((product) => (

                            <div
                                className="owner-product-row"
                                key={product.id}
                            >

                                {/* IMAGE */}

                                {product.image && (

                                    <img
                                        src={
                                            product.image.startsWith("http")
                                                ? product.image
                                                : `https://sha-s-production.up.railway.app${product.image}`
                                        }
                                        alt={product.name}
                                    />

                                )}

                                {/* PRODUCT DETAILS */}

                                <div className="owner-product-details">

                                    <h3>
                                        {product.name}
                                    </h3>

                                    <p>
                                        Price: ₹{product.price}
                                    </p>

                                    <p>
                                        Offer Price: ₹{product.offer_price}
                                    </p>

                                    <p>
                                        Cost Price: ₹{product.cost_price}
                                    </p>

                                    <p>
                                        Stock: {product.stock}
                                    </p>

                                    <p>
                                        ID: {product.id}
                                    </p>

                                    <p>
                                        Status: {
                                            product.is_active
                                                ? "Active"
                                                : "Inactive"
                                        }
                                    </p>

                                </div>

                                {/* ACTION BUTTONS */}

                                <div className="owner-product-actions">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleEdit(product)
                                        }
                                        disabled={
                                            deletingIds.includes(product.id)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDelete(product)
                                        }
                                        disabled={
                                            deletingIds.includes(product.id)
                                        }
                                    >

                                        {deletingIds.includes(product.id)
                                            ? "Deleting..."
                                            : "Delete"}

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}