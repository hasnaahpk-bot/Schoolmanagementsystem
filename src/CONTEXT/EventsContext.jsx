import { createContext, useContext, useEffect, useState } from "react";

const EventsContext = createContext();
const STORAGE_KEY = "events";

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  // ───── Student ─────
  const addEvent = (event) => {
    setEvents(prev => [
      ...prev,
      {
        ...event,
        id: Date.now(),
        status: "pending",
      }
    ]);
  };

  // ───── Admin ─────
  const approveEvent = (id) => {
  setEvents(prev =>
    prev.map(event =>
      event.id === id
        ? {
            ...event,
            status: "approved",
            approvedAt: new Date().toISOString(), // ✅ ADD THIS
          }
        : event
    )
  );
};

const rejectEvent = (id) => {
  setEvents(prev =>
    prev.map(event =>
      event.id === id
        ? {
            ...event,
            status: "rejected",
            rejectedAt: new Date().toISOString(), // ✅ ADD THIS
          }
        : event
    )
  );
};

  return (
    <EventsContext.Provider
      value={{ events, addEvent, approveEvent, rejectEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => useContext(EventsContext);