
import { useState } from "react";
import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import { customerApi } from "../services/api";

export default function CustomerLogin() {
    const navigate = useNavigate();
    const location = useLocation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const successMessage = location.state?.message || "";

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await customerApi.post(
                "customer/login/",
                {
                    username: username.trim(),
                    password: password
                }
            );

            console.log("Login API Success:", response.status);

            if (!response.data.access || !response.data.refresh) {
                throw new Error("Authentication tokens not received.");
            }

            // Save customer tokens
            localStorage.setItem(
                "customer_access",
                response.data.access
            );

            localStorage.setItem(
                "customer_refresh",
                response.data.refresh
            );

            console.log(
                "Customer token saved:",
                !!localStorage.getItem("customer_access")
            );

            // Update Navbar customer login status
            window.dispatchEvent(
                new Event("customer-auth-changed")
            );

            // Redirect to homepage
            navigate("/", { replace: true });

        } catch (err) {
            console.error("Customer Login Error:", err);

            setError(
                err.response?.data?.detail ||
                err.message ||
                "Login failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[75vh] flex items-center justify-center bg-gray-50 px-4 py-12">

            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Customer Login
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Welcome back to Sha's
                </p>

                {successMessage && (
                    <p className="bg-green-100 text-green-700 p-3 rounded mb-4">
                        {successMessage}
                    </p>
                )}

                {error && (
                    <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label className="block mb-2 font-medium">
                        Username
                    </label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                        required
                        className="w-full border rounded-lg p-3 mb-5"
                        placeholder="Enter username"
                    />

                    <label className="block mb-2 font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                        className="w-full border rounded-lg p-3 mb-6"
                        placeholder="Enter password"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#164E38] text-white py-3 rounded-lg hover:bg-[#27864D] disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-[#164E38] font-semibold"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}
