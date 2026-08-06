import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/Sign";
import Dashboard from "./pages/Dashboard";
import UpdateProfile from "./pages/UpdateProfile";
import SearchEngine from "./pages/search";
import ContentPage from "./pages/ContentPage";
import QuizPage from "./pages/QuizPage";
import GenerateResume from "./templates/GenerateResume";
import Feedback from "./pages/feedback";
import CareerCompanion from "./components/CareerCompanion";
import ProgessTracking from "./components/ProgessTracking";
import AcademicPerformance from "./components/AcademicPerformance";

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/update-profile" element={<UpdateProfile />} />
          <Route path="/searchbar" element={<SearchEngine />} />
          <Route path="/content/:topic" element={<ContentPage />} />
          <Route path="/quiz/:topic" element={<QuizPage />} />
          <Route path="/generate-resume" element={<GenerateResume />} />
          <Route path="/career" element={<CareerCompanion />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/progress-tracking" element={<ProgessTracking />} />
          <Route path="/academic-performance" element={<AcademicPerformance />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
