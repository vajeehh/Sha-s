
import { Link } from "react-router-dom";
import "../styles/contact.css";

export default function Contact() {

    // Business phone number
    const phoneNumber = "9495239959";
    const displayPhone = "+91 9495239959";

    // WhatsApp enquiry message
    const whatsappMessage =
        "Hello Sha's! I would like to enquire about your products.";

    const whatsappLink =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <div className="contact-page">

            {/* HERO SECTION */}
            <section className="contact-hero">

                <span className="contact-eyebrow">
                    WE'RE HERE TO HELP
                </span>

                <h1>Contact Sha's</h1>

                <p>
                    We'd love to hear from you. Contact us for
                    product enquiries, orders and special occasions.
                    We're happy to help you find what you're looking for.
                </p>

            </section>

            {/* CONTACT INFORMATION */}
            <section className="contact-info-section">

                <div className="contact-grid">

                    {/* PHONE CARD */}
                    <div className="contact-card">

                        <div className="contact-icon">
                            <span>📞</span>
                        </div>

                        <h2>Call Us</h2>

                        <p>
                            Speak directly with us for product
                            enquiries and assistance.
                        </p>

                        <div className="contact-detail">
                            {displayPhone}
                        </div>

                        <a
                            href={`tel:${phoneNumber}`}
                            className="contact-button"
                        >
                            Call Now
                        </a>

                    </div>

                    {/* WHATSAPP CARD */}
                    <div className="contact-card">

                        <div className="contact-icon">
                            <span>💬</span>
                        </div>

                        <h2>WhatsApp</h2>

                        <p>
                            Message us directly for enquiries,
                            orders and product information.
                        </p>

                        <div className="contact-detail">
                            Quick & Easy Enquiry
                        </div>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-button contact-whatsapp"
                        >
                            Chat on WhatsApp
                        </a>

                    </div>

                    {/* LOCATION CARD */}
                    <div className="contact-card">

                        <div className="contact-icon">
                            <span>📍</span>
                        </div>

                        <h2>Our Location</h2>

                        <p>
                            Find us in Wandoor, Kerala.
                            We're always happy to connect with you.
                        </p>

                        <div className="contact-detail">
                            Wandoor, Kerala, India
                        </div>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Wandoor+Kerala+India"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-button"
                        >
                            Find Us
                        </a>

                    </div>

                </div>

            </section>

            {/* ENQUIRY CTA */}
            <section className="contact-cta-section">

                <div className="contact-cta">

                    <span className="contact-eyebrow">
                        HAVE A QUESTION?
                    </span>

                    <h2>Have a Sweet Enquiry?</h2>

                    <p>
                        Need a product, want to place an order,
                        or have a question? Get in touch with us.
                        We're here to make your shopping experience
                        simple, enjoyable and memorable.
                    </p>

                    <Link
                        to="/shop"
                        className="contact-cta-button"
                    >
                        Explore Our Shop
                    </Link>

                </div>

            </section>

        </div>
    );
}
