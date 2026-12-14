
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { customerApi } from "../services/api";

export default function CustomerRegister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        first_name: "",
        last_name: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await customerApi.post(
                "customer/register/",
                formData
            );

            navigate("/login", {
                state: {
                    message: "Registration successful. Please login.",
                },
            });
        } catch (err) {
            const data = err.response?.data;

            setError(
                typeof data === "object"
                    ? Object.entries(data)
                        .map(([key, value]) =>
                            `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
                        )
                        .join(" | ")
                    : "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-gray-50">

            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Join Sha's today
                </p>

                {error && (
                    <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    {[
                        ["username", "Username"],
                        ["email", "Email"],
                        ["first_name", "First Name"],
                        ["last_name", "Last Name"],
                        ["password", "Password"],
                    ].map(([name, label]) => (
                        <div key={name}>
                            <label className="block mb-2 font-medium">
                                {label}
                            </label>

                            <input
                                type={name === "password" ? "password" : name === "email" ? "email" : "text"}
                                name={name}
                                value={formData[name]}
                                onChange={handleChange}
                                required
                                minLength={name === "password" ? 8 : undefined}
                                className="w-full border rounded-lg p-3 mb-4"
                                placeholder={`Enter ${label.toLowerCase()}`}
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}
