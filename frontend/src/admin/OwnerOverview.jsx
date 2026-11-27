
import { useEffect, useState } from "react";

import api from "../services/api";
import "../styles/owner-overview.css";

export default function OwnerOverview() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // =========================
    // LOAD DASHBOARD DATA
    // =========================

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        setLoading(true);

        try {
            const productResponse = await api.get("products/");
            const productData = productResponse.data;

            setProducts(
                Array.isArray(productData)
                    ? productData
                    : productData.results || []
            );
        } catch (error) {
            console.error("Products loading error:", error);
        }

        try {
            const orderResponse = await api.get("owner/orders/");
            const orderData = orderResponse.data;

            setOrders(
                Array.isArray(orderData)
                    ? orderData
                    : orderData.results || []
            );
        } catch (error) {
            console.error("Orders loading error:", error);
        }

        setLoading(false);
    };

    // =========================
    // CALCULATIONS
    // =========================

    const totalOrders = orders.length;

    const totalRevenue = orders.reduce((total, order) => {
        const status = String(order.order_status || "").toLowerCase();

        if (status === "cancelled") return total;

        return total + Number(order.total_amount || 0);
    }, 0);

    const pendingOrders = orders.filter((order) => {
        const status = String(order.order_status || "").toLowerCase();

        return status === "new" || status === "processing";
    }).length;

    const activeProducts = products.filter(
        (product) => product.is_active
    ).length;

    const lowStockProducts = products.filter(
        (product) => Number(product.stock) <= 5
    ).length;

    // =========================
    // MONTHLY REVENUE
    // =========================

    const monthlyData = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();

        date.setMonth(date.getMonth() - (5 - index));

        const month = date.getMonth();
        const year = date.getFullYear();

        const monthOrders = orders.filter((order) => {
            if (!order.created_at) return false;

            const orderDate = new Date(order.created_at);

            return (
                orderDate.getMonth() === month &&
                orderDate.getFullYear() === year
            );
        });

        const revenue = monthOrders.reduce((total, order) => {
            if (
                String(order.order_status || "").toLowerCase() ===
                "cancelled"
            ) {
                return total;
            }

            return total + Number(order.total_amount || 0);
        }, 0);

        return {
            label: date.toLocaleString("en-IN", {
                month: "short",
            }),
            revenue,
        };
    });

    const maximumRevenue = Math.max(
        ...monthlyData.map((item) => item.revenue),
        1
    );

    // =========================
    // CURRENCY FORMAT
    // =========================

    const formatCurrency = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        });
    };

    // =========================
    // DASHBOARD UI
    // =========================

    return (
        <div className="shas-overview">

            {/* HEADER */}

            <div className="shas-overview-header">

                <div>
                    <span className="shas-overview-eyebrow">
                        SHA'S ADMINISTRATION
                    </span>

                    <h1>Dashboard Overview</h1>

                    <p>
                        Welcome to your store management dashboard.
                    </p>
                </div>

                <button
                    className="shas-refresh-button"
                    onClick={loadDashboard}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>

            </div>

            {/* SUMMARY CARDS */}

            <div className="shas-summary-grid">

                {/* REVENUE */}

                <div className="shas-summary-card">

                    <div className="shas-summary-top">
                        <span>Total Revenue</span>
                        <div className="shas-summary-icon">₹</div>
                    </div>

                    <h2>{formatCurrency(totalRevenue)}</h2>

                    <p>From loaded orders</p>

                </div>

                {/* ORDERS */}

                <div className="shas-summary-card">

                    <div className="shas-summary-top">
                        <span>Total Orders</span>
                        <div className="shas-summary-icon">↗</div>
                    </div>

                    <h2>{totalOrders}</h2>

                    <p>Orders received</p>

                </div>

                {/* PRODUCTS */}

                <div className="shas-summary-card">

                    <div className="shas-summary-top">
                        <span>Active Products</span>
                        <div className="shas-summary-icon">◇</div>
                    </div>

                    <h2>{activeProducts}</h2>

                    <p>Available products</p>

                </div>

                {/* PENDING */}

                <div className="shas-summary-card">

                    <div className="shas-summary-top">
                        <span>Pending Orders</span>
                        <div className="shas-summary-icon">◷</div>
                    </div>

                    <h2>{pendingOrders}</h2>

                    <p>New or processing</p>

                </div>

            </div>

            {/* ANALYTICS */}

            <div className="shas-analytics-grid">

                {/* REVENUE CHART */}

                <div className="shas-analytics-panel">

                    <div className="shas-panel-header">
                        <div>
                            <h2>Revenue Overview</h2>
                            <p>Last six months</p>
                        </div>
                    </div>

                    <div className="shas-chart">

                        {monthlyData.map((item, index) => {

                            const height =
                                (item.revenue / maximumRevenue) * 100;

                            return (
                                <div
                                    className="shas-chart-column"
                                    key={index}
                                >

                                    <div className="shas-chart-bar-area">

                                        <div
                                            className="shas-chart-bar"
                                            style={{
                                                height: `${Math.max(
                                                    height,
                                                    item.revenue > 0
                                                        ? 5
                                                        : 0
                                                )}%`,
                                            }}
                                            title={formatCurrency(
                                                item.revenue
                                            )}
                                        />

                                    </div>

                                    <span className="shas-chart-label">
                                        {item.label}
                                    </span>

                                </div>
                            );
                        })}

                    </div>

                    <div className="shas-chart-total">

                        <span>
                            Revenue from loaded orders
                        </span>

                        <strong>
                            {formatCurrency(totalRevenue)}
                        </strong>

                    </div>

                </div>

                {/* STORE SUMMARY */}

                <div className="shas-analytics-panel shas-quick-panel">

                    <div className="shas-panel-header">
                        <div>
                            <h2>Store Summary</h2>
                            <p>Inventory and order overview</p>
                        </div>
                    </div>

                    <div className="shas-quick-item">
                        <span>Total Products</span>
                        <strong>{products.length}</strong>
                    </div>

                    <div className="shas-quick-item">
                        <span>Active Products</span>
                        <strong>{activeProducts}</strong>
                    </div>

                    <div className="shas-quick-item">
                        <span>Low Stock Products</span>

                        <strong
                            className={
                                lowStockProducts > 0
                                    ? "shas-warning-value"
                                    : ""
                            }
                        >
                            {lowStockProducts}
                        </strong>
                    </div>

                    <div className="shas-quick-item">
                        <span>Pending Orders</span>
                        <strong>{pendingOrders}</strong>
                    </div>

                </div>

            </div>

            {/* RECENT ORDERS */}

            <div className="shas-analytics-panel shas-recent-orders">

                <div className="shas-panel-header">
                    <div>
                        <h2>Recent Orders</h2>
                        <p>Latest orders from customers</p>
                    </div>
                </div>

                {loading ? (

                    <p className="shas-empty-orders">
                        Loading orders...
                    </p>

                ) : orders.length === 0 ? (

                    <p className="shas-empty-orders">
                        No orders available.
                    </p>

                ) : (

                    <div className="shas-orders-table-wrapper">

                        <table className="shas-orders-table">

                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>

                                {[...orders]
                                    .sort(
                                        (a, b) =>
                                            new Date(b.created_at || 0) -
                                            new Date(a.created_at || 0)
                                    )
                                    .slice(0, 5)
                                    .map((order) => (

                                        <tr key={order.id}>

                                            <td>
                                                {order.order_number ||
                                                    order.id}
                                            </td>

                                            <td>
                                                {order.full_name ||
                                                    "Customer"}
                                            </td>

                                            <td>
                                                {formatCurrency(
                                                    order.total_amount
                                                )}
                                            </td>

                                            <td>

                                                <span
                                                    className={`shas-status-badge shas-status-${String(
                                                        order.order_status ||
                                                        "new"
                                                    ).toLowerCase()}`}
                                                >
                                                    {order.order_status ||
                                                        "New"}
                                                </span>

                                            </td>

                                            <td>
                                                {order.created_at
                                                    ? new Date(
                                                        order.created_at
                                                    ).toLocaleDateString(
                                                        "en-IN"
                                                    )
                                                    : "-"}
                                            </td>

                                        </tr>

                                    ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}
