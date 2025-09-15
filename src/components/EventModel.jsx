// src/components/EventModal.jsx
import React from "react";

export default function EventModal({ event, onClose, onRegister }) {
  if (!event) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{event.title}</h2>
        <p className="muted">{event.date} • {event.time} • {event.location}</p>
        <p>{event.description}</p>
        <div className="modal-actions">
          <button className="btn" onClick={() => onRegister(event)}>Register</button>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
