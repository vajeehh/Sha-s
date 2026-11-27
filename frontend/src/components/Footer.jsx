
import { Link } from "react-router-dom";
import {
    Phone,
    MapPin,
    MessageCircle,
    ArrowUp
} from "lucide-react";

import FeedbackTicker from "./FeedbackTicker";

export default function Footer() {

    // Replace with your actual WhatsApp number
    const whatsappNumber = "9495239959";

    const whatsappMessage = encodeURIComponent(
        "Hello Sha's! I would like to enquire about your products."
    );

    const whatsappLink =
        `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <footer className="shas-footer">

            {/* Customer Reviews */}
            <FeedbackTicker />

            {/* Main Footer */}
            <div className="footer-main">

                <div className="footer-container">

                    {/* Brand */}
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

                        {/* Social Links */}
                        <div className="footer-socials">

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle size={20} />
                            </a>

                        </div>

                    </div>

                    {/* Quick Links */}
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
                                <Link to="/feedback">Feedback</Link>
                            </li>

                            <li>
                                <Link to="/contact">Contact Us</Link>
                            </li>
                        </ul>

                    </div>

                    {/* Shopping */}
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

                    {/* Contact */}
                    <div className="footer-column footer-contact">

                        <h3>Get In Touch</h3>

                        <p>
                            <MapPin size={18} />

                            <span>
                                Wandoor, Kerala, India
                            </span>
                        </p>

                        <p>
                            <Phone size={18} />

                            <span>
                                +91 9495239959
                            </span>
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

            {/* Copyright */}
            <div className="footer-bottom">

                <div className="footer-bottom-container">

                    <p>
                        © {new Date().getFullYear()} Sha's.
                        All rights reserved.
                    </p>

                    <p className="footer-made">
                        Made with ❤️
                    </p>

                    <button
                        className="footer-top-button"
                        onClick={() =>
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                        }
                        aria-label="Scroll to top"
                    >
                        <ArrowUp size={18} />
                    </button>

                </div>

            </div>

        </footer>
    );
}
