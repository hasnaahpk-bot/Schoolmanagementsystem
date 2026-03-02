import React from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { useEvents } from "../../CONTEXT/EventsContext";

export default function TeacherDash() {
  // 🔐 Logged-in teacher id
  const teacherId = localStorage.getItem("teacherAuth");
  const stored = JSON.parse(localStorage.getItem("teachers_data"));

  const teacher =
    stored?.data?.find((t) => String(t.id) === String(teacherId)) || null;

  const { events } = useEvents();

  if (!teacher) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Teacher session not found
      </div>
    );
  }

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events.filter(
    (e) => e.status === "approved" && e.date >= today
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-xl overflow-hidden">

        {/* ✅ HEADER — UNCHANGED */}
        <div className="flex items-center gap-4 px-6 py-6 border-b">
          <img
            src={teacher.img}
            alt={teacher.name}
            className="w-14 h-14 rounded-full object-cover border"
          />

          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              Hello, {teacher.name} 👋
            </h1>
            <p className="text-sm text-gray-500">{todayLabel}</p>
            <p className="text-xs text-gray-400">
              Subject: {teacher.subject}
            </p>
          </div>
        </div>

        {/* 🟢 INFO CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 py-6">
          <div className="bg-gray-50 p-5 rounded-xl">
            <p className="text-xs text-gray-400">PHONE</p>
            <h3 className="text-lg font-semibold mt-2">
              {teacher.phone || "—"}
            </h3>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl">
            <p className="text-xs text-gray-400">STATUS</p>
            <h3 className="text-lg font-semibold mt-2 text-green-600">
              Active
            </h3>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl">
            <p className="text-xs text-gray-400">UPCOMING EVENTS</p>
            <h3 className="text-lg font-semibold mt-2">
              {upcomingEvents.length}
            </h3>
          </div>
        </div>

        {/* 📅 UPCOMING EVENTS */}
        <div className="px-6 pb-10">
          <h3 className="font-semibold text-lg mb-4">
            Upcoming Events
          </h3>

          {upcomingEvents.length === 0 ? (
            <p className="text-sm text-gray-400">
              No upcoming events
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.slice(0, 4).map((event) => (
                <div
                  key={event.id}
                  className="border rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <h4 className="font-medium text-gray-800">
                    {event.title}
                  </h4>

                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      <span>{event.date}</span>
                    </div>

                    {event.time && (
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{event.time}</span>
                      </div>
                    )}
                  </div>

                  {event.location && (
                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}