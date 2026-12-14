import { useState } from "react";

import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    ChartNoAxesColumnIncreasing,
    MessageSquare,
    FolderTree,
    LogOut,
    Menu,
    X,
} from "lucide-react";

import OwnerOverview from "./OwnerOverview";
import OwnerProducts from "./OwnerProducts";
import OwnerOrders from "./OwnerOrders";
import OwnerCategories from "./OwnerCategories";

import "../styles/owner-dashboard.css";

export default function OwnerDashboard() {
    const [activeTab, setActiveTab] = useState("overview");
    const [mobileOpen, setMobileOpen] = useState(false);

    // Sidebar menu
    const menuItems = [
        {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
        },
        {
            id: "products",
            label: "Products",
            icon: Package,
        },
        {
            id: "categories",
            label: "Categories",
            icon: FolderTree,
        },
        {
            id: "orders",
            label: "Orders",
            icon: ShoppingBag,
        },
        {
            id: "profit",
            label: "Profit Analytics",
            icon: ChartNoAxesColumnIncreasing,
        },
        {
            id: "feedback",
            label: "Customer Feedback",
            icon: MessageSquare,
        },
    ];

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("owner_access");
        localStorage.removeItem("owner_refresh");

        window.location.href = "/";
    };

    // Content navigation
    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return <OwnerOverview />;

            case "products":
                return <OwnerProducts />;

            case "categories":
                return <OwnerCategories />;

            case "orders":
                return <OwnerOrders />;

            case "profit":
                return (
                    <div className="owner-coming-soon">
                        <h2>Profit Analytics</h2>
                        <p>
                            Profit analytics module will be integrated next.
                        </p>
                    </div>
                );

            case "feedback":
                return (
                    <div className="owner-coming-soon">
                        <h2>Customer Feedback</h2>
                        <p>
                            Customer feedback management will be integrated next.
                        </p>
                    </div>
                );

            default:
                return <OwnerOverview />;
        }
    };

    return (
        <div className="owner-dashboard-layout">

            {/* =========================
                MOBILE HEADER
            ========================= */}
            <header className="owner-mobile-header">
                <h2>Sha's</h2>

                <button
                    className="owner-menu-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </header>

            {/* =========================
                SIDEBAR
            ========================= */}
            <aside
                className={`owner-sidebar ${mobileOpen ? "owner-sidebar-open" : ""
                    }`}
            >

                {/* Brand */}
                <div className="owner-sidebar-brand">
                    <h2>Sha's</h2>
                    <span>ADMIN PANEL</span>
                </div>

                {/* Navigation */}
                <div className="owner-sidebar-section">

                    <span className="owner-sidebar-label">
                        MANAGEMENT
                    </span>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                className={`owner-nav-item ${activeTab === item.id ? "active" : ""
                                    }`}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setMobileOpen(false);
                                }}
                            >
                                <Icon size={19} />

                                <span>{item.label}</span>
                            </button>
                        );
                    })}

                </div>

                {/* Sidebar Logout */}
                <div className="owner-sidebar-bottom">
                    <button
                        className="owner-logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>
                </div>

            </aside>

            {/* =========================
                MOBILE OVERLAY
            ========================= */}
            {mobileOpen && (
                <div
                    className="owner-sidebar-overlay"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* =========================
                MAIN CONTENT
            ========================= */}
            <main className="owner-main-content">

                {/* Top Bar */}
                <div className="owner-topbar">

                    <div>
                        <span className="owner-topbar-subtitle">
                            Sha's Management
                        </span>

                        <h1>
                            {
                                menuItems.find(
                                    (item) => item.id === activeTab
                                )?.label
                            }
                        </h1>
                    </div>

                </div>

                {/* Page Content */}
                <div className="owner-content-area">
                    {renderContent()}
                </div>

            </main>

        </div>
    );
}