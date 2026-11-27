
import { useState } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";

import {
    ShoppingBag,
    Search,
    Menu,
    LockKeyhole,
    X,
    Home as HomeIcon,
    Store,
    Info,
    Phone,
    MessageSquareText,
} from "lucide-react";

import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function Navbar() {

    const [showOwnerLogin, setShowOwnerLogin] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { cartCount } = useCart();
    const navigate = useNavigate();

    // Navigation links
    const navLinks = [
        { name: "Home", path: "/", icon: HomeIcon },
        { name: "Shop", path: "/shop", icon: Store },
        { name: "About", path: "/about", icon: Info },
        { name: "Contact", path: "/contact", icon: Phone },
        { name: "Feedback", path: "/feedback", icon: MessageSquareText },
    ];

    // Owner Login
    const handleOwnerLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("owner/login/", {
                username,
                password,
            });

            localStorage.setItem(
                "owner_access",
                response.data.access
            );

            localStorage.setItem(
                "owner_refresh",
                response.data.refresh
            );

            setShowOwnerLogin(false);
            setShowMobileMenu(false);

            setUsername("");
            setPassword("");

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

    // Close mobile menu
    const closeMobileMenu = () => {
        setShowMobileMenu(false);
    };

    // Search navigation
    const handleSearch = () => {
        navigate("/shop");
        closeMobileMenu();
    };

    return (
        <>
            {/* ================= NAVBAR ================= */}

            <nav className="sticky top-0 z-50 bg-[#fffaf5]/95 backdrop-blur-md border-b border-[#eadfd5]">

                <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

                    {/* LOGO */}
                    <Link
                        to="/"
                        onClick={closeMobileMenu}
                        className="text-2xl font-bold tracking-wider text-[#75432f] whitespace-nowrap"
                    >
                        SHA'S
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">

                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `transition ${isActive
                                        ? "text-rose-600 font-semibold"
                                        : "text-[#75432f] hover:text-rose-600"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex items-center gap-3 md:gap-4">

                        {/* SEARCH */}
                        <button
                            onClick={handleSearch}
                            aria-label="Search products"
                            title="Shop Products"
                            className="text-[#75432f] hover:text-rose-600 transition"
                        >
                            <Search size={21} />
                        </button>

                        {/* CART */}
                        <Link
                            to="/cart"
                            title="Cart"
                            aria-label="Shopping Cart"
                            className="group relative inline-flex items-center justify-center rounded-full p-3 text-[#75432f] transition hover:bg-rose-100 hover:text-rose-600"
                        >

                            <ShoppingBag size={22} />

                            {/* CART COUNT */}
                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-xs font-bold text-white">
                                    {cartCount}
                                </span>
                            )}

                        </Link>

                        {/* OWNER BUTTON */}
                        <button
                            onClick={() => {
                                setError("");
                                setShowOwnerLogin(true);
                            }}
                            className="hidden sm:flex items-center gap-2 bg-[#75432f] text-white px-4 py-2 rounded-full text-sm hover:bg-[#593222] transition"
                        >
                            <LockKeyhole size={16} />
                            <span>Owner</span>
                        </button>

                        {/* MOBILE MENU */}
                        <button
                            onClick={() =>
                                setShowMobileMenu(!showMobileMenu)
                            }
                            className="md:hidden text-[#75432f]"
                            aria-label="Toggle mobile menu"
                        >
                            {showMobileMenu
                                ? <X size={24} />
                                : <Menu size={24} />
                            }
                        </button>

                    </div>

                </div>

                {/* ================= MOBILE MENU ================= */}

                {showMobileMenu && (

                    <div className="md:hidden bg-[#fffaf5] border-t border-[#eadfd5] shadow-lg">

                        <div className="flex flex-col px-5 py-4 gap-4">

                            {navLinks.map((link) => {
                                const Icon = link.icon;

                                return (
                                    <NavLink
                                        key={link.path}
                                        to={link.path}
                                        onClick={closeMobileMenu}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 py-2 transition ${isActive
                                                ? "text-rose-600 font-semibold"
                                                : "text-[#75432f] hover:text-rose-600"
                                            }`
                                        }
                                    >
                                        <Icon size={18} />
                                        {link.name}
                                    </NavLink>
                                );
                            })}

                            {/* MOBILE OWNER */}
                            <button
                                onClick={() => {
                                    setShowMobileMenu(false);
                                    setError("");
                                    setShowOwnerLogin(true);
                                }}
                                className="flex items-center gap-3 text-[#75432f] py-2"
                            >
                                <LockKeyhole size={18} />
                                Owner Login
                            </button>

                        </div>

                    </div>

                )}

            </nav>

            {/* ================= OWNER LOGIN POPUP ================= */}

            {showOwnerLogin && (

                <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-[#fffaf5] w-full max-w-md rounded-2xl p-8 shadow-2xl relative">

                        {/* CLOSE */}
                        <button
                            onClick={() => setShowOwnerLogin(false)}
                            className="absolute right-5 top-5 text-gray-500 hover:text-red-500"
                            aria-label="Close login"
                        >
                            <X size={22} />
                        </button>

                        {/* HEADER */}
                        <div className="text-center mb-7">

                            <LockKeyhole
                                size={35}
                                className="mx-auto text-[#75432f]"
                            />

                            <h2 className="text-2xl font-bold text-[#75432f] mt-3">
                                Owner Login
                            </h2>

                            <p className="text-gray-500 text-sm mt-2">
                                sha's Administration
                            </p>

                        </div>

                        {/* LOGIN FORM */}
                        <form onSubmit={handleOwnerLogin}>

                            {/* USERNAME */}
                            <label className="block text-sm font-medium mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                                placeholder="Enter owner username"
                                autoComplete="username"
                                className="w-full border border-[#eadfd5] rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-[#75432f]"
                                required
                            />

                            {/* PASSWORD */}
                            <label className="block text-sm font-medium mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter owner password"
                                autoComplete="current-password"
                                className="w-full border border-[#eadfd5] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#75432f]"
                                required
                            />

                            {/* ERROR */}
                            {error && (
                                <p className="text-red-600 text-sm mt-4">
                                    {error}
                                </p>
                            )}

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-6 bg-[#75432f] text-white py-3 rounded-lg font-semibold hover:bg-[#593222] disabled:opacity-50 transition"
                            >
                                {loading
                                    ? "Verifying..."
                                    : "Login to Dashboard"}
                            </button>

                        </form>

                    </div>

                </div>

            )}

        </>
    );
}
