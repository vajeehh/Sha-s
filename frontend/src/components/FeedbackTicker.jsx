
import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/feedback-ticker.css";

export default function FeedbackTicker() {
    const [feedback, setFeedback] = useState([]);

    const loadFeedback = async () => {
        try {
            const response = await api.get("feedback/");
            const data = response.data;

            setFeedback(
                Array.isArray(data)
                    ? data
                    : data.results || []
            );
        } catch (error) {
            console.error("Feedback loading error:", error);
        }
    };

    useEffect(() => {
        loadFeedback();

        const handleUpdate = () => loadFeedback();

        window.addEventListener("feedbackUpdated", handleUpdate);

        return () => {
            window.removeEventListener("feedbackUpdated", handleUpdate);
        };
    }, []);

    if (!feedback.length) return null;

    const duplicatedFeedback = [...feedback, ...feedback];

    return (
        <section className="shas-feedback-ticker">

            <div className="shas-feedback-heading">
                <span className="shas-feedback-eyebrow">
                    CUSTOMER LOVE
                </span>

                <h2>
                    Sweet Words from <em>Our Customers</em>
                </h2>
            </div>

            <div className="shas-feedback-track-wrapper">
                <div className="shas-feedback-track">

                    {duplicatedFeedback.map((item, index) => (
                        <div
                            className="shas-feedback-item"
                            key={`${item.id ?? index}-${index}`}
                        >
                            <div className="shas-feedback-item-content">

                                <div className="shas-feedback-stars">
                                    {"★".repeat(
                                        Math.max(
                                            0,
                                            Math.min(
                                                5,
                                                Number(item.rating) || 0
                                            )
                                        )
                                    )}
                                </div>

                                <p className="shas-feedback-message">
                                    "{item.message}"
                                </p>

                                <span className="shas-feedback-name">
                                    — {item.name}
                                </span>

                            </div>
                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
}
