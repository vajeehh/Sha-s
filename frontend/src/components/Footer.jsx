
import { Link } from "react-router-dom";

import {
    Phone,
    MapPin,
    MessageCircle,
    ArrowUp
} from "lucide-react";

import "../styles/footer.css";

export default function Footer() {

    // WhatsApp contact number
    const whatsappNumber = "9495239959";

    // WhatsApp message
    const whatsappMessage = encodeURIComponent(
        "Hello Sha's! I would like to enquire about your products."
    );

    // WhatsApp URL
    const whatsappLink =
        `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Scroll to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <>
            {/* MAIN FOOTER */}
            <footer className="shas-footer">

                <div className="footer-main">

                    <div className="footer-container">

                        {/* BRAND SECTION */}
                        <div className="footer-brand">

                            <Link to="/" className="footer-logo">
                                Sha's
                            </Link>

                            <p className="footer-description">
                                Sweet moments, freshly made.

                                Discover delicious cakes, desserts
                                and treats prepared with love.
                                Every bite is made to make
                                your moments special.
                            </p>

                            {/* SOCIAL LINKS */}
                            <div className="footer-socials">

                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="WhatsApp"
                                    title="Chat on WhatsApp"
                                >
                                    <MessageCircle size={20} />
                                </a>

                            </div>

                        </div>

                        {/* QUICK LINKS */}
                        <div className="footer-column">

                            <h3>Quick Links</h3>

                            <ul>
                                <li>
                                    <Link to="/">Home</Link>
                                </li>

                                <li>
                                    <Link to="/shop">Shop</Link>
                                </li>

                                <li>
                                    <Link to="/about">About Us</Link>
                                </li>

                                <li>
                                    <Link to="/contact">
                                        Contact Us
                                    </Link>
                                </li>
                            </ul>

                        </div>

                        {/* SHOPPING */}
                        <div className="footer-column">

                            <h3>Shopping</h3>

                            <ul>
                                <li>
                                    <Link to="/shop">
                                        All Products
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/cart">
                                        Shopping Cart
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/checkout">
                                        Checkout
                                    </Link>
                                </li>
                            </ul>

                        </div>

                        {/* CONTACT */}
                        <div className="footer-column footer-contact">

                            <h3>Get In Touch</h3>

                            <p>
                                <MapPin size={18} />
                                <span>Wandoor, Kerala, India</span>
                            </p>

                            <p>
                                <Phone size={18} />
                                <span>+91 9495239959</span>
                            </p>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="footer-whatsapp"
                            >
                                <MessageCircle size={18} />
                                Chat on WhatsApp
                            </a>

                        </div>

                    </div>

                </div>

                {/* COPYRIGHT */}
                <div className="footer-bottom">

                    <div className="footer-bottom-container">

                        <p>
                            © {new Date().getFullYear()} Sha's.
                            All rights reserved.
                        </p>

                        <p className="footer-made">
                            Made with pure
                        </p>

                        {/* SCROLL TO TOP */}
                        <button
                            className="footer-top-button"
                            onClick={scrollToTop}
                            aria-label="Scroll to top"
                            title="Back to top"
                        >
                            <ArrowUp size={18} />
                        </button>

                    </div>

                </div>

            </footer>
        </>
    );
}
