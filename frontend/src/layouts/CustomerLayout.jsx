
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CustomerLayout() {
    return (
        <>
            {/* Common Navbar */}
            <Navbar />

            {/* Individual Page Content */}
            <Outlet />

            {/* Common Footer and Feedback Ticker */}
            <Footer />
        </>
    );
}
