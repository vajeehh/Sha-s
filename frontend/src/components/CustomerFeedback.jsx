
import React, { useState } from "react";
import api from "../services/api";

export default function CustomerFeedback() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [rating, setRating] = useState(5);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const submitFeedback = async (e) => {
        e.preventDefault();

        setSuccess("");
        setError("");
        setLoading(true);

        try {
            await api.post("feedback/", {
                name,
                message,
                rating,
            });

            setSuccess(
                "Thank you! Your feedback has been submitted."
            );

            setName("");
            setMessage("");
            setRating(5);

            // Notify components that feedback has changed
            window.dispatchEvent(
                new Event("feedbackUpdated")
            );

        } catch (err) {
            console.error(err);

            setError(
                "Unable to submit feedback. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="feedback-section">
            <div className="feedback-container">

                <div className="feedback-heading">
                    <span className="feedback-tag">
                        CUSTOMER LOVE
                    </span>

                    <h2>
                        Share Your Experience
                    </h2>

                    <p>
                        We value your feedback. Tell us about
                        your experience with Sha's Place.
                    </p>
                </div>

                <form
                    className="feedback-form"
                    onSubmit={submitFeedback}
                >

                    <label>
                        Your Name
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        maxLength={100}
                        required
                    />

                    <label>
                        Rating
                    </label>

                    <div className="rating-select">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className={
                                    star <= rating
                                        ? "rating-star active"
                                        : "rating-star"
                                }
                                onClick={() =>
                                    setRating(star)
                                }
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <label>
                        Your Feedback
                    </label>

                    <textarea
                        placeholder="Share your experience..."
                        value={message}
                        onChange={(e) =>
                            setMessage(e.target.value)
                        }
                        minLength={5}
                        maxLength={1000}
                        rows={5}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="feedback-submit"
                    >
                        {loading
                            ? "Submitting..."
                            : "Submit Feedback"}
                    </button>

                    {success && (
                        <p className="feedback-success">
                            {success}
                        </p>
                    )}

                    {error && (
                        <p className="feedback-error">
                            {error}
                        </p>
                    )}

                </form>
            </div>
        </section>
    );
}
