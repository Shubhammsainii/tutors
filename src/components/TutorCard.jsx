import React from "react";

const TutorCard = ({ tutor, isSelected, onSelect }) => {
  return (
    <div className={`tutor-card ${isSelected ? "selected" : ""}`}>
      
      {/* Header */}
      <div className="card-header">
        <img
          src={`https://i.pravatar.cc/100?img=${tutor.id}`}
          alt="avatar"
          className="avatar"
        />

        <div className="rating">⭐ {tutor.rating}</div>
      </div>

      {/* Info */}
      <h3>{tutor.name}</h3>
      <p className="subject">{tutor.subjects}</p>

      <div className="meta">
        <span>📅 {tutor.experience} Experience</span>
        <span>🎓 {tutor.degree}</span>
      </div>

      {/* Button */}
      <button
        className={`select-btn ${isSelected ? "active" : ""}`}
        onClick={() => onSelect(tutor)}
      >
        {isSelected ? "✔ Selected" : "Select for Demo"}
      </button>
    </div>
  );
};

export default TutorCard;