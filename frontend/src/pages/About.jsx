
import { Link } from "react-router-dom";

export default function About() {
    return (
        <div className="bg-[#fffaf5] text-[#75432f]">

            {/* Hero */}
            <section className="bg-[#f5e6dc] px-6 py-20 text-center">
                <h1 className="text-4xl md:text-6xl font-bold">
                    About Sha's 
                </h1>

                <p className="max-w-2xl mx-auto mt-6 text-lg text-[#8b604b]">
                    A little place filled with sweetness, love,
                    creativity and delicious desserts.
                </p>
            </section>

            {/* Story */}
            <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

                <div>
                    <h2 className="text-3xl font-bold mb-6">
                        Our Story
                    </h2>

                    <p className="leading-8 text-[#805843]">
                        Sha's is built around the love of desserts,
                        beautiful treats and creating sweet memories.
                        We believe that every celebration deserves
                        something special.
                    </p>

                    <p className="mt-5 leading-8 text-[#805843]">
                        From everyday cravings to special occasions,
                        our goal is to bring happiness through delicious
                        treats and carefully prepared products.
                    </p>

                    <p className="mt-5 leading-8 text-[#805843]">
                        We aim to provide a delightful experience
                        through quality, creativity and customer care.
                    </p>

                    <Link
                        to="/shop"
                        className="inline-block mt-8 bg-[#75432f] text-white px-7 py-3 rounded-full hover:bg-[#593222] transition"
                    >
                        Explore Our Shop
                    </Link>
                </div>

                <div className="bg-[#ead4c3] rounded-3xl p-10 text-center">
                    <div className="text-7xl mb-6">🍰</div>

                    <h3 className="text-2xl font-bold">
                        Made With Love
                    </h3>

                    <p className="mt-4 leading-7 text-[#805843]">
                        Every sweet moment deserves a special treat.
                        Thank you for being part of Sha's.
                    </p>
                </div>

            </section>

            {/* Values */}
            <section className="bg-white py-16 px-6">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl text-center font-bold mb-12">
                        What Makes Us Special
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            {
                                icon: "❤️",
                                title: "Made With Love",
                                text: "We care about every product and every customer."
                            },
                            {
                                icon: "✨",
                                title: "Quality",
                                text: "We focus on quality and a delightful experience."
                            },
                            {
                                icon: "🎂",
                                title: "Creativity",
                                text: "Treats designed to make special moments memorable."
                            },
                            {
                                icon: "😊",
                                title: "Customer Happiness",
                                text: "Your satisfaction and happiness matter to us."
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-[#eadfd5] p-7 text-center hover:shadow-lg transition"
                            >
                                <div className="text-4xl mb-4">
                                    {item.icon}
                                </div>

                                <h3 className="font-bold text-xl">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-[#805843] leading-7">
                                    {item.text}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>

            </section>

        </div>
    );
}
