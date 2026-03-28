import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import TutorCard from "./components/TutorCard";
import SelectedTutors from "./components/SelectedTutors";
import tutorsData from "./data/tutors";
import "./styles.css";

function App() {
  const [active, setActive] = useState("Selected Tutors");
  const [selectedTutors, setSelectedTutors] = useState([]);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Handle Select / Deselect
  const handleSelect = (tutor) => {
    const exists = selectedTutors.find((t) => t.id === tutor.id);

    if (exists) {
      setSelectedTutors(selectedTutors.filter((t) => t.id !== tutor.id));
      return;
    }

    if (selectedTutors.length >= 3) {
      setMessage("You can only select up to 3 tutors");
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    setSelectedTutors([...selectedTutors, tutor]);
  };

  // Remove from right panel
  const removeTutor = (id) => {
    setSelectedTutors(selectedTutors.filter((t) => t.id !== id));
  };

  // Confirm Demo
  const confirmRequest = () => {
    if (selectedTutors.length === 0) {
      setMessage("Please select at least one tutor");
    } else {
      setMessage("Demo request sent successfully ✅");
      setSelectedTutors([]);
    }

    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
    
      {isSidebarOpen && (
  <div
    className="overlay"
    onClick={() => setIsSidebarOpen(false)}
  />
)}
       
      <Sidebar
        active={active}
        setActive={setActive}
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
      />
      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <h1>
            Curate Your <span>Learning Experience</span>
          </h1>
          <p>
            Select up to three specialist tutors for a personalized demo
            session.
          </p>
        </div>

        {/* Toast Message */}
        {message && <div className="toast">{message}</div>}

        {/* Layout */}
        <div className="layout">
          {/* Tutor List */}
          <div className="tutor-list">
            {tutorsData.map((tutor) => (
              <TutorCard
                key={tutor.id}
                tutor={tutor}
                isSelected={selectedTutors.some(
                  (t) => t.id === tutor.id
                )}
                onSelect={handleSelect}
              />
            ))}
          </div>

          {/* Right Panel */}
          <div className="right-panel">
            <div className="slots-box">
              <p>SELECTED SLOTS</p>
              <h2>{selectedTutors.length}/3</h2>
              <button
                className="confirm-top-btn"
                onClick={confirmRequest}
              >
                Confirm Demo Request
              </button>
            </div>

            <SelectedTutors
              selected={selectedTutors}
              removeTutor={removeTutor}
            />

            <button
              className="confirm-btn"
              onClick={confirmRequest}
            >
              Confirm Demo Request
            </button>
          </div>
        </div>
      </div>
       <div className="mobile-header">
      <button
        className="menu-btn"
        onClick={() => setIsSidebarOpen(true)}
      >
        ☰
      </button>
      <h2>Academic Curator</h2>
    </div>
    </div>
  );
}

export default App;