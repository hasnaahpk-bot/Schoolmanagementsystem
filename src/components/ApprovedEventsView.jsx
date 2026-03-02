

import React, { useState } from "react";
import { CalendarDays, Clock, MapPin, CheckCircle } from "lucide-react";
import { useEvents } from "../CONTEXT/EventsContext";

const ApprovedEventsView = () => {
  const { events } = useEvents();

  // today in YYYY-MM-DD
  const today = new Date().toISOString().split("T")[0];

  // approved events only
  const approvedEvents = events.filter(
    (e) => e.status === "approved"
  );

  // date-based logic
  const upcomingEvents = approvedEvents.filter(
    (e) => e.date >= today
  );

  const pastEvents = approvedEvents.filter(
    (e) => e.date < today
  );

  // view more state
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPast, setShowAllPast] = useState(false);

  const visibleUpcoming = showAllUpcoming
    ? upcomingEvents
    : upcomingEvents.slice(0, 3);

  const visiblePast = showAllPast
    ? pastEvents
    : pastEvents.slice(0, 3);

  const EventCard = ({ event, faded = false }) => (
    <div
      className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col gap-3
        ${faded ? "opacity-70" : "hover:shadow-md"}
      `}
    >
      {/* Title */}
      <h3 className="text-base font-semibold text-gray-800">
        {event.title}
      </h3>

      {/* Date & Time */}
      <div className="flex items-center flex-wrap gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <CalendarDays size={16} />
          <span>{event.date}</span>
        </div>

        {event.time && (
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{event.time}</span>
          </div>
        )}
      </div>

      {/* Location */}
      {event.location && (
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} />
          <span>{event.location}</span>
        </div>
      )}

      {/* Footer */}
      <div className="mt-2 flex justify-between items-center">
        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700">
          {event.type}
        </span>

        <div className="flex items-center gap-1 text-xs text-green-600">
          <CheckCircle size={14} />
          <span>Approved</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      {/* Upcoming Events */}
      <section>
        <h2 className="text-lg font-semibold mb-4">
          Upcoming Events
        </h2>

        {upcomingEvents.length === 0 ? (
          <p className="text-gray-500">No upcoming events</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {visibleUpcoming.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {upcomingEvents.length > 3 && (
              <button
                onClick={() => setShowAllUpcoming(!showAllUpcoming)}
                className="mt-4 text-sm font-medium text-blue-600 hover:underline"
              >
                {showAllUpcoming ? "View Less" : "View More"}
              </button>
            )}
          </>
        )}
      </section>

      {/* Past Events */}
      <section>
        <h2 className="text-lg font-semibold mb-4">
          Past Events
        </h2>

        {pastEvents.length === 0 ? (
          <p className="text-gray-500">No past events</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {visiblePast.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  faded
                />
              ))}
            </div>

            {pastEvents.length > 3 && (
              <button
                onClick={() => setShowAllPast(!showAllPast)}
                className="mt-4 text-sm font-medium text-blue-600 hover:underline"
              >
                {showAllPast ? "View Less" : "View More"}
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default ApprovedEventsView;