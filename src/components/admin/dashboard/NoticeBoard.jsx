import { useState } from "react";
import { useEvents } from "../../../CONTEXT/EventsContext";

const NoticeBoard = () => {
  const { events, approveEvent, rejectEvent } = useEvents();

  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const pendingEvents = events.filter(e => e.status === "pending");
  const approvedEvents = events.filter(e => e.status === "approved");
  const rejectedEvents = events.filter(e => e.status === "rejected");

  const allEvents = [
    ...pendingEvents.map(e => ({ ...e, displayStatus: "Pending Approval" })),
    ...approvedEvents.map(e => ({ ...e, displayStatus: "Approved" })),
    ...rejectedEvents.map(e => ({ ...e, displayStatus: "Rejected" })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const filteredEvents =
    filter === "all"
      ? allEvents
      : allEvents.filter(e => e.status === filter);

  const displayedEvents = showAll
    ? filteredEvents
    : filteredEvents.slice(0, 5);

  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
        return {
          card: "bg-yellow-50 border-yellow-200",
          badge: "bg-yellow-100 text-yellow-800",
          icon: "⏳",
          iconBg: "bg-yellow-200",
        };
      case "approved":
        return {
          card: "bg-green-50 border-green-200",
          badge: "bg-green-100 text-green-800",
          icon: "✓",
          iconBg: "bg-green-200",
        };
      case "rejected":
        return {
          card: "bg-red-50 border-red-200",
          badge: "bg-red-100 text-red-800",
          icon: "✗",
          iconBg: "bg-red-200",
        };
      default:
        return {};
    }
  };

  

  
  return (
    <div className="bg-white rounded-xl shadow-sm h-[600px] flex flex-col p-6">

      {/* ===== HEADER ===== */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="font-semibold text-lg">
          Notice Board & Event Management
        </h2>

        <div className="flex gap-2 flex-wrap ">
          <button
            onClick={() => setFilter("all")}
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              filter === "all"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            All ({allEvents.length})
          </button>

          <button
            onClick={() => setFilter("pending")}
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              filter === "pending"
                ? "bg-yellow-500 text-white"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            Pending ({pendingEvents.length})
          </button>

          <button
            onClick={() => setFilter("approved")}
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              filter === "approved"
                ? "bg-green-500 text-white"
                : "bg-green-100 text-green-700"
            }`}
          >
            Approved ({approvedEvents.length})
          </button>

          <button
            onClick={() => setFilter("rejected")}
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              filter === "rejected"
                ? "bg-red-500 text-white"
                : "bg-red-100 text-red-700"
            }`}
          >
            Rejected ({rejectedEvents.length})
          </button>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <Stat label="Total" value={allEvents.length} color="blue" />
        <Stat label="Pending" value={pendingEvents.length} color="yellow" />
        <Stat label="Approved" value={approvedEvents.length} color="green" />
        <Stat label="Rejected" value={rejectedEvents.length} color="red" />
      </div>

      {/* ===== EVENTS LIST ===== */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {displayedEvents.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-10">
            No events to display
          </p>
        ) : (
          displayedEvents.map(event => {
            const styles = getStatusStyles(event.status);

            return (
              <div
                key={event.id}
                className={`flex gap-3 p-4 rounded-xl border ${styles.card}`}
              >
                {/* Status Icon */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center ${styles.iconBg}`}
                >
                  <span className="text-lg">{styles.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-xs text-gray-500">
                        {event.date} • {event.time}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        📍 {event.location}
                      </p>

                      <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                        {event.type}
                      </span>
                    </div>

                    <span
                      className={`text-xs px-2 py-1 rounded-full ${styles.badge}`}
                    >
                      {event.displayStatus}
                    </span>
                  </div>

                  {/* ===== FOOTER ===== */}
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-dashed text-xs text-gray-500">
                    <span>
                      {event.status === "approved" && event.approvedAt && (
                        <>✅ Approved on {new Date(event.approvedAt).toLocaleDateString()}</>
                      )}
                      {event.status === "rejected" && event.rejectedAt && (
                        <>❌ Rejected on {new Date(event.rejectedAt).toLocaleDateString()}</>
                      )}
                      {event.status === "pending" && <>📅 Waiting for approval</>}
                    </span>

                    {event.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveEvent(event.id)}
                          className="text-xs bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => rejectEvent(event.id)}
                          className="text-xs bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ===== VIEW ALL ===== */}
      {filteredEvents.length > 5 && (
        <div className="pt-3 border-t text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm text-blue-600 hover:underline"
          >
            {showAll ? "Show Less ↑" : `View All (${filteredEvents.length}) ↓`}
          </button>
        </div>
      )}
    </div>
  );
};

/* ===== STAT CARD ===== */
const Stat = ({ label, value, color }) => (
  <div className={`bg-${color}-50 p-2 rounded-lg text-center`}>
    <p className={`text-xs text-${color}-600`}>{label}</p>
    <p className={`text-lg font-semibold text-${color}-700`}>{value}</p>
  </div>
);

export default NoticeBoard;