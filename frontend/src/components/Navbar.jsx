
import { useState, useEffect } from "react";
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
    User,
    LogOut,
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

    const [customerLoggedIn, setCustomerLoggedIn] = useState(
        !!localStorage.getItem("customer_access")
    );

    const { cartCount } = useCart();
    const navigate = useNavigate();

    // Customer login state update
    useEffect(() => {
        const updateCustomerAuth = () => {
            setCustomerLoggedIn(
                !!localStorage.getItem("customer_access")
            );
        };

        window.addEventListener(
            "customer-auth-changed",
            updateCustomerAuth
        );

        window.addEventListener("storage", updateCustomerAuth);

        return () => {
            window.removeEventListener(
                "customer-auth-changed",
                updateCustomerAuth
            );

            window.removeEventListener(
                "storage",
                updateCustomerAuth
            );
        };
    }, []);

    // Navigation links
    const navLinks = [
        { name: "Home", path: "/", icon: HomeIcon },
        { name: "Shop", path: "/shop", icon: Store },
        { name: "About", path: "/about", icon: Info },
        { name: "Contact", path: "/contact", icon: Phone },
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

    // Customer Logout
    const handleCustomerLogout = () => {

        localStorage.removeItem("customer_access");
        localStorage.removeItem("customer_refresh");

        setCustomerLoggedIn(false);
        setShowMobileMenu(false);

        window.dispatchEvent(
            new Event("customer-auth-changed")
        );

        navigate("/");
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

            <nav className="sticky top-0 z-50 bg-[#164E38] border-b border-[#44765D] shadow-md">

                <div className="max-w-7xl mx-auto px-4 sm:px-5 py-3 flex items-center justify-between gap-3">

                    {/* LOGO */}
                    <Link
                        to="/"
                        onClick={closeMobileMenu}
                        className="flex flex-col items-start justify-center shrink-0 group"
                    >
                        <span className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white group-hover:text-[#D5E7D8] transition">
                            SHA'S
                        </span>

                        <span className="text-[8px] sm:text-[9px] font-semibold tracking-[1.5px] text-[#D5E7D8] uppercase mt-1 whitespace-nowrap">
                            The Real Taste of Trust
                        </span>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">

                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `relative transition duration-300 ${isActive
                                        ? "text-[#D5E7D8] font-semibold"
                                        : "text-white hover:text-[#B8DCC5]"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4">

                        {/* SEARCH */}
                        <button
                            onClick={handleSearch}
                            aria-label="Search products"
                            title="Shop Products"
                            className="text-white hover:text-[#B8DCC5] transition"
                        >
                            <Search size={21} />
                        </button>

                        {/* CART */}
                        <Link
                            to="/cart"
                            title="Cart"
                            aria-label="Shopping Cart"
                            className="group relative inline-flex items-center justify-center rounded-full p-2 sm:p-3 text-white transition hover:bg-[#27864D]"
                        >
                            <ShoppingBag size={22} />

                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-[#164E38]">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* CUSTOMER AUTH - DESKTOP */}
                        {!customerLoggedIn ? (
                            <div className="hidden sm:flex items-center gap-2">

                                <Link
                                    to="/login"
                                    className="text-white text-sm font-semibold hover:text-[#B8DCC5] transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-white text-[#164E38] px-3 py-2 rounded-full text-sm font-semibold hover:bg-[#D5E7D8] transition"
                                >
                                    Register
                                </Link>

                            </div>
                        ) : (
                            <div className="hidden sm:flex items-center gap-2">

                                <Link
                                    to="/my-orders"
                                    className="flex items-center gap-1 text-white text-sm font-semibold hover:text-[#B8DCC5]"
                                >
                                    <User size={17} />
                                    My Orders
                                </Link>

                                <button
                                    onClick={handleCustomerLogout}
                                    className="flex items-center gap-1 bg-white text-[#164E38] px-3 py-2 rounded-full text-sm font-semibold hover:bg-[#D5E7D8] transition"
                                >
                                    <LogOut size={15} />
                                    Logout
                                </button>

                            </div>
                        )}

                        {/* OWNER BUTTON */}
                        <button
                            onClick={() => {
                                setError("");
                                setShowOwnerLogin(true);
                            }}
                            className="hidden sm:flex items-center gap-2 bg-white text-[#164E38] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#D5E7D8] transition"
                        >
                            <LockKeyhole size={16} />
                            <span>Owner</span>
                        </button>

                        {/* MOBILE MENU */}
                        <button
                            onClick={() => setShowMobileMenu(!showMobileMenu)}
                            className="md:hidden text-white hover:text-[#B8DCC5] transition"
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

                    <div className="md:hidden bg-[#143B2A] border-t border-[#44765D] shadow-lg">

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
                                                ? "text-[#D5E7D8] font-semibold"
                                                : "text-white hover:text-[#B8DCC5]"
                                            }`
                                        }
                                    >
                                        <Icon size={18} />
                                        {link.name}
                                    </NavLink>
                                );
                            })}

                            {/* MOBILE CUSTOMER LINKS */}
                            {!customerLoggedIn ? (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={closeMobileMenu}
                                        className="flex items-center gap-3 text-white py-2"
                                    >
                                        <User size={18} />
                                        Customer Login
                                    </Link>

                                    <Link
                                        to="/register"
                                        onClick={closeMobileMenu}
                                        className="flex items-center gap-3 text-white py-2"
                                    >
                                        <User size={18} />
                                        Customer Register
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/my-orders"
                                        onClick={closeMobileMenu}
                                        className="flex items-center gap-3 text-white py-2"
                                    >
                                        <ShoppingBag size={18} />
                                        My Orders
                                    </Link>

                                    <button
                                        onClick={handleCustomerLogout}
                                        className="flex items-center gap-3 text-white py-2"
                                    >
                                        <LogOut size={18} />
                                        Customer Logout
                                    </button>
                                </>
                            )}

                            {/* MOBILE OWNER */}
                            <button
                                onClick={() => {
                                    setShowMobileMenu(false);
                                    setError("");
                                    setShowOwnerLogin(true);
                                }}
                                className="flex items-center gap-3 text-white hover:text-[#B8DCC5] py-2 transition"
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

                    <div className="bg-white w-full max-w-md rounded-2xl p-8 shadow-2xl relative border border-[#D5E7D8]">

                        <button
                            onClick={() => setShowOwnerLogin(false)}
                            className="absolute right-5 top-5 text-[#64796B] hover:text-red-500 transition"
                            aria-label="Close login"
                        >
                            <X size={22} />
                        </button>

                        <div className="text-center mb-7">

                            <LockKeyhole
                                size={35}
                                className="mx-auto text-[#164E38]"
                            />

                            <h2 className="text-2xl font-bold text-[#164E38] mt-3">
                                Owner Login
                            </h2>

                            <p className="text-[#64796B] text-sm mt-2">
                                Sha's Administration
                            </p>

                        </div>

                        <form onSubmit={handleOwnerLogin}>

                            <label className="block text-sm font-medium text-[#143B2A] mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter owner username"
                                autoComplete="username"
                                className="w-full border border-[#D5E7D8] rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-[#27864D] focus:border-[#27864D]"
                                required
                            />

                            <label className="block text-sm font-medium text-[#143B2A] mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter owner password"
                                autoComplete="current-password"
                                className="w-full border border-[#D5E7D8] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#27864D] focus:border-[#27864D]"
                                required
                            />

                            {error && (
                                <p className="text-red-600 text-sm mt-4">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-6 bg-[#164E38] text-white py-3 rounded-lg font-semibold hover:bg-[#27864D] disabled:opacity-50 transition"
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
