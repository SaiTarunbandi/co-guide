# Co-Guide: Architecture & Tech Stack

The **Co-Guide** project follows a modern **Client-Server Architecture** utilizing the **MERN** (MongoDB, Express, React, Node.js) stack, heavily supplemented by AI capabilities for dynamic content and quiz generation.

## 1. High-Level Architecture Overview

The system is split into two independent but communicative subsystems:
1.  **Client (Frontend)**: A Single Page Application (SPA) built with React. It handles user authentication, data input (like topics), dynamic rendering of study materials, and interactive quizzes.
2.  **Server (Backend)**: A RESTful API built with Node.js and Express. It acts as the orchestrator—handling data persistence, user authentication validation, and bridging the gap between the application and external AI services (like Groq) to generate educational content.
3.  **Database Layer**: A cloud-hosted MongoDB Atlas instance to store user profiles, generated resumes, skill tracking, and feedback.

**Communication Flow:**
- The React Frontend communicates asynchronously with the Express Backend via HTTP requests using `Axios` in a RESTful pattern.
- The Backend processes authentication directly or calls external LLM providers (e.g., Groq API with `llama-3.1-8b-instant`) to generate specific learning modules dynamically based on user requests, formatting the output into structured JSON to be sent back to the client.

## 2. Technology Stack & Justifications

### A. Frontend
*   **Core Library**: **React.js 19**
    *   *Justification*: Component-based UI design allows for reusable elements (like Quiz Modals, Content Cards, and Auth Components). Using a Virtual DOM ensures that when users take quizzes or interact with dynamic content, the UI updates rapidly without full page reloads.
*   **Routing**: **React Router DOM v7**
    *   *Justification*: Essential for transforming the React app into a true Single Page Application. It provides clean, fast client-side navigation between different modules (ex: Resume Builder, Quizzes, Auth Pages) while keeping a unified state.
*   **State Management**: **React Context API** (e.g., `UserProvider`)
    *   *Justification*: For a project of this scale, an external state library like Redux is often overkill. The Context API efficiently manages global states like user authentication status, ensuring user data is accessible across the entire application tree without "prop drilling".
*   **Authentication & Interactions**: **@react-oauth/google** & **jwt-decode**
    *   *Justification*: Offloading initial identity verification to Google OAuth reduces friction for student onboarding. `jwt-decode` is used to decode the secure tokens locally to manage user sessions seamlessly.

### B. Backend
*   **Runtime & Framework**: **Node.js** & **Express.js v5**
    *   *Justification*: Node.js utilizes an event-driven, non-blocking I/O model making it lightweight and highly efficient for data-intensive real-time applications. Express simplifies the creation of routing structures (e.g., separating `/api/auth`, `/api/skills`, `/api/resume`) and handling modular middleware (like rate-limiting).
*   **AI Integration**: **Groq SDK** (utilizing LLaMA 3.1 8B Instant)
    *   *Justification*: Rather than relying purely on generic OpenAI calls, Groq provides ultra-fast inference speeds through their LPU infrastructure. This is crucial for an educational app where users expect instantaneous load times for generated content summaries and interactive quizzes contextually matched to their custom topics. (Other SDKs like `@google/generative-ai` and `openai` are also included for potential fallback or specialized feature integration).
*   **Security & Authentication**: **bcryptjs** & **jsonwebtoken (JWT)**
    *   *Justification*: For manual user registration (email/password), `bcryptjs` is the industry standard for securely hashing and salting passwords. `jsonwebtoken` enables stateless authentication, allowing the backend to verify the user without needing to store session IDs in the database, greatly improving scalability.

### C. Database
*   **Database**: **MongoDB (via Mongoose v9)**
    *   *Justification*: MongoDB is a NoSQL schema-less document database that utilizes JSON-like formats (BSON). Since the UI and backend logic rely extensively on JSON representations (especially AI-generated dynamic components and unpredictable nested objects like quizzes), a NoSQL approach perfectly fits. Mongoose enforces order through schemas when necessary to ensure data integrity for core models like Users and Feedback.

### D. Networking & Utilities
*   **HTTP Client**: **Axios**
    *   *Justification*: Simplifies REST API calls compared to the native `fetch` API. It automatically handles JSON data transformations and provides robust error handling structures, especially when hitting backend AI generation routes.
*   **Rate Limiting**: **express-rate-limit**
    *   *Justification*: Security and cost-management protocol. Because the backend queries third-party LLMs (which charge per token/request), establishing rate limits ensures the APIs are not abused or subjected to Denial of Service attacks.
