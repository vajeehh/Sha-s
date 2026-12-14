
import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/owner-products.css";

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
};

const API_IMAGE_URL = "https://sha-s-production.up.railway.app";

export default function OwnerProducts() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState(initialForm);
    const [selectedImages, setSelectedImages] = useState([]);
    const [primaryIndex, setPrimaryIndex] = useState(0);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deletingIds, setDeletingIds] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [deletingImageIds, setDeletingImageIds] = useState([]);

    // ========================================================
    // LOAD PRODUCTS
    // ========================================================

    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await api.get("products/");
            const data = response.data;

            setProducts(
                Array.isArray(data) ? data : data.results || []
            );

        } catch (error) {
            console.error("Product loading error:", error);
            alert("Failed to load products.");
        } finally {
            setLoading(false);
        }
    };

    // ========================================================
    // LOAD CATEGORIES
    // ========================================================

    const fetchCategories = async () => {
        try {
            const response = await api.get("categories/");
            const data = response.data;

            setCategories(
                Array.isArray(data) ? data : data.results || []
            );

        } catch (error) {
            console.error("Category loading error:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // ========================================================
    // FORM INPUT CHANGES
    // ========================================================

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // ========================================================
    // MULTIPLE IMAGE SELECTION
    // ========================================================

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);

        const validFiles = files.filter(
            (file) => file.type.startsWith("image/")
        );

        setSelectedImages((previous) => [
            ...previous,
            ...validFiles,
        ]);

        e.target.value = "";
    };

    // ========================================================
    // REMOVE SELECTED IMAGE
    // ========================================================

    const removeSelectedImage = (index) => {

        setSelectedImages((previous) =>
            previous.filter((_, i) => i !== index)
        );

        if (primaryIndex === index) {
            setPrimaryIndex(0);
        } else if (primaryIndex > index) {
            setPrimaryIndex((previous) => previous - 1);
        }
    };

    // ========================================================
    // RESET FORM
    // ========================================================

    const resetForm = () => {
        setEditingProduct(null);
        setFormData({ ...initialForm });
        setSelectedImages([]);
        setPrimaryIndex(0);
    };

    // ========================================================
    // EDIT PRODUCT
    // ========================================================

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
        });

        setSelectedImages([]);
        setPrimaryIndex(0);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // ========================================================
    // UPLOAD MULTIPLE IMAGES
    // ========================================================

    const uploadImages = async (productId) => {

        for (let index = 0; index < selectedImages.length; index++) {

            const data = new FormData();

            data.append("product", String(productId));
            data.append("image", selectedImages[index]);

            data.append(
                "alt_text",
                `${formData.name} - Image ${index + 1}`
            );

            data.append(
                "is_primary",
                String(index === primaryIndex)
            );

            await api.post("product-images/", data);
        }
    };

    // ========================================================
    // ADD OR UPDATE PRODUCT
    // ========================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (saving) return;

        setSaving(true);

        try {

            let productId;

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, String(value));
            });

            if (editingProduct) {

                await api.patch(
                    `products/${editingProduct.id}/`,
                    data
                );

                productId = editingProduct.id;

            } else {

                const response = await api.post(
                    "products/",
                    data
                );

                productId = response.data.id;
            }

            if (selectedImages.length > 0) {
                await uploadImages(productId);
            }

            alert(
                editingProduct
                    ? "Product updated successfully!"
                    : "Product added successfully!"
            );

            resetForm();
            await fetchProducts();

        } catch (error) {

            console.error("Product save error:", error);
            console.error("Backend response:", error.response?.data);

            const details = error.response?.data;

            alert(
                details?.detail ||
                (details
                    ? JSON.stringify(details)
                    : "Product save failed.")
            );

        } finally {
            setSaving(false);
        }
    };

    // ========================================================
    // DELETE EXISTING PRODUCT IMAGE
    // ========================================================

    const handleDeleteImage = async (image) => {

        if (!window.confirm("Delete this product image?")) return;

        setDeletingImageIds((previous) => [
            ...previous,
            image.id,
        ]);

        try {

            await api.delete(`product-images/${image.id}/`);

            await fetchProducts();

            if (editingProduct) {

                const response = await api.get(
                    `products/${editingProduct.id}/`
                );

                setEditingProduct(response.data);
            }

            alert("Image deleted successfully!");

        } catch (error) {

            console.error("Image delete error:", error);

            alert(
                error.response?.data?.detail ||
                "Unable to delete image."
            );

        } finally {

            setDeletingImageIds((previous) =>
                previous.filter((id) => id !== image.id)
            );
        }
    };

    // ========================================================
    // DELETE OR ARCHIVE PRODUCT
    // ========================================================

    const handleDelete = async (product) => {

        if (deletingIds.includes(product.id)) return;

        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${product.name}"?\n\nIf this product is linked to previous orders, it will be archived to preserve order history.`
        );

        if (!confirmDelete) return;

        setDeletingIds((previous) => [
            ...previous,
            product.id,
        ]);

        try {

            const response = await api.delete(
                `products/${product.id}/`
            );

            if (editingProduct?.id === product.id) {
                resetForm();
            }

            await fetchProducts();

            if (response.data.archived) {

                alert(
                    response.data.message ||
                    "Product archived successfully. Previous orders are preserved."
                );

            } else {

                alert(
                    response.data.message ||
                    "Product deleted permanently!"
                );
            }

        } catch (error) {

            console.error("Product deletion error:", error);
            console.error("Backend response:", error.response?.data);

            alert(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Product deletion failed."
            );

        } finally {

            setDeletingIds((previous) =>
                previous.filter((id) => id !== product.id)
            );
        }
    };

    // ========================================================
    // IMAGE URL HELPER
    // FIX HTTP TO HTTPS
    // ========================================================

    const getImageUrl = (image) => {

        if (!image) return "";

        // Already HTTPS
        if (image.startsWith("https://")) {
            return image;
        }

        // Convert HTTP to HTTPS
        if (image.startsWith("http://")) {
            return image.replace(
                "http://",
                "https://"
            );
        }

        // Relative image path
        const cleanPath = image.startsWith("/")
            ? image
            : `/${image}`;

        return `${API_IMAGE_URL}${cleanPath}`;
    };

    // ========================================================
    // RENDER
    // ========================================================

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

                <form onSubmit={handleSubmit}>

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

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Select Category</option>

                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>
                        ))}

                    </select>

                    {/* MULTIPLE IMAGE UPLOAD */}

                    <label>Product Images – Select Multiple</label>

                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                    />

                    <p>
                        Selected images: {selectedImages.length}
                    </p>

                    {/* IMAGE PREVIEW */}

                    {selectedImages.length > 0 && (

                        <div className="selected-image-grid">

                            {selectedImages.map((file, index) => (

                                <div
                                    key={`${file.name}-${index}`}
                                    className="selected-image-item"
                                >

                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt={file.name}
                                        style={{
                                            width: "120px",
                                            height: "120px",
                                            objectFit: "cover",
                                        }}
                                    />

                                    <p>{file.name}</p>

                                    <label>
                                        <input
                                            type="radio"
                                            name="primaryImage"
                                            checked={primaryIndex === index}
                                            onChange={() =>
                                                setPrimaryIndex(index)
                                            }
                                        />

                                        Primary Image
                                    </label>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeSelectedImage(index)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}

                        </div>
                    )}

                    {/* EXISTING IMAGES */}

                    {editingProduct?.images?.length > 0 && (

                        <div>

                            <h3>Existing Product Images</h3>

                            <div className="selected-image-grid">

                                {editingProduct.images.map((image) => (

                                    <div
                                        key={image.id}
                                        className="selected-image-item"
                                    >

                                        <img
                                            src={getImageUrl(image.image)}
                                            alt={
                                                image.alt_text ||
                                                editingProduct.name
                                            }
                                            style={{
                                                width: "120px",
                                                height: "120px",
                                                objectFit: "cover",
                                            }}
                                        />

                                        <p>
                                            {image.is_primary
                                                ? "Primary"
                                                : "Secondary"}
                                        </p>

                                        <button
                                            type="button"
                                            disabled={deletingImageIds.includes(image.id)}
                                            onClick={() =>
                                                handleDeleteImage(image)
                                            }
                                        >
                                            {deletingImageIds.includes(image.id)
                                                ? "Deleting..."
                                                : "Delete Image"}
                                        </button>

                                    </div>
                                ))}

                            </div>

                        </div>
                    )}

                    {/* PRODUCT OPTIONS */}

                    <label>
                        <input
                            type="checkbox"
                            name="featured"
                            checked={formData.featured}
                            onChange={handleChange}
                        />
                        Featured Product
                    </label>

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

                        {products.map((product) => {

                            const primaryImage =
                                product.images?.find(
                                    (image) => image.is_primary
                                ) || product.images?.[0];

                            return (

                                <div
                                    className="owner-product-row"
                                    key={product.id}
                                >

                                    {primaryImage?.image && (

                                        <img
                                            src={getImageUrl(primaryImage.image)}
                                            alt={product.name}
                                        />

                                    )}

                                    <div className="owner-product-details">

                                        <h3>{product.name}</h3>

                                        <p>Price: ₹{product.price}</p>
                                        <p>Offer Price: ₹{product.offer_price}</p>
                                        <p>Cost Price: ₹{product.cost_price}</p>
                                        <p>Stock: {product.stock}</p>

                                        <p>
                                            Images: {product.images?.length || 0}
                                        </p>

                                        <p>ID: {product.id}</p>

                                        <p>
                                            Status: {
                                                product.is_active
                                                    ? "Active"
                                                    : "Inactive"
                                            }
                                        </p>

                                    </div>

                                    {/* PRODUCT ACTIONS */}

                                    <div className="owner-product-actions">

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(product)}
                                            disabled={deletingIds.includes(product.id)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(product)}
                                            disabled={deletingIds.includes(product.id)}
                                            className="delete-product-btn"
                                        >
                                            {deletingIds.includes(product.id)
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>

                                </div>
                            );
                        })}

                    </div>
                )}

            </div>

        </div>
    );
}
