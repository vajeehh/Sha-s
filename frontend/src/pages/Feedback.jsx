
import CustomerFeedback from "../components/CustomerFeedback";

export default function Feedback() {

    return (
        <div className="bg-[#fffaf5] text-[#75432f] min-h-screen">

            {/* HERO */}
            <section className="bg-[#f5e6dc] px-6 py-16 text-center">

                <h1 className="text-4xl md:text-5xl font-bold">
                    Customer Feedback
                </h1>

                <p className="max-w-2xl mx-auto mt-5 text-[#805843]">
                    Your experience matters to us.
                    Share your thoughts and help us
                    make Sha's Place even better.
                </p>

            </section>

            {/* FEEDBACK FORM */}
            <section className="max-w-4xl mx-auto px-6 py-16">

                <div className="bg-white border border-[#eadfd5] rounded-3xl p-6 md:p-10 shadow-sm">

                    <div className="text-center mb-8">

                        <div className="text-5xl mb-4">
                            💝
                        </div>

                        <h2 className="text-2xl font-bold">
                            Share Your Experience
                        </h2>

                        <p className="mt-3 text-[#805843]">
                            Tell us what you think about
                            our products and service.
                        </p>

                    </div>

                    <CustomerFeedback />

                </div>

            </section>

            {/* THANK YOU */}
            <section className="px-6 pb-16 text-center">

                <div className="max-w-3xl mx-auto bg-[#f5e6dc] rounded-2xl p-8">

                    <h2 className="text-2xl font-bold">
                        Thank You!
                    </h2>

                    <p className="mt-4 leading-7 text-[#805843]">
                        Every review helps us improve and brings
                        us closer to creating a better experience
                        for our customers.
                    </p>

                </div>

            </section>

        </div>
    );
}
