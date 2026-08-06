import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/ContentPage.css";

function ContentPage() {
  const { topic } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/generate-content-and-quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic }),
        });

        if (!res.ok) {
          throw new Error(`Server returned ${res.status}`);
        }

        const data = await res.json();
        setContent(data.content);
        sessionStorage.setItem("quizData", JSON.stringify(data.quiz));
      } catch (err) {
        console.error("Content fetch error:", err);
        setContent("⚠️ Failed to load content. Please ensure backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [topic]);

  return (
    <div className="page">
      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>
          <span className="back-link" onClick={() => navigate("/searchbar")}>
            ← Back to Search
          </span>
        </div>
        <div className="navbar-right">Study Material</div>
      </header>

      <div className="card">
        <h2 className="title">{topic}</h2>

        {loading ? (
          <p>Loading content...</p>
        ) : (
          content
            .replace(/(\d+\.)\s*\n\s*/g, "$1 ")
            .split("\n")
            .map((line, i) => {

              const isHeading = /^[•\-\*+]/.test(line) || /^\*\*/.test(line) || line.trim().endsWith(":");

              const cleanText = line.replace(/^[•\-\*+]\s*/, "").replace(/\*\*/g, "").trim();

              if (!cleanText) return null;

              return (
                <p key={i} className={isHeading ? "content-heading" : "text"}>
                  {cleanText}
                </p>
              );
            })
            .filter(Boolean)
        )}

        <button
          className="primary-btn"
          onClick={() => navigate(`/quiz/${topic}`)}
        >
          Generate Quiz
        </button>
      </div>
    </div >
  );
}

export default ContentPage;
