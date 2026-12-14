import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Heart,
    Sparkles,
    Leaf,
    Gift,
} from "lucide-react";
import "../styles/home.css";

// --------------------------------------------------
// Sha's Brand Promises
// --------------------------------------------------

const promises = [
    {
        icon: Heart,
        title: "Made With Love",
        text: "Every creation is prepared with care, passion and a love for making every moment sweeter.",
    },
    {
        icon: Sparkles,
        title: "Simply Delightful",
        text: "Thoughtfully crafted desserts that bring together delicious flavours and beautiful presentation.",
    },
    {
        icon: Leaf,
        title: "Quality Matters",
        text: "We believe every delightful experience begins with quality and attention to detail.",
    },
    {
        icon: Gift,
        title: "Sweeten Every Occasion",
        text: "The perfect sweet treats for celebrations, special gifts and everyday moments.",
    },
];

// --------------------------------------------------
// Home Page
// --------------------------------------------------

export default function Home() {
    return (
        <main className="shas-home">

            {/* HERO SECTION */}

            <section className="shas-hero">
                <div className="shas-hero-overlay"></div>

                <div className="shas-hero-content">

                    <span className="shas-eyebrow hero-eyebrow">
                        A SWEETNESS YOU CAN TRUST
                    </span>

                    <h1>
                        The Real Taste
                        <br />
                        <em>of Trust.</em>
                    </h1>

                    <p>
                        Discover delightful flavours, beautifully
                        crafted creations and moments worth
                        savouring. At Sha's, every treat is made
                        to bring a little happiness to your day.
                    </p>

                    <div className="shas-hero-buttons">

                        <Link
                            to="/shop"
                            className="shas-btn-primary"
                        >
                            Explore Our Collection
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/about"
                            className="shas-btn-outline"
                        >
                            Discover Sha's
                        </Link>

                    </div>

                    <div className="hero-caption">
                        <span>QUALITY & CARE</span>
                        <span>MADE FOR MOMENTS</span>
                    </div>

                </div>

                <div className="hero-side-text">
                    SHA'S · QUALITY · TRUST
                </div>

            </section>


            {/* BRAND INTRODUCTION */}

            <section className="shas-intro">

                <div className="shas-intro-image">

                    <img
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
                        alt="Beautiful handcrafted cake"
                    />

                    <div className="intro-image-label">
                        <span>THE SHA'S EXPERIENCE</span>

                        <strong>
                            Made to delight. Made to be remembered.
                        </strong>
                    </div>

                </div>

                <div className="shas-intro-content">

                    <span className="shas-eyebrow">
                        OUR STORY
                    </span>

                    <h2>
                        Every bite tells
                        <br />
                        <em>a story of sweetness.</em>
                    </h2>

                    <p>
                        At Sha's, we believe the best moments
                        in life are often the sweetest. From
                        little everyday treats to unforgettable
                        celebrations, we bring joy through
                        delightful creations.
                    </p>

                    <p>
                        With a passion for flavour, an eye for
                        detail and a commitment to quality,
                        we strive to make every experience
                        something worth remembering.
                    </p>

                    <Link
                        to="/about"
                        className="shas-text-link"
                    >
                        Get to know us
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>


            {/* OUR PROMISE */}

            <section className="shas-promise">

                <div className="shas-section-heading">

                    <span className="shas-eyebrow">
                        WHY SHA'S
                    </span>

                    <h2>
                        A little more
                        <br />
                        <em>love in every detail.</em>
                    </h2>

                    <p>
                        The things that make every Sha's
                        experience special.
                    </p>

                </div>

                <div className="shas-promise-grid">

                    {promises.map((item, index) => {

                        const Icon = item.icon;

                        return (
                            <article
                                className="shas-promise-card"
                                key={item.title}
                                style={{
                                    animationDelay: `${index * 0.12}s`,
                                }}
                            >

                                <div className="promise-icon">
                                    <Icon
                                        size={27}
                                        strokeWidth={1.5}
                                    />
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.text}</p>

                            </article>
                        );
                    })}

                </div>

            </section>


            {/* CELEBRATION SECTION */}

            <section className="shas-celebration">

                <div className="celebration-content">

                    <span className="shas-eyebrow">
                        FOR EVERY SPECIAL MOMENT
                    </span>

                    <h2>
                        Celebrate life.
                        <br />
                        <em>Make it sweeter.</em>
                    </h2>

                    <p>
                        From birthdays and anniversaries to
                        thoughtful gifts and little everyday
                        celebrations, discover sweet treats
                        that make every occasion memorable.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-btn-light"
                    >
                        Explore Our Treats
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="celebration-image">

                    <img
                        src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85"
                        alt="Desserts for special celebrations"
                    />

                </div>

            </section>


            {/* BRAND EXPERIENCE */}

            <section className="shas-experience">

                <div className="experience-image">

                    <img
                        src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85"
                        alt="Elegant dessert presentation"
                    />

                </div>

                <div className="experience-content">

                    <span className="shas-eyebrow">
                        THE SHA'S PHILOSOPHY
                    </span>

                    <h2>
                        The sweetest things
                        <br />
                        <em>come from the heart.</em>
                    </h2>

                    <p>
                        We believe that quality, care and
                        creativity make all the difference.
                        Our goal is to turn simple moments
                        into delightful experiences through
                        flavours you love and a service
                        you can trust.
                    </p>

                    <div className="experience-signature">

                        <span>With love,</span>

                        <strong>Sha's</strong>

                    </div>

                </div>

            </section>


            {/* FINAL CTA */}

            <section className="shas-final-cta">

                <div className="final-cta-overlay"></div>

                <div className="final-cta-content">

                    <span className="shas-eyebrow">
                        YOUR NEXT SWEET MOMENT
                    </span>

                    <h2>
                        Happiness tastes
                        <br />
                        <em>better with Sha's.</em>
                    </h2>

                    <p>
                        Explore our collection and find
                        something to make your day sweeter.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-btn-primary"
                    >
                        Shop Our Collection
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </main>
    );
}