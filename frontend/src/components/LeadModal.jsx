import { useState } from "react";

const statuses = ["new", "contacted", "converted"];

function LeadModal({ lead, onClose, onStatusUpdate, onAddNote }) {
  const [noteText, setNoteText] = useState("");
  const [status, setStatus] = useState(lead.status);

  const handleAdd = () => {
    const value = noteText.trim();
    if (!value) return;
    onAddNote(lead._id, value);
    setNoteText("");
  };

  const handleStatus = async (nextStatus) => {
    setStatus(nextStatus);
    await onStatusUpdate(lead._id, nextStatus);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Lead Details</h2>
          <button className="btn btn-close" onClick={onClose}>
            x
          </button>
        </div>

        <div className="lead-meta">
          <p>
            <strong>Name:</strong> {lead.name}
          </p>
          <p>
            <strong>Email:</strong> {lead.email}
          </p>
          <p>
            <strong>Source:</strong> {lead.source}
          </p>
        </div>

        <label className="field-label">Status</label>
        <select
          className={`status-select status-${status}`}
          value={status}
          onChange={(e) => handleStatus(e.target.value)}
        >
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="notes-section">
          <h3>Notes</h3>
          <ul>
            {(lead.notes || []).map((note, index) => (
              <li key={`${lead._id}-${index}`}>{note.text}</li>
            ))}
          </ul>
        </div>

        <div className="note-input-row">
          <input
            type="text"
            placeholder="Add a new note"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            Add Note
          </button>
        </div>
      </div>
    </div>
  );
}

export default LeadModal;

