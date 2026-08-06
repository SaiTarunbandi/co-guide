import { useState } from "react";
import { useNavigate } from "react-router-dom";
import imglogo from "../assets/imageUploadLogo.png";
import backgroundImage from "../assets/background.jpg";
import "../styles/search.css";

export default function SearchBar() {
  const navigate = useNavigate();

  const [uploadedFile, setUploadedFile] = useState(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const courses = [
    "Java Programming",
    "React JS",
    "Java Script",
    "TypeScript",
    "PHP",
    "Ruby",
    "Go",
    "Swift",
    "Kotlin",
    "C++",
    "Angular",
    "Vue.js",
    "Svelte",
    "Next.js",
    "Nuxt.js",
    "Express.js",
    "Django",
    "Flask",
    "Spring Boot",
    "ASP.NET",
    "Laravel",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Oracle",
    "SQLite",
    "Firebase",
    "AWS",
    "Azure",
    "Google Cloud",
    "Docker",
    "Kubernetes",
    "Jenkins",
    "Git",
    "GitHub",
    "GitLab",
    "HTML",
    "CSS",
    "SASS",
    "Bootstrap",
    "Tailwind CSS",
    "REST API",
    "GraphQL",
    "React Native",
    "Flutter",
    "Android",
    "iOS",
    "Machine Learning",
    "TensorFlow",
    "PyTorch",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Jest",
    "Mocha",
    "Selenium",
    "Cypress",
    "JUnit",
    "Webpack",
    "Babel",
    "Redux",
    "Postman",
    "Jira",
    "Linux",
    "Unix",
    "Bash",
    "Shell Scripting",
    "PowerShell",
    "Terraform",
    "Ansible",
    "CircleCI",
    "Travis CI",
    "Heroku",
    "Netlify",
    "Vercel",
    "DigitalOcean",
    "Keras",
    "OpenCV",
    "NLP",
    "Deep Learning",
    "Computer Vision",
    "Hadoop",
    "Spark",
    "Kafka",
    "Elasticsearch",
    "Penetration Testing",
    "Ethical Hacking",
    "Network Security",
    "Cryptography",
    "Solidity",
    "Blockchain",
    "AI Tools",
    "Web3.js",
    "Smart Contracts",
    "Financial Analyst",
    "Risk Analyst",
    "Accountant",
    "Business Intelligence",
    "Lecturer",
    "Corporate Trainer",
    "Instructional Designer",
    "Researcher",
    "Python Programming",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Full Stack Development",
    "Cloud Computing",
    "Cyber Security",
    "C Programming",
    "Web Development",
    "HTML",
    "CSS",
    "Data Structure",
    "Responsive Web Design",
    "GitHub",
    "Node.js",
    "REST APIs",
    "MySQL",
    "MongoDB",
    "JWT",
    "OAuth",
    "System Design Basics",
    "Angular",
    "DevOps",
    "Excel",
    "TensorFlow / PyTorch",
    "Mathematics for ML",
    "Entrepreneurship",
    "Business Model Design",
    "Marketing & Sales",
    "Finance for Startups",
    "Legal Basics",
    "Training & Development",
    "Instructional Design",
    "Presentation Skills",
    "LMS Tools",
    "Financial Modeling",
    "Excel for Finance",
    "Accounting Basics",
    "Power BI",
    "Design Thinking",
    "Figma / Adobe XD",
    "User Research",
    "Wireframing & Prototyping",
    "Usability Testing",
    "Project Management Basics",
    "Agile / Scrum",
    "Risk Management",
    "Business Analysis Fundamentals",
    "SQL Basics",
    "Stakeholder Management"

  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file);
  };

  const handleRemove = () => {
    setUploadedFile(null);
    document.getElementById("fileUpload").value = "";
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSearched(false);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    setResults(
      courses.filter((course) =>
        course.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const handleSearch = () => {
    setSearched(true);

    const filtered = courses.filter((course) =>
      course.toLowerCase().includes(query.toLowerCase())
    );

    setResults(filtered);
  };

  // ✅ NAVIGATE TO NEW PAGE
  const openContentPage = (course) => {
    navigate(`/content/${encodeURIComponent(course)}`);
  };

  return (
    <div style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      minHeight: "100vh"
    }}>


      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>

          <span
            className="back-link"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </span>
        </div>

        <div className="navbar-right">Build your skills</div>
      </header>

      <div className="SearchWrapper">
        <div className="SearchBar">
          <div className="Input">
            {!uploadedFile ? (
              <>
                <label htmlFor="fileUpload">
                  <img className="imglogo" src={imglogo} alt="Upload" />
                </label>
                <input
                  id="fileUpload"
                  type="file"
                  hidden
                  onChange={handleFileChange}
                />
              </>
            ) : (
              <button onClick={handleRemove} className="remove-btn">❌</button>
            )}

            <input
              className="InputText"
              type="text"
              placeholder="Search courses like Java, React, Python..."
              value={query}
              onChange={handleInputChange}
            />
          </div>

          <button onClick={handleSearch} className="Submitbtn">
            Search
          </button>
        </div>

        <p className="slogan">Learn skills - Build careers.</p>
      </div>

      <div className="ResultsContainer">
        {results.map((course, index) => (
          <button
            key={index}
            className="ResultButton"
            onClick={() => openContentPage(course)}
          >
            {course}
          </button>
        ))}

        {searched && results.length === 0 && (
          <p className="no-result">No results found</p>
        )}
      </div>
    </div>
  );
}
