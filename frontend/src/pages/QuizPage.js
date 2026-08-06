import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function QuizPage() {
  const navigate = useNavigate();
  const { topic } = useParams();
  const { user, setProfileData, setResumeData } = useContext(UserContext);

  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("quizData");
    if (stored) {
      setQuiz(JSON.parse(stored));
    }
  }, []);

  const submitQuiz = async () => {
    let marks = 0;

    quiz.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        marks++;
      }
    });

    setScore(marks);

    // ✅ SAVE PASSED TOPIC
    if (marks >= 7) {
      const skill = decodeURIComponent(topic);

      // 1. Update Session Storage
      const existing = JSON.parse(sessionStorage.getItem("passedSkills")) || [];
      if (!existing.includes(skill)) {
        existing.push(skill);
        sessionStorage.setItem("passedSkills", JSON.stringify(existing));
      }

      let updatedSkillsText = "";

      // 2. Update Context for Profile
      setProfileData((prev) => {
        const currentSkills = prev.tskills
          ? prev.tskills.split(",").map((s) => s.trim()).filter(Boolean)
          : [];
        if (!currentSkills.includes(skill)) {
          updatedSkillsText = [...currentSkills, skill].join(", ");
          return { ...prev, tskills: updatedSkillsText };
        }
        updatedSkillsText = prev.tskills;
        return prev;
      });

      // 3. Update Context for Resume
      setResumeData((prev) => {
        const currentSkills = prev.tskills
          ? prev.tskills.split(",").map((s) => s.trim()).filter(Boolean)
          : [];
        if (!currentSkills.includes(skill)) {
          return { ...prev, tskills: [...currentSkills, skill].join(", ") };
        }
        return prev;
      });

      // 4. Persist to Backend if logged in
      if (user && user.email) {
        try {
          await fetch("/api/auth/update", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: user.email,
              tskills: updatedSkillsText,
            }),
          });
          console.log("✅ Skill synced to backend");
        } catch (err) {
          console.error("❌ Failed to sync skill to backend", err);
        }
      }

      console.log("✅ Passed Skills:", existing);
    }
  };
  return (
    <div className="page">
      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>
          <span className="back-link" onClick={() => navigate(`/content/${topic}`)}>
            ← Back to Content
          </span>
        </div>
        <div className="navbar-right">Quiz Mode</div>
      </header>

      <div className="card">
        <h2 className="title">Quiz</h2>

        {/* MARKS ABOVE SUBMIT */}
        {score !== null && (
          <h3 className="score">
            Your Marks: {score} / {quiz.length}
          </h3>
        )}

        {quiz.map((q, i) => (
          <div key={i} className="question-box">
            <p className="question">
              {i + 1}. {q.question}
            </p>

            {/* ✅ OPTIONS FIX */}
            {/* Handle both Array and Object options for robustness */}
            {(() => {
              if (Array.isArray(q.options)) {
                return q.options.map((opt, idx) => {
                  const optionKey = String.fromCharCode(65 + idx); // A, B, C, D
                  return (
                    <label key={idx} className="option">
                      <input
                        type="radio"
                        name={`q${i}`}
                        disabled={score !== null}
                        onChange={() => setAnswers({ ...answers, [i]: optionKey })}
                      />
                      {optionKey}) {opt}
                    </label>
                  );
                });
              } else if (typeof q.options === 'object' && q.options !== null) {
                return Object.entries(q.options).map(([key, opt]) => (
                  <label key={key} className="option">
                    <input
                      type="radio"
                      name={`q${i}`}
                      disabled={score !== null}
                      onChange={() => setAnswers({ ...answers, [i]: key })}
                    />
                    {key}) {opt}
                  </label>
                ));
              }
              return (
                <div style={{ color: 'red', fontSize: '12px' }}>
                  <p>⚠️ Options missing for this question.</p>
                  <pre>{JSON.stringify(q, null, 2)}</pre>
                </div>
              );
            })()}

            {/* SHOW CORRECT ANSWER */}
            {score !== null && (
              <p className="answer">
                Correct Answer: <b>{q.correctAnswer}</b>
              </p>
            )}
          </div>
        ))}

        {/* SUBMIT */}
        {score === null && (
          <button className="primary-btn" onClick={submitQuiz}>
            Submit
          </button>
        )}

        {/* FAIL → BACK TO CONTENT */}
        {score !== null && score < 7 && (
          <button
            className="primary-btn"
            onClick={() => navigate(`/content/${topic}`)}
          >
            Regenerate
          </button>
        )}

        {/* PASS → BACK TO SEARCH */}
        {score !== null && score >= 7 && (
          <button
            className="primary-btn"
            onClick={() => navigate("/searchbar")}
          >
            Done
          </button>
        )}

      </div>
    </div>
  );
}

export default QuizPage;
