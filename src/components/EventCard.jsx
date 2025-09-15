// src/components/EventCard.jsx
import React from "react";

export default function EventCard({ event, onView }) {
  return (
    <div className="event-card">
      <div className="event-card-body">
        <h3>{event.title}</h3>
        <p className="muted">{event.date} • {event.time}</p>
        <p>{event.short}</p>
        <div className="event-card-footer">
          <span className="price">{event.price}</span>
          <button onClick={() => onView(event)} className="btn">View</button>
        </div>
      </div>
    </div>
  );
}
