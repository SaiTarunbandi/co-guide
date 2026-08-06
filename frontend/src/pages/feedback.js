import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import "../styles/GenerateResume.css";

export default function Feedback() {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = async () => {
        if (rating === 0 || comment.trim() === "") {
            alert("Please provide rating and comment!");
            return;
        }

        try {
            console.log("Submitting feedback via proxy: /api/feedback/");

            const res = await fetch("/api/feedback/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    rating: Number(rating),
                    comment: comment.trim(),
                    userEmail: user.email || "anonymous@student.com",
                }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                console.error("SERVER ERROR:", errorData);
                alert(`⚠️ Server error: ${errorData.message || res.statusText}`);
                return;
            }

            alert("✅ Feedback submitted! Thank you.");
            setRating(0);
            setComment("");
        } catch (err) {
            console.error("CLIENT ERROR DETAILS:", err);
            alert(`❌ Connection failed: ${err.message}. Please ensure the backend is running and reachable via proxy.`);
        }
    };


    return (
        <div className="page">
            <header className="navbar">
                <div className="navbar-left">
                    <span className="brand">Co-Guide</span>
                    <span className="back-link" onClick={() => navigate("/dashboard")}>
                        ← Back to Dashboard
                    </span>
                </div>
                <div className="navbar-right">Feedback</div>
            </header>
            <div className="container glass-form" style={{ marginTop: "40px", padding: "30px", color: "white", width: "100%", maxWidth: "650px", marginLeft: "auto", marginRight: "auto" }}>
                <h2>Give Your Feedback</h2>

                <div style={styles.stars}>
                    {[1, 2, 3, 4, 5].map((v) => (
                        <span
                            key={v}
                            style={{ ...styles.star, color: v <= rating ? "gold" : "#ccc" }}
                            onClick={() => setRating(v)}
                        >
                            ★
                        </span>
                    ))}
                </div>

                <p>Rating: {rating}</p>

                <textarea
                    placeholder="Write your feedback..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    style={styles.textarea}
                />

                <button onClick={handleSubmit} style={styles.button}>
                    Submit
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        width: "350px",
        margin: "100px auto",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        background: "#fff",
    },
    stars: { fontSize: "30px" },
    star: { cursor: "pointer", margin: "5px" },
    textarea: {
        width: "100%",
        height: "80px",
        marginTop: "10px",
        padding: "8px",
    },
    button: {
        marginTop: "15px",
        width: "100%",
        padding: "10px",
        background: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
    },
};
