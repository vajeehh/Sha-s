
import { Link } from "react-router-dom";

export default function Contact() {

    // Replace with your actual business phone number
    const phoneNumber = "9495239959";

    const displayPhone = "+91 9495239959";

    const whatsappMessage =
        "Hello Sha's! I would like to enquire about your products.";

    const whatsappLink =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <div className="bg-[#fffaf5] text-[#75432f] min-h-screen">

            {/* HERO */}
            <section className="bg-[#f5e6dc] text-center px-6 py-16">

                <h1 className="text-4xl md:text-5xl font-bold">
                    Contact Sha's
                </h1>

                <p className="max-w-2xl mx-auto mt-5 text-[#805843]">
                    We'd love to hear from you.
                    Contact us for product enquiries,
                    orders and special occasions.
                </p>

            </section>

            {/* CONTACT INFORMATION */}
            <section className="max-w-6xl mx-auto px-6 py-16">

                <div className="grid md:grid-cols-3 gap-8">

                    {/* PHONE */}
                    <div className="bg-white rounded-2xl border border-[#eadfd5] p-8 text-center">

                        <div className="text-4xl mb-4">
                            📞
                        </div>

                        <h2 className="text-xl font-bold">
                            Call Us
                        </h2>

                        <p className="mt-4 text-[#805843]">
                            {displayPhone}
                        </p>

                        <a
                            href={`tel:${phoneNumber}`}
                            className="inline-block mt-6 bg-[#75432f] text-white px-6 py-3 rounded-full hover:bg-[#593222] transition"
                        >
                            Call Now
                        </a>

                    </div>

                    {/* WHATSAPP */}
                    <div className="bg-white rounded-2xl border border-[#eadfd5] p-8 text-center">

                        <div className="text-4xl mb-4">
                            💬
                        </div>

                        <h2 className="text-xl font-bold">
                            WhatsApp
                        </h2>

                        <p className="mt-4 text-[#805843]">
                            Contact us directly for enquiries.
                        </p>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition"
                        >
                            Chat on WhatsApp
                        </a>

                    </div>

                    {/* LOCATION */}
                    <div className="bg-white rounded-2xl border border-[#eadfd5] p-8 text-center">

                        <div className="text-4xl mb-4">
                            📍
                        </div>

                        <h2 className="text-xl font-bold">
                            Location
                        </h2>

                        <p className="mt-4 text-[#805843]">
                            Wandoor, Kerala, India
                        </p>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Wandoor+Kerala+India"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-6 bg-[#75432f] text-white px-6 py-3 rounded-full hover:bg-[#593222] transition"
                        >
                            Find Us
                        </a>

                    </div>

                </div>

            </section>

            {/* ENQUIRY */}
            <section className="max-w-4xl mx-auto px-6 pb-16">

                <div className="bg-[#f5e6dc] rounded-3xl p-10 text-center">

                    <h2 className="text-3xl font-bold">
                        Have a Sweet Enquiry?
                    </h2>

                    <p className="mt-5 leading-8 text-[#805843]">
                        Need a product, want to place an order,
                        or have a question? Contact us directly
                        and we'll be happy to assist you.
                    </p>

                    <Link
                        to="/shop"
                        className="inline-block mt-8 bg-[#75432f] text-white px-8 py-3 rounded-full hover:bg-[#593222] transition"
                    >
                        Explore Products
                    </Link>

                </div>

            </section>

        </div>
    );
}
