// src/components/Events.jsx
import React, { useState } from "react";
import { events as sampleEvents } from "../Data/eventsData";
import EventModal from "./EventModel";
import EventCard from './EventCard';

export default function Events() {
  const [events] = useState(sampleEvents);
  const [selected, setSelected] = useState(null);

  function handleView(ev) {
    setSelected(ev);
  }

  function handleClose() {
    setSelected(null);
  }

  function handleRegister(ev) {
    // Demo: show a simple alert. Could save to localStorage or state.
    alert(`Registered for "${ev.title}" — this is a frontend demo only.`);
    setSelected(null);
  }

  return (
    <section className="events container">
      <h2>Upcoming Events</h2>
      <div className="events-grid">
        {events.map(ev => (
          <EventCard key={ev.id} event={ev} onView={handleView} />
        ))}
      </div>

      <EventModal event={selected} onClose={handleClose} onRegister={handleRegister} />
    </section>
  );
}
