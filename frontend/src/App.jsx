
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadResume from "./pages/UploadResume";
import AvatarSetup from "./pages/AvatarSetup";
import Dashboard from "./pages/Dashboard";
import AvatarPresentation from "./pages/AvatarPresentation";
import CareerTwin from "./pages/CareerTwin";
import PublicProfile from "./pages/PublicProfile";
import JobPresentation from "./pages/JobPresentation";
import ShareProfile from "./pages/ShareProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Resume Upload - both URLs supported */}
        <Route path="/upload" element={<UploadResume />} />
        <Route path="/upload-resume" element={<UploadResume />} />

        {/* Avatar Setup */}
        <Route path="/avatar-setup" element={<AvatarSetup />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Career Twin */}
        <Route path="/career-twin" element={<CareerTwin />} />

        {/* Avatar Presentation */}
        <Route
          path="/avatar-presentation"
          element={<AvatarPresentation />}
        />

        {/* Job Presentation */}
        <Route
          path="/job-presentation"
          element={<JobPresentation />}
        />

        {/* Share Profile */}
        <Route
          path="/share-profile"
          element={<ShareProfile />}
        />

        {/* Public Profile */}
        <Route
          path="/public-profile/:userId"
          element={<PublicProfile />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
