const SelectedTutors = ({ selected, removeTutor }) => {
  return (
    <div className="selection-panel">
      <div className="selection-header">
        <h3>Selection</h3>
        <span className="count">{selected.length}/3</span>
      </div>

      {selected.length === 0 && (
        <div className="empty-slot">No tutors selected</div>
      )}

      {selected.map((tutor) => (
        <div className="selected-card" key={tutor.id}>
          <img
            src={`https://i.pravatar.cc/50?img=${tutor.id}`}
            alt="avatar"
          />
          <div>
            <p>{tutor.name}</p>
            <small>{tutor.subjects}</small>
          </div>
          <button onClick={() => removeTutor(tutor.id)}>✕</button>
        </div>
      ))}

      {/* Show empty slots UI (optional improvement) */}
      {selected.length > 0 && selected.length < 3 && (
        <div className="empty-slot">
          {3 - selected.length} slot(s) remaining
        </div>
      )}
    </div>
  );
};

export default SelectedTutors;