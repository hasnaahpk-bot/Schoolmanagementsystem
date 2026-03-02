import React, { useEffect, useState } from "react";
import {
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaBook,
} from "react-icons/fa";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { useStudent } from "../../CONTEXT/StudentContext";
import { useEvents } from "../../CONTEXT/EventsContext";

const StudentDash = () => {
  const { students } = useStudent();
  const { events } = useEvents();

  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    const studentId = localStorage.getItem("studentAuth");

    if (studentId && students.length > 0) {
      const loggedStudent = students.find(
        (s) => String(s.id) === String(studentId)
      );
      if (loggedStudent) {
        setStudentName(loggedStudent.name);
      }
    }
  }, [students]);

  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events.filter(
    (e) => e.status === "approved" && e.date >= today
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 space-y-6 overflow-y-auto">

      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-start md:items-center">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            Welcome Back, {studentName || "Student"} 👋
          </h1>
          <p className="opacity-90 mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">
            Stay updated with your academic activities.
          </p>
        </div>

        <div className="text-xs sm:text-sm opacity-90">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card
          icon={<FaChalkboardTeacher />}
          title="Total Teachers"
          value="12"
          color="blue"
        />
        <Card
          icon={<FaBook />}
          title="Today’s Classes"
          value="6"
          color="green"
        />
        <Card
          icon={<FaCalendarAlt />}
          title="Upcoming Events"
          value={upcomingEvents.length}
          color="yellow"
        />
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl shadow p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold mb-4">
          Upcoming Events
        </h2>

        {upcomingEvents.length === 0 ? (
          <p className="text-xs sm:text-sm text-gray-500">
            No upcoming events
          </p>
        ) : (
          <div className="space-y-4">
            {upcomingEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="border rounded-xl p-3 sm:p-4 hover:shadow-sm transition"
              >
                <h3 className="font-medium text-gray-800 text-sm sm:text-base">
                  {event.title}
                </h3>

                <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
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
                  <div className="mt-1 flex items-center gap-1 text-xs sm:text-sm text-gray-600">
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
  );
};

/* Reusable Card */
const Card = ({ icon, title, value, color }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
  };

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow hover:shadow-lg transition duration-300">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className={`p-2 sm:p-3 rounded-lg text-lg sm:text-xl ${colors[color]}`}>
          {icon}
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold">{value}</h2>
          <p className="text-gray-500 text-xs sm:text-sm">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDash;