import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Interview from "./pages/Interview";
import Report from "./pages/Report";
import CareerAssistant from "./pages/Career-Assistant";

import MockInterview from "./pages/MockInterview";
import ResumeCheck from "./pages/ResumeCheck";
import ProjectViva from "./pages/ProjectViva";
import CareerRoadmap from "./pages/CareerRoadmap";
import HRRound from "./pages/HRRound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/report" element={<Report />} />
      <Route path="/career-assistant" element={<CareerAssistant />} />
      <Route path="/prep/mock-interview" element={<MockInterview />} />
      <Route path="/prep/resume-check" element={<ResumeCheck />} />
      <Route path="/prep/project-viva" element={<ProjectViva />} />
      <Route path="/prep/career-roadmap" element={<CareerRoadmap />} />
      <Route path="/prep/hr-round" element={<HRRound />} />
    </Routes>
  );
}

export default App;
