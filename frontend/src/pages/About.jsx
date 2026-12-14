
import { Link } from "react-router-dom";
import "../styles/about.css";

export default function About() {
    const values = [
        {
            icon: "❤️",
            title: "Customer Commitment",
            text: "We are committed to delivering a positive experience through thoughtful service and attention to detail.",
        },
        {
            icon: "✨",
            title: "Quality & Care",
            text: "We value quality, care and consistency in every product and every customer interaction.",
        },
        {
            icon: "🎂",
            title: "Creativity & Innovation",
            text: "We strive to offer products and experiences that bring joy to everyday moments and special occasions.",
        },
        {
            icon: "😊",
            title: "Customer Satisfaction",
            text: "Customer satisfaction is at the heart of our approach, and we continuously strive to improve.",
        },
    ];

    return (
        <div className="shas-about-page">

            {/* Hero Section */}
            <section className="shas-about-hero">

                <span className="shas-about-label">
                    Welcome to Sha's
                </span>

                <h1>About Sha's</h1>

                <p>
                    Dedicated to quality, creativity and customer satisfaction,
                    we strive to make every shopping experience meaningful
                    and memorable.
                </p>

            </section>

            {/* Our Story */}
            <section className="shas-about-story">

                <div className="shas-about-story-content">

                    <span className="shas-about-section-label">
                        Our Journey
                    </span>

                    <h2>Our Story</h2>

                    <p>
                        Sha's is built on a commitment to quality,
                        creativity and delivering products that bring
                        value and joy to our customers.
                    </p>

                    <p>
                        We believe that products and experiences should
                        reflect care, attention to detail and a genuine
                        commitment to customer satisfaction. Our aim is
                        to serve customers with products they appreciate
                        and an experience they can trust.
                    </p>

                    <p>
                        Through continuous improvement, thoughtful service
                        and a focus on quality, Sha's aims to build lasting
                        relationships with customers and grow as a trusted brand.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-about-button"
                    >
                        Explore Our Shop
                    </Link>

                </div>

                {/* Brand Message */}
                <div className="shas-about-story-card">

                    <div className="shas-about-story-icon">
                        🍰
                    </div>

                    <h3>Our Commitment</h3>

                    <p>
                        Quality products, thoughtful service and
                        customer satisfaction are the values that
                        guide everything we do.
                    </p>

                    <div className="shas-about-story-divider"></div>

                    <span>
                        Quality · Care · Trust
                    </span>

                </div>

            </section>

            {/* Our Values */}
            <section className="shas-about-values">

                <div className="shas-about-values-container">

                    <div className="shas-about-values-heading">

                        <span className="shas-about-section-label">
                            Our Principles
                        </span>

                        <h2>What Makes Us Special</h2>

                        <p>
                            The principles that guide our brand
                            and our relationship with customers.
                        </p>

                    </div>

                    <div className="shas-about-values-grid">

                        {values.map((item, index) => (
                            <div
                                key={index}
                                className="shas-about-value-card"
                            >

                                <div className="shas-about-value-icon">
                                    {item.icon}
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.text}</p>

                            </div>
                        ))}

                    </div>

                </div>

            </section>

            {/* Final CTA */}
            <section className="shas-about-cta">

                <div className="shas-about-cta-content">

                    <h2>Discover Sha's</h2>

                    <p>
                        Explore our collection and discover products
                        designed to bring value and satisfaction
                        to your shopping experience.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-about-cta-button"
                    >
                        Shop Now
                    </Link>

                </div>

            </section>

        </div>
    );
}
