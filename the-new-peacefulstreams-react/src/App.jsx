import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Bible from "./pages/Bible";
import Devotionals from "./pages/Devotionals";
import PrayerJournal from "./pages/PrayerJournal";
import ChildrensCorner from "./pages/ChildrensCorner";
import Testimonies from "./pages/Testimonies";
import About from "./pages/About";
import Contact from "./pages/Contact";
import JoinTheMission from "./pages/JoinTheMission";
import SignIn from "./pages/SignIn";
import CreateAccount from "./pages/CreateAccount";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bible" element={<Bible />} />
        <Route path="/devotionals" element={<Devotionals />} />
        <Route path="/childrens-corner" element={<ChildrensCorner />} />
        <Route path="/testimonies" element={<Testimonies />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join-the-mission" element={<JoinTheMission />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected — requires login */}
        <Route
          path="/prayer-journal"
          element={
            <ProtectedRoute>
              <PrayerJournal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;