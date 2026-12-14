
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CustomerLayout() {
    return (
        <>
            <Navbar />

            <main className="min-h-[75vh]">
                <Outlet />
            </main>

            <Footer />
        </>
    );
}
