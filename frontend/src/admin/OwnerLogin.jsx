
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function OwnerLogin() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("owner/login/", {
                username,
                password,
            });

            localStorage.setItem("owner_access", response.data.access);
            localStorage.setItem("owner_refresh", response.data.refresh);

            navigate("/owner/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Invalid owner username or password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
            <form
                onSubmit={handleLogin}
                className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg"
            >
                <h1 className="text-3xl font-bold text-amber-900 text-center">
                    Sha's Place
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Owner Administration Login
                </p>

                <div className="mt-8">
                    <label className="block mb-2">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                <div className="mt-5">
                    <label className="block mb-2">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                {error && (
                    <p className="text-red-600 mt-4">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-6 bg-amber-900 text-white p-3 rounded-lg"
                >
                    {loading ? "Logging in..." : "Owner Login"}
                </button>
            </form>
        </div>
    );
}

export default OwnerLogin;
