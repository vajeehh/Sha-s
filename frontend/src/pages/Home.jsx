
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

const promises = [
    {
        icon: Heart,
        title: "Made With Love",
        text: "Every dessert is crafted with care, passion and attention to detail.",
    },
    {
        icon: Sparkles,
        title: "Beautifully Crafted",
        text: "A delightful combination of flavour, creativity and presentation.",
    },
    {
        icon: Leaf,
        title: "Quality Ingredients",
        text: "We believe quality ingredients make every sweet moment better.",
    },
    {
        icon: Gift,
        title: "Made To Celebrate",
        text: "Sweet creations for celebrations, gifting and everyday happiness.",
    },
];

export default function Home() {
    return (
        <main className="shas-home">

            {/* HERO SECTION */}
            <section className="shas-hero">
                <div className="shas-hero-overlay"></div>

                <div className="shas-hero-content">
                    <span className="shas-eyebrow hero-eyebrow">
                        THE ART OF SWEETNESS
                    </span>

                    <h1>
                        Sweet moments,
                        <br />
                        <em>beautifully made.</em>
                    </h1>

                    <p>
                        Discover a little sweetness in every moment.
                        Crafted with love, made to delight and
                        designed to make life's moments memorable.
                    </p>

                    <div className="shas-hero-buttons">
                        <Link to="/shop" className="shas-btn-primary">
                            Explore Desserts
                            <ArrowRight size={18} />
                        </Link>

                        <Link to="/about" className="shas-btn-outline">
                            Our Story
                        </Link>
                    </div>

                    <div className="hero-caption">
                        <span>CRAFTED WITH LOVE</span>
                        <span>MADE FOR MOMENTS</span>
                    </div>
                </div>

                <div className="hero-side-text">
                    SHA'S · DESSERTS · SWEETNESS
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
                        <strong>A little joy in every bite.</strong>
                    </div>
                </div>

                <div className="shas-intro-content">
                    <span className="shas-eyebrow">
                        A SWEET STORY
                    </span>

                    <h2>
                        More than desserts.
                        <br />
                        <em>A sweet experience.</em>
                    </h2>

                    <p>
                        At Sha's, we believe desserts are more than
                        just something delicious. They are moments
                        of happiness, little celebrations and memories
                        shared with the people we love.
                    </p>

                    <p>
                        Every creation brings together thoughtful
                        preparation, quality ingredients and a love
                        for all things sweet.
                    </p>

                    <Link to="/about" className="shas-text-link">
                        Discover our story
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>


            {/* OUR PROMISE */}
            <section className="shas-promise">
                <div className="shas-section-heading">
                    <span className="shas-eyebrow">
                        THE SHA'S PROMISE
                    </span>

                    <h2>
                        Sweetness in
                        <br />
                        <em>every detail.</em>
                    </h2>

                    <p>
                        Because every dessert deserves a little extra love.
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
                                    <Icon size={27} strokeWidth={1.5} />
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
                        MOMENTS THAT MATTER
                    </span>

                    <h2>
                        Make every
                        <br />
                        celebration <em> sweeter.</em>
                    </h2>

                    <p>
                        Birthdays, anniversaries, gifting or simply
                        a moment worth celebrating. Let sweetness
                        be part of your story.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-btn-light"
                    >
                        Find Your Sweetness
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="celebration-image">
                    <img
                        src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85"
                        alt="Beautiful dessert celebration"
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
                        OUR PHILOSOPHY
                    </span>

                    <h2>
                        Crafted with passion.
                        <br />
                        <em>Served with love.</em>
                    </h2>

                    <p>
                        We celebrate the simple pleasure of something
                        delicious. Our approach is rooted in creativity,
                        care and the belief that the little things
                        make life extraordinary.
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
                        YOUR SWEET MOMENT AWAITS
                    </span>

                    <h2>
                        Life is sweeter
                        <br />
                        <em>with a little indulgence.</em>
                    </h2>

                    <p>
                        Discover something delicious today.
                    </p>

                    <Link
                        to="/shop"
                        className="shas-btn-primary"
                    >
                        Shop Now
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

        </main>
    );
}
