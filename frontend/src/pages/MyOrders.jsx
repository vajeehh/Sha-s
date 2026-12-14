
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { customerApi } from "../services/api";

import {
    Package,
    ShoppingBag,
    RefreshCw,
    ArrowRight,
    CheckCircle,
    Clock,
} from "lucide-react";

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState(null);

    // =====================================
    // FETCH CUSTOMER ORDERS
    // =====================================

    const fetchMyOrders = useCallback(async (showLoader = false) => {
        if (showLoader) {
            setLoading(true);
        }

        setError("");

        try {
            const response = await customerApi.get("orders/my-orders/");

            const data = response.data;

            const orderList = Array.isArray(data)
                ? data
                : Array.isArray(data.results)
                    ? data.results
                    : [];

            setOrders(orderList);
            setLastUpdated(new Date());

        } catch (err) {
            console.error("My Orders Error:", err);

            if (err.response?.status === 401) {
                setError("Your session has expired. Please login again.");
            } else {
                setError(
                    err.response?.data?.detail ||
                    "Unable to load your orders. Please try again."
                );
            }
        } finally {
            if (showLoader) {
                setLoading(false);
            }
        }
    }, []);

    // =====================================
    // AUTOMATIC ORDER STATUS REFRESH
    // Every 10 seconds
    // =====================================

    useEffect(() => {
        fetchMyOrders(true);

        const interval = setInterval(() => {
            fetchMyOrders(false);
        }, 10000);

        return () => clearInterval(interval);
    }, [fetchMyOrders]);

    // =====================================
    // DATE FORMAT
    // =====================================

    const formatDate = (dateValue) => {
        if (!dateValue) return "Date unavailable";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // =====================================
    // PRICE FORMAT
    // =====================================

    const formatPrice = (amount) => {
        const value = Number(amount || 0);

        return value.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        });
    };

    // =====================================
    // ORDER STATUS
    // Supports order_status and status
    // =====================================

    const getOrderStatus = (order) => {
        return String(
            order.order_status || order.status || "new"
        ).toLowerCase();
    };

    const getStatusStyle = (status) => {
        const value = String(status || "").toLowerCase();

        if (
            value.includes("completed") ||
            value.includes("deliver")
        ) {
            return "bg-green-100 text-green-700";
        }

        if (
            value.includes("cancel")
        ) {
            return "bg-red-100 text-red-700";
        }

        if (
            value.includes("processing") ||
            value.includes("ship")
        ) {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };

    const getStatusIcon = (status) => {
        const value = String(status || "").toLowerCase();

        if (
            value.includes("completed") ||
            value.includes("deliver")
        ) {
            return <CheckCircle size={15} />;
        }

        return <Clock size={15} />;
    };

    const getStatusLabel = (status) => {
        return String(status || "New")
            .replace(/_/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    };

    // =====================================
    // ORDER TOTAL
    // =====================================

    const getOrderTotal = (order) => {
        return (
            order.total_amount ??
            order.total_price ??
            order.total ??
            order.grand_total ??
            0
        );
    };

    // =====================================
    // ORDER ITEMS
    // =====================================

    const getItems = (order) => {
        if (Array.isArray(order.items)) return order.items;

        if (Array.isArray(order.order_items)) {
            return order.order_items;
        }

        return [];
    };

    // =====================================
    // PAGE UI
    // =====================================

    return (
        <div className="min-h-[75vh] bg-gray-50 px-4 py-10">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-[#164E38]">
                            My Orders
                        </h1>

                        <p className="text-gray-500 mt-2">
                            View and track your purchases from Sha's.
                        </p>

                        <p className="text-xs text-gray-400 mt-2">
                            Order status refreshes automatically every 10 seconds.
                        </p>

                        {lastUpdated && (
                            <p className="text-xs text-gray-400 mt-1">
                                Last updated:{" "}
                                {lastUpdated.toLocaleTimeString("en-IN")}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={() => fetchMyOrders(true)}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 border border-[#164E38] text-[#164E38] px-4 py-2 rounded-lg hover:bg-[#164E38] hover:text-white transition disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />

                        Refresh Orders
                    </button>

                </div>

                {/* LOADING */}

                {loading && (
                    <div className="bg-white rounded-xl p-10 text-center shadow-sm">

                        <RefreshCw
                            className="animate-spin mx-auto text-[#164E38]"
                            size={32}
                        />

                        <p className="text-gray-500 mt-4">
                            Loading your orders...
                        </p>

                    </div>
                )}

                {/* ERROR */}

                {!loading && error && (
                    <div className="bg-white rounded-xl p-8 text-center shadow-sm">

                        <p className="text-red-600 mb-4">
                            {error}
                        </p>

                        {error.toLowerCase().includes("login") ? (
                            <Link
                                to="/login"
                                className="inline-block bg-[#164E38] text-white px-5 py-2 rounded-lg"
                            >
                                Login Again
                            </Link>
                        ) : (
                            <button
                                onClick={() => fetchMyOrders(true)}
                                className="bg-[#164E38] text-white px-5 py-2 rounded-lg"
                            >
                                Try Again
                            </button>
                        )}

                    </div>
                )}

                {/* EMPTY ORDERS */}

                {!loading && !error && orders.length === 0 && (
                    <div className="bg-white rounded-xl shadow-sm p-10 text-center">

                        <ShoppingBag
                            size={55}
                            className="mx-auto text-gray-300"
                        />

                        <h2 className="text-xl font-semibold mt-5 text-gray-800">
                            No orders yet
                        </h2>

                        <p className="text-gray-500 mt-2">
                            You have not placed any orders yet.
                        </p>

                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 mt-6 bg-[#164E38] text-white px-6 py-3 rounded-lg hover:bg-[#27864D] transition"
                        >
                            Start Shopping
                            <ArrowRight size={18} />
                        </Link>

                    </div>
                )}

                {/* ORDERS LIST */}

                {!loading && !error && orders.length > 0 && (

                    <div className="space-y-5">

                        {orders.map((order) => {

                            const items = getItems(order);
                            const status = getOrderStatus(order);

                            return (

                                <div
                                    key={order.id}
                                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                                >

                                    <div className="p-5 sm:p-6">

                                        {/* ORDER HEADER */}

                                        <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

                                            <div>

                                                <p className="text-sm text-gray-500">
                                                    Order ID
                                                </p>

                                                <h2 className="font-bold text-lg text-[#164E38]">
                                                    #{order.order_number || order.id}
                                                </h2>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Ordered on:{" "}
                                                    {formatDate(
                                                        order.created_at ||
                                                        order.order_date ||
                                                        order.date
                                                    )}
                                                </p>

                                            </div>

                                            <div className="sm:text-right">

                                                {/* LIVE ORDER STATUS */}

                                                <span
                                                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(status)}`}
                                                >
                                                    {getStatusIcon(status)}
                                                    {getStatusLabel(status)}
                                                </span>

                                                <p className="text-sm text-gray-500 mt-3">
                                                    Order Total
                                                </p>

                                                <p className="text-xl font-bold text-[#164E38]">
                                                    {formatPrice(getOrderTotal(order))}
                                                </p>

                                            </div>

                                        </div>

                                        <div className="border-t my-5" />

                                        {/* PRODUCTS */}

                                        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                            <Package size={18} />
                                            Ordered Products
                                        </h3>

                                        {items.length > 0 ? (

                                            <div className="space-y-3">

                                                {items.map((item, index) => (

                                                    <div
                                                        key={item.id || index}
                                                        className="flex justify-between items-center gap-3 bg-gray-50 rounded-lg p-3"
                                                    >

                                                        <div>

                                                            <p className="font-medium text-gray-800">
                                                                {item.product_name ||
                                                                    item.product?.name ||
                                                                    item.name ||
                                                                    `Product ${index + 1}`}
                                                            </p>

                                                            <p className="text-sm text-gray-500">
                                                                Quantity: {item.quantity || 1}
                                                            </p>

                                                        </div>

                                                        <p className="font-semibold text-gray-700">
                                                            {formatPrice(
                                                                item.subtotal ??
                                                                item.total_price ??
                                                                item.price ??
                                                                0
                                                            )}
                                                        </p>

                                                    </div>

                                                ))}

                                            </div>

                                        ) : (

                                            <p className="text-sm text-gray-500">
                                                Product details are unavailable.
                                            </p>

                                        )}

                                        {/* PAYMENT DETAILS */}

                                        <div className="border-t mt-5 pt-4 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm">

                                            <p className="text-gray-600">
                                                Payment Method:{" "}

                                                <span className="font-medium text-gray-800">
                                                    {order.payment_method || "Not specified"}
                                                </span>
                                            </p>

                                            <p className="text-gray-600">
                                                Payment Status:{" "}

                                                <span className="font-medium text-gray-800">
                                                    {order.payment_status || "Not specified"}
                                                </span>
                                            </p>

                                        </div>

                                        {/* ORDER STATUS UPDATE INFO */}

                                        <div className="mt-4 bg-gray-50 rounded-lg p-3">

                                            <p className="text-sm text-gray-600 flex items-center gap-2">
                                                <Clock size={16} />

                                                Order Status:
                                                <strong className="text-[#164E38]">
                                                    {getStatusLabel(status)}
                                                </strong>
                                            </p>

                                        </div>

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
