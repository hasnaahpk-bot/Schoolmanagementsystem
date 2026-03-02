import React, { useState } from "react";
import { useEvents } from "../../CONTEXT/EventsContext";

const StudentEvents = () => {
  const { events, addEvent } = useEvents();

  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    studentName: "",
    studentClass: "",
    title: "",
    date: "",
    time: "",
    location: "",
    type: "Academic",
  });

  const today = new Date().toISOString().split("T")[0];

  // only approved events visible to students
  const approvedEvents = events.filter(e => e.status === "approved");
  const upcomingEvents = approvedEvents.filter(e => e.date >= today);
  const pastEvents = approvedEvents.filter(e => e.date < today);

  const handleSubmit = () => {
    const { studentName, studentClass, title, date } = form;

    if (!studentName || !studentClass || !title || !date) {
      alert("Please fill all required fields.");
      return;
    }

    addEvent(form); // status should be set to "pending" in context

    alert("✅ Event request submitted! Waiting for admin approval.");

    setForm({
      studentName: "",
      studentClass: "",
      title: "",
      date: "",
      time: "",
      location: "",
      type: "Academic",
    });

    setIsOpen(false);
  };

  const EventCard = ({ event }) => (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-1">{event.title}</h3>

      <p className="text-xs text-gray-600 mb-1">
        👤 {event.studentName} • Class {event.studentClass}
      </p>

      <p className="text-sm text-gray-500">
        {event.date} {event.time && `• ${event.time}`}
      </p>

      <p className="text-sm mb-2">📍 {event.location}</p>

      <span className="inline-block text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
        {event.type}
      </span>
    </div>
  );

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Events</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Request Event
        </button>
      </div>

      {/* Upcoming Events */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>

        {upcomingEvents.length === 0 ? (
          <p className="text-gray-500">No upcoming events</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Past Events */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Past Events</h2>

        {pastEvents.length === 0 ? (
          <p className="text-gray-500">No past events</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 opacity-80">
            {pastEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Request Event Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              Request New Event
            </h2>

            {/* Student Info */}
            <input
              type="text"
              placeholder="Student Name"
              value={form.studentName}
              onChange={e =>
                setForm({ ...form, studentName: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2 mb-3"
            />

            <input
              type="text"
              placeholder="Class (e.g. 10-A)"
              value={form.studentClass}
              onChange={e =>
                setForm({ ...form, studentClass: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2 mb-3"
            />

            {/* Event Info */}
            {["title", "date", "time", "location"].map(field => (
              <input
                key={field}
                type={field === "date" || field === "time" ? field : "text"}
                placeholder={field}
                value={form[field]}
                onChange={e =>
                  setForm({ ...form, [field]: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2 mb-3"
              />
            ))}

            <select
              value={form.type}
              onChange={e =>
                setForm({ ...form, type: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2 mb-4"
            >
              <option>Academic</option>
              <option>Meeting</option>
              <option>Sports</option>
              <option>Cultural</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentEvents;