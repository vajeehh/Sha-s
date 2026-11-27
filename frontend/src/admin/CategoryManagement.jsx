
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, ArrowLeft } from "lucide-react";
import api from "../services/api";

export default function CategoryManagement({ onBack }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const initialForm = {
        name: "",
        description: "",
        is_active: true,
    };

    const [form, setForm] = useState(initialForm);

    const loadCategories = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("categories/");
            setCategories(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.results || []
            );
        } catch (err) {
            setError("Unable to load categories.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const openAddForm = () => {
        setEditingId(null);
        setForm({ ...initialForm });
        setError("");
        setShowForm(true);
    };

    const openEditForm = (category) => {
        setEditingId(category.id);
        setForm({
            name: category.name || "",
            description: category.description || "",
            is_active: category.is_active,
        });
        setError("");
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            if (editingId) {
                await api.patch(`categories/${editingId}/`, form);
            } else {
                await api.post("categories/", form);
            }

            setShowForm(false);
            setForm({ ...initialForm });
            setEditingId(null);

            await loadCategories();
            alert("Category saved successfully!");

        } catch (err) {
            setError(
                JSON.stringify(err.response?.data) ||
                "Unable to save category."
            );
        } finally {
            setSaving(false);
        }
    };

    const deleteCategory = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
            await api.delete(`categories/${id}/`);
            await loadCategories();
            alert("Category deleted successfully!");
        } catch (err) {
            setError(
                JSON.stringify(err.response?.data) ||
                "Cannot delete this category. Check whether products use it."
            );
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-6">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

                <div>
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-[#75432f] mb-3"
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </button>

                    <h2 className="text-2xl font-bold text-[#75432f]">
                        Category Management
                    </h2>

                    <p className="text-gray-500 mt-1">
                        Manage your dessert categories
                    </p>
                </div>

                <button
                    onClick={openAddForm}
                    className="flex items-center gap-2 bg-[#75432f] text-white px-5 py-3 rounded-lg"
                >
                    <Plus size={20} />
                    Add Category
                </button>

            </div>

            {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-5 break-words">
                    {error}
                </div>
            )}

            {loading ? (
                <p className="text-center py-10">Loading categories...</p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="bg-white rounded-xl shadow-sm p-6 border border-[#eadfd5]"
                        >
                            <div className="flex justify-between items-start">

                                <div>
                                    <h3 className="text-xl font-bold text-[#75432f]">
                                        {category.name}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-2">
                                        {category.description || "No description"}
                                    </p>

                                    <span className={`inline-block mt-3 text-xs px-3 py-1 rounded-full ${category.is_active
                                            ? "bg-green-100 text-green-700"
                                            : "bg-gray-100 text-gray-600"
                                        }`}>
                                        {category.is_active ? "Active" : "Inactive"}
                                    </span>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => openEditForm(category)}
                                        className="text-blue-600"
                                        title="Edit category"
                                    >
                                        <Pencil size={19} />
                                    </button>

                                    <button
                                        onClick={() => deleteCategory(category.id)}
                                        className="text-red-600"
                                        title="Delete category"
                                    >
                                        <Trash2 size={19} />
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}

                    {categories.length === 0 && (
                        <p className="text-gray-500">
                            No categories found. Add your first category.
                        </p>
                    )}

                </div>
            )}

            {showForm && (
                <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-white rounded-2xl w-full max-w-lg p-6">

                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-[#75432f]">
                                {editingId ? "Edit Category" : "Add Category"}
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                aria-label="Close"
                            >
                                <X />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div>
                                <label className="block mb-2">Category Name</label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3"
                                    placeholder="Example: Cakes"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3"
                                    rows="3"
                                    placeholder="Category description"
                                />
                            </div>

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="is_active"
                                    checked={form.is_active}
                                    onChange={handleChange}
                                />
                                Active Category
                            </label>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    disabled={saving}
                                    className="w-1/2 border rounded-lg p-3"
                                >
                                    Close
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="w-1/2 bg-[#75432f] text-white rounded-lg p-3"
                                >
                                    {saving ? "Saving..." : "Save Category"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
