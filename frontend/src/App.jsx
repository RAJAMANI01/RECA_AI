
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AvatarSetup from "./pages/AvatarSetup";
import Dashboard from "./pages/Dashboard";
import AvatarPresentation from "./pages/AvatarPresentation";
import CareerTwin from "./pages/CareerTwin";
import PublicProfile from "./pages/PublicProfile";
import JobPresentation from "./pages/JobPresentation";
import ShareProfile from "./pages/ShareProfile";
import UploadResume from "./pages/UploadResume";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/upload-resume" element={<UploadResume />} />

        <Route path="/avatar-setup" element={<AvatarSetup />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/career-twin" element={<CareerTwin />} />

        <Route
  path="/avatar-presentation"
  element={<AvatarPresentation />}
/>

        <Route path="/job-presentation" element={<JobPresentation />} />

        <Route path="/share-profile" element={<ShareProfile />} />

        <Route
  path="/public-profile/:userId"
  element={<PublicProfile />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
