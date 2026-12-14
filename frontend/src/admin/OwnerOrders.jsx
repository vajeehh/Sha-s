
import { useEffect, useMemo, useState } from "react";

import {
    Search,
    RefreshCw,
    Eye,
    X,
    ShoppingBag,
} from "lucide-react";

import api from "../services/api";
import "../styles/owner-orders.css";

function OwnerOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState("");

    // =====================================
    // LOAD ALL OWNER ORDERS
    // =====================================

    const loadOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("owner/orders/");

            const data = response.data;

            const orderList = Array.isArray(data)
                ? data
                : data.results || [];

            setOrders(orderList);

            // Keep selected order in sync
            if (selectedOrder) {
                const latestSelected = orderList.find(
                    (order) =>
                        Number(order.id) === Number(selectedOrder.id)
                );

                if (latestSelected) {
                    setSelectedOrder(latestSelected);
                }
            }

        } catch (err) {
            console.error("Orders loading error:", err);

            setError(
                err.response?.data?.detail ||
                "Unable to load orders. Please check your owner login."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
        // Initial load only
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // =====================================
    // SEARCH AND FILTER
    // =====================================

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const orderNumber = String(order.order_number || "");
            const name = String(order.full_name || "");
            const phone = String(order.phone || "");
            const email = String(order.email || "");

            const searchText = search.toLowerCase();

            const searchMatch =
                orderNumber.toLowerCase().includes(searchText) ||
                name.toLowerCase().includes(searchText) ||
                phone.includes(searchText) ||
                email.toLowerCase().includes(searchText);

            const statusMatch =
                statusFilter === "all" ||
                order.order_status === statusFilter;

            return searchMatch && statusMatch;
        });
    }, [orders, search, statusFilter]);

    // =====================================
    // UPDATE ORDER STATUS / PAYMENT STATUS
    // =====================================

    const updateOrder = async (orderId, payload) => {
        try {
            setUpdating(true);
            setError("");

            // Correct backend endpoint:
            // PATCH /api/orders/owner/<id>/update-status/

            await api.patch(
                `orders/owner/${orderId}/update-status/`,
                payload
            );

            // Reload latest orders
            const response = await api.get("owner/orders/");

            const data = response.data;

            const updatedOrders = Array.isArray(data)
                ? data
                : data.results || [];

            setOrders(updatedOrders);

            // Update selected order
            const updatedOrder = updatedOrders.find(
                (order) =>
                    Number(order.id) === Number(orderId)
            );

            if (updatedOrder) {
                setSelectedOrder(updatedOrder);
            }

        } catch (err) {
            console.error("Order update error:", err);

            const responseData = err.response?.data;

            setError(
                responseData?.detail ||
                responseData?.error ||
                responseData?.message ||
                (responseData
                    ? JSON.stringify(responseData)
                    : "Unable to update order. Please try again.")
            );

        } finally {
            setUpdating(false);
        }
    };

    // =====================================
    // STATUS CLASS
    // =====================================

    const getStatusClass = (status) => {
        return String(status || "")
            .toLowerCase()
            .replace(/\s+/g, "-");
    };

    // =====================================
    // CURRENCY FORMAT
    // =====================================

    const formatCurrency = (value) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(Number(value || 0));
    };

    // =====================================
    // DATE FORMAT
    // =====================================

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    // =====================================
    // ORDER ITEMS
    // =====================================

    const getItems = (order) => {
        return order.items || order.order_items || [];
    };

    // =====================================
    // DASHBOARD UI
    // =====================================

    return (
        <div className="owner-orders">

            {/* HEADER */}

            <div className="orders-page-header">

                <div>
                    <h2>Orders Management</h2>
                    <p>Manage customer orders and payments.</p>
                </div>

                <button
                    className="orders-refresh-btn"
                    onClick={loadOrders}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    {loading ? "Loading..." : "Refresh"}
                </button>

            </div>

            {/* SUMMARY */}

            <div className="orders-summary">

                <div className="orders-summary-card">
                    <span>Total Orders</span>
                    <strong>{orders.length}</strong>
                </div>

                <div className="orders-summary-card">
                    <span>New Orders</span>
                    <strong>
                        {
                            orders.filter(
                                (o) => o.order_status === "new"
                            ).length
                        }
                    </strong>
                </div>

                <div className="orders-summary-card">
                    <span>Processing</span>
                    <strong>
                        {
                            orders.filter(
                                (o) => o.order_status === "processing"
                            ).length
                        }
                    </strong>
                </div>

                <div className="orders-summary-card">
                    <span>Completed</span>
                    <strong>
                        {
                            orders.filter(
                                (o) => o.order_status === "completed"
                            ).length
                        }
                    </strong>
                </div>

            </div>

            {/* SEARCH AND FILTER */}

            <div className="orders-toolbar">

                <div className="orders-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search order, customer, phone or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Orders</option>
                    <option value="new">New</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>

            </div>

            {/* ERROR */}

            {error && (
                <div className="orders-error">
                    {error}
                </div>
            )}

            {/* ORDERS TABLE */}

            <div className="orders-table-wrapper">

                {loading ? (

                    <div className="orders-loading">
                        Loading orders...
                    </div>

                ) : filteredOrders.length === 0 ? (

                    <div className="orders-empty">
                        <ShoppingBag size={40} />

                        <h3>No orders found</h3>

                        <p>
                            Orders will appear here when customers
                            place orders.
                        </p>
                    </div>

                ) : (

                    <table className="orders-table">

                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Details</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredOrders.map((order) => (

                                <tr key={order.id}>

                                    <td>
                                        <strong>
                                            {order.order_number || order.id}
                                        </strong>
                                    </td>

                                    <td>
                                        <div className="orders-customer">
                                            <strong>{order.full_name}</strong>
                                            <small>{order.phone}</small>
                                        </div>
                                    </td>

                                    <td>
                                        {formatDate(order.created_at)}
                                    </td>

                                    <td>
                                        <strong>
                                            {formatCurrency(order.total_amount)}
                                        </strong>
                                    </td>

                                    <td>
                                        <div className="orders-payment-cell">

                                            <span>
                                                {String(
                                                    order.payment_method || ""
                                                ).toUpperCase()}
                                            </span>

                                            <span
                                                className={`orders-badge payment-${getStatusClass(
                                                    order.payment_status
                                                )}`}
                                            >
                                                {order.payment_status}
                                            </span>

                                        </div>
                                    </td>

                                    <td>
                                        <span
                                            className={`orders-badge status-${getStatusClass(
                                                order.order_status
                                            )}`}
                                        >
                                            {order.order_status}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="orders-view-btn"
                                            onClick={() =>
                                                setSelectedOrder(order)
                                            }
                                            title="View Order"
                                        >
                                            <Eye size={17} />
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

            {/* ORDER DETAILS MODAL */}

            {selectedOrder && (

                <div
                    className="orders-modal-overlay"
                    onClick={() => {
                        if (!updating) {
                            setSelectedOrder(null);
                        }
                    }}
                >

                    <div
                        className="orders-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="orders-modal-header">

                            <div>
                                <h2>Order Details</h2>

                                <p>
                                    {
                                        selectedOrder.order_number ||
                                        selectedOrder.id
                                    }
                                </p>
                            </div>

                            <button
                                className="orders-modal-close"
                                disabled={updating}
                                onClick={() => setSelectedOrder(null)}
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* CUSTOMER INFORMATION */}

                        <div className="orders-detail-section">

                            <h3>Customer Information</h3>

                            <div className="orders-detail-grid">

                                <div>
                                    <label>Name</label>
                                    <strong>
                                        {selectedOrder.full_name}
                                    </strong>
                                </div>

                                <div>
                                    <label>Phone</label>
                                    <strong>
                                        {selectedOrder.phone}
                                    </strong>
                                </div>

                                <div>
                                    <label>Email</label>
                                    <strong>
                                        {selectedOrder.email || "-"}
                                    </strong>
                                </div>

                                <div>
                                    <label>Order Date</label>
                                    <strong>
                                        {formatDate(selectedOrder.created_at)}
                                    </strong>
                                </div>

                            </div>

                        </div>

                        {/* ORDER ITEMS */}

                        <div className="orders-detail-section">

                            <h3>Order Items</h3>

                            <div className="orders-item-list">

                                {getItems(selectedOrder).map((item, index) => (

                                    <div
                                        className="orders-item"
                                        key={item.id || index}
                                    >

                                        <div>
                                            <strong>
                                                {item.product_name ||
                                                    item.name ||
                                                    item.product?.name ||
                                                    "Product"}
                                            </strong>

                                            <small>
                                                Qty: {item.quantity}
                                            </small>
                                        </div>

                                        <strong>
                                            {formatCurrency(
                                                item.subtotal ??
                                                Number(item.unit_price || 0) *
                                                Number(item.quantity || 0)
                                            )}
                                        </strong>

                                    </div>

                                ))}

                            </div>

                            <div className="orders-total">
                                <span>Total Amount</span>

                                <strong>
                                    {formatCurrency(
                                        selectedOrder.total_amount
                                    )}
                                </strong>
                            </div>

                        </div>

                        {/* PAYMENT INFORMATION */}

                        <div className="orders-detail-section">

                            <h3>Payment</h3>

                            <div className="orders-detail-grid">

                                <div>
                                    <label>Method</label>
                                    <strong>
                                        {selectedOrder.payment_method?.toUpperCase() || "-"}
                                    </strong>
                                </div>

                                <div>
                                    <label>Payment Status</label>
                                    <strong>
                                        {selectedOrder.payment_status || "-"}
                                    </strong>
                                </div>

                            </div>

                            <label className="orders-select-label">
                                Update Payment Status
                            </label>

                            <select
                                value={selectedOrder.payment_status || "pending"}
                                disabled={updating}
                                onChange={(e) =>
                                    updateOrder(selectedOrder.id, {
                                        payment_status: e.target.value,
                                    })
                                }
                            >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                            </select>

                        </div>

                        {/* ORDER STATUS */}

                        <div className="orders-detail-section">

                            <h3>Order Status</h3>

                            <label className="orders-select-label">
                                Update Status
                            </label>

                            <select
                                value={selectedOrder.order_status || "new"}
                                disabled={updating}
                                onChange={(e) =>
                                    updateOrder(selectedOrder.id, {
                                        order_status: e.target.value,
                                    })
                                }
                            >
                                <option value="new">New</option>
                                <option value="processing">Processing</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>

                        </div>

                        {updating && (
                            <div className="orders-update-message">
                                Updating order...
                            </div>
                        )}

                    </div>

                </div>

            )}

        </div>
    );
}

export default OwnerOrders;
