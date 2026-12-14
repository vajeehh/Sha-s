
import { useEffect, useState } from "react";
import api from "../services/api";
import { Plus, Pencil, Trash2, X, Image, RefreshCw } from "lucide-react";
import "../styles/owner-categories.css";

const MEDIA_BASE_URL = "https://sha-s-production.up.railway.app";

export default function OwnerCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        is_active: true,
        image: null,
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState("");

    // =========================
    // FETCH CATEGORIES
    // =========================
    const fetchCategories = async () => {
        try {
            setLoading(true);

            const response = await api.get("categories/");
            const data = response.data;

            setCategories(
                Array.isArray(data)
                    ? data
                    : data.results || []
            );
        } catch (err) {
            console.error("Category loading error:", err);
            setError("Categories load ചെയ്യാൻ കഴിഞ്ഞില്ല.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // =========================
    // INPUT CHANGE
    // =========================
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // =========================
    // IMAGE CHANGE
    // =========================
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setFormData((prev) => ({
            ...prev,
            image: file,
        }));

        setImagePreview(URL.createObjectURL(file));
    };

    // =========================
    // RESET FORM
    // =========================
    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            is_active: true,
            image: null,
        });

        setImagePreview(null);
        setEditingId(null);
        setError("");
    };

    // =========================
    // EDIT CATEGORY
    // =========================
    const handleEdit = (category) => {
        setEditingId(category.id);

        setFormData({
            name: category.name || "",
            description: category.description || "",
            is_active: category.is_active,
            image: null,
        });

        setImagePreview(
            category.image
                ? category.image.startsWith("http")
                    ? category.image
                    : `${MEDIA_BASE_URL}${category.image}`
                : null
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // =========================
    // SAVE CATEGORY
    // =========================
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);
            data.append("is_active", String(formData.is_active));

            if (formData.image) {
                data.append("image", formData.image);
            }

            if (editingId) {
                await api.patch(
                    `categories/${editingId}/`,
                    data
                );
            } else {
                await api.post("categories/", data);
            }

            resetForm();
            await fetchCategories();

        } catch (err) {
            console.error("Category save error:", err);

            if (err.response?.data) {
                setError(
                    Object.values(err.response.data)
                        .flat()
                        .join(" ")
                );
            } else {
                setError("Category save ചെയ്യുന്നതിൽ error.");
            }
        } finally {
            setSaving(false);
        }
    };

    // =========================
    // DELETE CATEGORY
    // =========================
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "ഈ Category delete ചെയ്യണോ?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`categories/${id}/`);

            await fetchCategories();

            if (editingId === id) {
                resetForm();
            }

        } catch (err) {
            console.error("Category delete error:", err);
            alert("Category delete ചെയ്യാൻ കഴിഞ്ഞില്ല.");
        }
    };

    // =========================
    // IMAGE URL
    // =========================
    const getImageUrl = (image) => {
        if (!image) return null;

        if (image.startsWith("http")) {
            return image;
        }

        return `${MEDIA_BASE_URL}${image}`;
    };

    // =========================
    // UI
    // =========================
    return (
        <div className="owner-category-dashboard">

            {/* HEADER */}

            <div className="category-page-header">
                <div>
                    <span className="category-eyebrow">
                        SHA'S ADMINISTRATION
                    </span>

                    <h1>Category Management</h1>

                    <p>
                        Manage your store categories and category images.
                    </p>
                </div>

                <button
                    type="button"
                    className="category-refresh-button"
                    onClick={fetchCategories}
                    disabled={loading}
                >
                    <RefreshCw size={17} />

                    {loading
                        ? "Refreshing..."
                        : "Refresh Categories"}
                </button>
            </div>

            {/* CATEGORY FORM */}

            <div className="category-form-panel">

                <div className="category-panel-header">
                    <div className="category-heading-icon">
                        {editingId
                            ? <Pencil size={20} />
                            : <Plus size={20} />}
                    </div>

                    <div>
                        <h2>
                            {editingId
                                ? "Edit Category"
                                : "Add New Category"}
                        </h2>

                        <p>
                            {editingId
                                ? "Update your category information."
                                : "Create a new category for your products."}
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="category-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* NAME */}

                    <div className="category-form-field">
                        <label htmlFor="category-name">
                            Category Name
                        </label>

                        <input
                            id="category-name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter category name"
                            required
                        />
                    </div>

                    {/* DESCRIPTION */}

                    <div className="category-form-field">
                        <label htmlFor="category-description">
                            Description
                        </label>

                        <textarea
                            id="category-description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Category description"
                            rows="4"
                        />
                    </div>

                    {/* IMAGE */}

                    <div className="category-form-field">
                        <label>
                            Category Image
                        </label>

                        <div className="category-upload-box">
                            <Image size={22} />

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />

                            <p>
                                Choose an image for your category
                            </p>
                        </div>

                        {imagePreview && (
                            <div className="category-image-preview">
                                <img
                                    src={imagePreview}
                                    alt="Category preview"
                                />

                                <span>
                                    Image Preview
                                </span>
                            </div>
                        )}
                    </div>

                    {/* ACTIVE */}

                    <label className="category-checkbox-row">
                        <input
                            type="checkbox"
                            name="is_active"
                            checked={formData.is_active}
                            onChange={handleChange}
                        />

                        <span>
                            <strong>Active Category</strong>

                            <small>
                                Make this category available to customers.
                            </small>
                        </span>
                    </label>

                    {/* BUTTONS */}

                    <div className="category-form-actions">

                        <button
                            type="submit"
                            className="category-primary-button"
                            disabled={saving}
                        >
                            <Plus size={18} />

                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Category"
                                    : "Add Category"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="category-cancel-button"
                                onClick={resetForm}
                            >
                                <X size={18} />
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </div>

            {/* CATEGORY LIST */}

            <div className="category-list-panel">

                <div className="category-panel-header category-list-header">
                    <div>
                        <h2>Existing Categories</h2>

                        <p>
                            {categories.length} categories in your store
                        </p>
                    </div>

                    <span className="category-count-badge">
                        {categories.length}
                    </span>
                </div>

                {loading ? (

                    <div className="category-empty-state">
                        Loading categories...
                    </div>

                ) : categories.length === 0 ? (

                    <div className="category-empty-state">
                        <Image size={40} />
                        <p>No categories available.</p>
                    </div>

                ) : (

                    <div className="owner-category-grid">

                        {categories.map((category) => (

                            <div
                                className="owner-category-card"
                                key={category.id}
                            >

                                {/* IMAGE */}

                                <div className="owner-category-image">

                                    {category.image ? (

                                        <img
                                            src={getImageUrl(category.image)}
                                            alt={category.name}
                                        />

                                    ) : (

                                        <div className="category-image-placeholder">
                                            <Image size={42} />
                                        </div>

                                    )}

                                    <span
                                        className={`category-status-badge ${category.is_active
                                                ? "category-active"
                                                : "category-inactive"
                                            }`}
                                    >
                                        {category.is_active
                                            ? "Active"
                                            : "Inactive"}
                                    </span>

                                </div>

                                {/* CONTENT */}

                                <div className="owner-category-content">

                                    <h3>
                                        {category.name}
                                    </h3>

                                    <p>
                                        {category.description ||
                                            "No description"}
                                    </p>

                                    {/* ACTIONS */}

                                    <div className="owner-category-actions">

                                        <button
                                            type="button"
                                            className="category-edit-button"
                                            onClick={() =>
                                                handleEdit(category)
                                            }
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="category-delete-button"
                                            onClick={() =>
                                                handleDelete(category.id)
                                            }
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}
